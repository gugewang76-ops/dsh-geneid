"""Generate a 100-row artificial test set, with no user data or network calls."""
import csv
import sys
from datetime import date
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.utils import get_column_letter

HUMAN = [
    'TP53', 'P04637', 'ENSG00000141510.18', 'P53', 'HGNC:11998',
    7157, 'tp53', ' TP53 ', 'TP53', 'GeneID:7157',
    'ERBB1', 'EGFR', 'ENSG00000146648', 'P00533', '1956',
    'MARCH1', 'SEPT1', 'ABC1', 'P38', 'INS',
    'HBA1', 'GAPDH', 'BRCA1', 'BRCA2', 'EGFR',
    'CD4', 'CD8A', 'MYC', 'AKT1', 'VEGFA',
    'RB1', 'PTEN', 'BRAF', 'KRAS', 'MAPK1',
    'MTOR', 'RN7SL1', 'RHEBP1', 'RPLP0', 'ERBB',
    'GN_TEST_HUM_9X1', 'Trp53', None, '1-Mar', date(2024, 9, 2),
    '=1+1', '#N/A', 'UniProtKB:P04637', 'NCBI Gene:7157', 'INS',
]
MOUSE = [
    'Trp53', 'P02340', 'ENSMUSG00000059552.1', 'p53', 'MGI:98834',
    22059, 'TRP53', ' trp53 ', 'Trp53', 'GeneID:22059',
    'Egfr', 'MGI:95294', 'Ins1', 'Ins2', 'Hba-a1',
    'March1', 'Sept1', 'Abc1', 'P38', 'Hba-a2',
    'Gapdh', 'Brca1', 'Brca2', 'Cd4', 'Cd8a',
    'Myc', 'Akt1', 'Vegfa', 'Rb1', 'Pten',
    'Braf', 'Kras', 'Mapk1', 'Mtor', 'Pax6',
    'Sox2', 'Mcl1-rs1', 'Dppa5-ps7', 'Rplp0', 'P44',
    'GN_TEST_MUS_9X1', 'HGNC:11998', None, 'Sep-02', date(2024, 3, 1),
    '=2+2', '#N/A', 'UniProt:P02340', 'Entrez:22059', 'Egfr',
]
assert len(HUMAN) == len(MOUSE) == 50


def generate(folder):
    folder.mkdir(exist_ok=True, parents=True)
    rows = [['基因', '物种', '模拟备注']]
    for genes, taxons in [(HUMAN, ['人', 'human', 'Homo sapiens', 9606, '人源']),
                          (MOUSE, ['小鼠', 'mouse', 'Mus musculus', 10090, '小鼠源'])]:
        for i, gene in enumerate(genes):
            rows.append([gene, taxons[i % len(taxons)], 'SYNTHETIC_NOTE_ONLY_%03d, "模拟备注"' % len(rows)])

    workbook = Workbook()
    sheet = workbook.active
    sheet.title = '人鼠混合'
    for row in rows:
        sheet.append(row)
    sheet.freeze_panes = 'A2'
    sheet.auto_filter.ref = 'A1:C101'
    sheet.sheet_view.showGridLines = False
    for col, width in enumerate((31, 21, 49), 1):
        sheet.column_dimensions[get_column_letter(col)].width = width
    for n, row in enumerate(sheet.rows, 1):
        sheet.row_dimensions[n].height = 27 if n == 1 else 21
        for cell in row:
            bg = '165473' if n == 1 else ('EAF5FB' if n % 2 == 0 else 'FFFFFF')
            cell.fill = PatternFill('solid', fgColor=bg)
            cell.font = Font(name='Microsoft YaHei', size=11, bold=n == 1,
                             color='FFFFFF' if n == 1 else '1B4255')
            cell.alignment = Alignment(horizontal='left', vertical='center')
    name = folder / '人鼠混合100行'
    workbook.save(name.with_suffix('.xlsx'))
    with name.with_suffix('.csv').open('w', encoding='utf-8-sig', newline='') as fh:
        csv.writer(fh).writerows(rows)
    print(name, '.xlsx / .csv')


if __name__ == '__main__':
    generate(Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parents[2] / '验收')
