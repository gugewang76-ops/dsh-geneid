"""Offline independent check for the exact 100-row CSV or XLSX regression fixture."""
import csv
import gzip
import hashlib
import json
import sys
from collections import Counter, defaultdict
from datetime import date
from pathlib import Path
from zipfile import ZipFile

from openpyxl import load_workbook
from openpyxl.utils.datetime import to_excel

DATA = Path(__file__).resolve().parents[1] / 'data'


def value(x):
    if x is None:
        return ''
    if isinstance(x, date):
        return str(int(to_excel(x)))
    return str(x)


def original(path):
    if path.suffix.lower() == '.csv':
        with path.open(encoding='utf-8-sig', newline='') as stream:
            return list(csv.reader(stream))[1:]
    return [[value(x) for x in row] for row in load_workbook(path).active.values][1:]


def references(raw):
    # Fixed expected lookups avoid importing or reusing any plug-in matching code.
    keys = {i: row[0].strip().upper() for i, row in enumerate(raw, 2)}
    keys.update({4: 'ENSG00000141510', 11: '7157', 49: 'P04637', 50: '7157',
                 54: 'ENSMUSG00000059552', 61: '22059', 99: 'P02340', 100: '22059'})
    wanted = set(keys.values()) - {''}
    matches = defaultdict(dict)
    groups = defaultdict(dict)
    with gzip.open(DATA / 'identities.tsv.gz', mode='rt', encoding='utf8') as stream:
        for line in stream:
            cols = line.rstrip('\n').split('\t')
            tags = '|'.join(cols[0:2] + cols[4:9]).upper().split('|')
            for key in wanted.intersection(tags):
                matches[key][cols[0]] = cols
            for group in cols[9].split('|'):
                if group:
                    groups[group][cols[0]] = cols[1]
    return {i: matches[key] for i, key in keys.items()}, groups


def verify(output, path):
    raw = original(path)
    assert len(raw) == 100 and all(row[2].startswith('SYNTHETIC_NOTE_ONLY_') for row in raw)
    with ZipFile(output) as archive:
        for item in archive.namelist():
            assert b'SYNTHETIC_NOTE_ONLY_' not in archive.read(item), item
    if hasattr(output, 'seek'):
        output.seek(0)
    book = load_workbook(output, data_only=False)
    assert book.sheetnames == ['逐行结果', '待复核', '候选明细', '人鼠同源', '未匹配与拦截', '重复记录', '统计与来源']
    for sheet in book:
        assert sheet.freeze_panes == 'A2' and sheet.auto_filter.ref
        for row in sheet:
            assert all(c.data_type != 'f' for c in row), sheet.title
    results, review, candidates, hom, missing, repeats, stats = [
        list(sheet.values)[1:] for sheet in book]
    stats = {row[0]: row[1:] for row in stats}
    assert len(results) == 100 and stats['总行数'][0] == 100
    assert stats['输入文件'][0] == path.name
    assert stats['输入文件'][2] == hashlib.sha256(path.read_bytes()).hexdigest()
    manifest = json.loads((DATA / 'manifest.json').read_text(encoding='utf8'))
    assert stats['离线快照'][0] == manifest['snapshot']
    assert stats['离线快照'][2] == hashlib.sha256((DATA / 'identities.tsv.gz').read_bytes()).hexdigest()
    for source in manifest['sources']:
        assert tuple(stats[source['file']]) == (source['date'], source['url'], source['sha256'])

    expected, groups = references(raw)
    exceptional = {42: '未匹配', 43: '物种冲突', 44: '空值', 45: '疑似日期',
                   46: '疑似日期', 47: '公式待核', 48: '单元格异常'}
    exceptional.update({i + 50: status for i, status in exceptional.items()})
    counts = Counter()
    seen, seen_genes = {}, {}
    dups, missed, checks, pairs = set(), set(), set(), set()
    for n, (data, record) in enumerate(zip(raw, results), 2):
        assert record[0] == n and [value(c) for c in record[1:3]] == data[:2], (n, record[:3], data)
        assert record[-1] == manifest['snapshot']
        human = n < 52
        assert record[3] == ('人' if human else '小鼠')
        pool = expected[n]
        valid = {k: v for k, v in pool.items() if k.startswith('HGNC:') == human}
        detail = [r for r in candidates if r[0] == n]
        assert len(detail) == len(valid or pool) == len(set(r[5] for r in detail)), n
        assert record[11] == len(valid), n
        expected_status = exceptional.get(n, '唯一匹配' if len(valid) == 1 else '多个候选')
        assert record[4] == expected_status, (n, expected_status, record[4])
        counts[expected_status] += 1
        if not valid:
            missed.add(n)
        if len(valid) != 1:
            checks.add(n)
            assert all(not x for x in record[5:11] + record[12:14]), n
        for d in detail:
            entry = pool[d[5]]
            assert d[2] == ('范围内' if d[5] in valid else '物种不符，排除')
            assert d[4] == entry[1] and d[6] and d[13].endswith(d[5]), d
            assert [value(x) for x in d[7:10]] == [x.replace('|', ' | ') for x in entry[6:9]]
            if d[5] not in valid:
                continue
            target = defaultdict(set)
            for group in entry[9].split('|'):
                for code in groups[group]:
                    if code.startswith('HGNC:') != human:
                        target[code].add(group)
            assert d[12] == len(target)
            for code, links in target.items():
                pairs.add((n, d[5], code, frozenset(links)))
            if len(valid) == 1:
                assert record[5:7] == d[4:6] and record[7:10] == d[7:10] and record[10] == d[6]
                assert set(value(record[12]).split(' | ')) - {''} == {
                    groups[next(iter(links))][code] for code, links in target.items()}
                assert record[13] == ('一对多' if len(target) > 1 else '单个候选' if target else '未收录')
                counts['同源一对多'] += len(target) > 1
                counts['未收录同源'] += not target
                if len(target) > 1 or '别名' in record[10] or '曾用符号' in record[10]:
                    checks.add(n)
        key = (human, data[0].strip().upper())
        duplicate, previous = seen.get(key), seen_genes.get(record[6])
        assert tuple(x or None for x in record[14:16]) == (duplicate, previous), (n, record[14:16], duplicate, previous)
        if duplicate or previous:
            dups.add(n)
        counts['重复输入'] += duplicate is not None
        counts['同基因重复'] += previous is not None
        seen.setdefault(key, n)
        if len(valid) == 1:
            seen_genes.setdefault(record[6], n)
    for detail in [review, candidates, hom, missing, repeats]:
        assert all(2 <= r[0] <= 101 and value(r[1]) == raw[r[0]-2][0] for r in detail)
    assert pairs == {(r[0], r[4], r[7], frozenset(r[11].split(' | '))) for r in hom}
    assert len(pairs) == len(hom)
    assert missed == {r[0] for r in missing} and len(missing) == len(missed)
    assert dups == {r[0] for r in repeats} and len(repeats) == len(dups)
    assert checks == {r[0] for r in review}
    assert {r[4] for r in candidates if r[0] == 19} == {'HEATR6', 'ABCA1'}
    assert {r[6] for r in hom if r[0] == 21} == {'Ins1', 'Ins2'}
    assert {r[6] for r in hom if r[0] == 66} == {'HBA1', 'HBA2'}
    assert results[15][5] == 'MARCHF1' and results[16][5] == 'SEPTIN1'
    assert all(r[6] == 'HGNC:11998' for r in results[:10])
    assert all(r[6] == 'MGI:98834' for r in results[50:60])
    counts['拦截'] = len(missed) - counts['未匹配']
    summary = {k: counts[k] for k in ['唯一匹配', '多个候选', '未匹配', '拦截', '重复输入', '同基因重复', '同源一对多', '未收录同源']}
    for key, count in summary.items():
        assert stats[key][0] == count, (key, count, stats[key])
    assert sum(list(summary.values())[:4]) == 100
    print(json.dumps({'input': path.name, 'verified': 100, 'sheets': len(book.sheetnames),
                      'candidates': len(candidates), 'homology': len(pairs), **summary}, ensure_ascii=False))


if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError('Run the verifier with assertions enabled')
    verify(Path(sys.argv[1]), Path(sys.argv[2]))
