# GeneID for DeepSeek Harness

[中文说明](README.md) · [Releases](https://github.com/gugewang76-ops/dsh-geneid/releases/latest)

Check human and mouse gene names, aliases, former symbols and database identifiers against an offline HGNC and MGI snapshot. Review all source candidates before comparing human–mouse homology. The panel, workbook labels and built-in skill instructions are in Chinese. Chat requests may be written in English.

## Install

Use DeepSeek Harness `>=0.3.0-rc.5 <0.4.0` with the CLI available. For a desktop installation run the following command. For the web profile replace `desktop` with `web`.

```sh
dsh plugin --profile desktop add https://github.com/gugewang76-ops/dsh-geneid
```

Alternatively, download the [release archive](https://github.com/gugewang76-ops/dsh-geneid/releases/download/v0.2.1/dsh-geneid-0.2.1.tgz) and install it locally with `dsh plugin --profile desktop add --offline ./dsh-geneid-0.2.1.tgz`. Follow the host reload prompt. The [standalone HTML panel](https://github.com/gugewang76-ops/dsh-geneid/releases/download/v0.2.1/GeneID.html) also works without a DSH chat service.

![GeneID interface](docs/overview.jpg)

## Use

Open **GeneID** in the sidebar to review a demo or load a local file. Click a chart to filter, open a row for its evidence or switch to the relationship graph. Export a gene card, chart or graph as PNG or SVG. Copying identifiers uses uniquely matched source genes in the filtered rows. The seven-sheet Excel report always includes the full input.

To paste a rectangular selection, choose **本地表格** (local table) and **从 Excel 粘贴多列** (paste from Excel). The panel accepts tab-separated values and CSV text. Set the first row to column names or data. With no header, choose columns by position. Pasting only captures displayed text. Select the original XLSX file to review formula and date cell types.

![Choose the first row and delimiter](docs/paste.jpg)

| Tool | Example request |
| --- | --- |
| `geneid_lookup` | Check the human inputs ABC1, INS, MARCH1, P04637 and 1-Mar. Preserve ambiguity and all mouse candidates. |
| `geneid_inspect` | Check visible sheets and recognized ID and species headers in genes.xlsx without exporting a report. |
| `geneid_template` | Create a blank Excel template for mixed human and mouse gene identifiers. |
| `geneid_batch` | Check genes.xlsx using the species in each row, export the full report and provide the file path. |

Chat lookups accept 1–20 identifiers. File tools operate in the current local workspace. Use a header such as `gene` and `species` in UTF-8 CSV, TSV or XLSX with one identifier per row. Use `human` / `9606` and `mouse` / `10090`. File limits are 12 MiB, 10,000 input rows and 256 columns. The default is the first visible worksheet. Reports include source row numbers and selected columns, candidates, homologs, exceptions, duplicates, provenance and checksums.

## Interpretation and data handling

Numbers default to NCBI Gene IDs. Specify HGNC or MGI using a prefix or a dedicated column. A declared database constrains the lookup. Ensembl version suffixes and UniProt isoform suffixes are retained in the input but are not independently checked. A gene match does not establish that a given protein isoform exists. Homology group membership does not establish functional equivalence. An unmatched input may be absent from the snapshot. For research reference only.

The panel processes input locally. Chat text, tool output and file names may be included in model context. The batch tool returns summary counts, path, snapshot and checksum. External source links open third-party websites. Review exports before sharing.

Data were filtered and merged from [HGNC](https://www.genenames.org/about/license/) (CC0, 2026-12-18) and [Mouse Genome Informatics, The Jackson Laboratory](https://www.informatics.jax.org/mgihome/other/copyright.shtml) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), 2026-12-21). See [manifest](data/manifest.json) and [credits](THIRD_PARTY.md).
