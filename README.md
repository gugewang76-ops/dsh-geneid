# 基因身份证 · GeneID

在 DeepSeek Harness 本机核对人和小鼠的基因编号。输入基因符号、别名、曾用名或数据库编号，查看匹配证据、人鼠同源候选和待复核项。既可直接对话，也可在侧栏自行查看、筛选和导出。

[English](README.en.md) · [下载安装包及独立版](https://github.com/gugewang76-ops/dsh-geneid/releases/latest) · [更新记录](CHANGELOG.md) · [隐私说明](PRIVACY.md)

![GeneID 浅蓝主界面截图，7 条示例中有 4 条唯一匹配、1 条多候选、1 条未匹配、1 条被拦截](docs/overview.jpg)

## 开始使用

需要 DSH `>=0.3.0-rc.5 <0.4.0`。用安装了 DSH CLI 的终端，按目标配置选择一种安装方式。桌面端使用 `desktop`，浏览器默认配置使用 `web`。安装后按 DSH 的提示重新加载。

```powershell
dsh plugin --profile desktop add https://github.com/gugewang76-ops/dsh-geneid
```

也可以先下载 [0.2.1 安装包](https://github.com/gugewang76-ops/dsh-geneid/releases/download/v0.2.1/dsh-geneid-0.2.1.tgz)，在包所在目录执行离线安装。

```powershell
dsh plugin --profile desktop add --offline ./dsh-geneid-0.2.1.tgz
```

打开侧栏的 **基因身份证**。面板默认显示 7 行人类示例。选择“清空”后可粘贴自己的编号，也可以直接切换到“本地表格”。[独立 HTML](https://github.com/gugewang76-ops/dsh-geneid/releases/download/v0.2.1/GeneID.html) 包含同一版数据和面板，不含 DSH 对话工具。独立版需使用支持 Web Workers 和 Web Crypto 的现代浏览器。

## 三种常用操作

打开**内置示例**，点“多候选”，展开 `ABC1` 查看两条匹配依据。点“全部”恢复 7 行，切到“人鼠关系图”，选择第 3 行 `INS`。点选小鼠候选 `Ins1` 或 `Ins2`，再点“身份卡”查看和下载。

| 任务 | 入口 | 操作 |
| --- | --- | --- |
| 整理列表 | 逐行结果 | 点环形图区分唯一、多候选、未匹配和拦截。按源基因或同源编号搜索。展开原行查看匹配依据，点“身份卡”保存带出处的 PNG 或 SVG。 |
| 核查同源 | 人鼠关系图 | 左侧查看原始输入，中间核实源候选，右侧对照另一物种。点选节点切换编号与同源组。窄栏会改成纵向排列。 |
| 交付数据 | 复制编号、导出 Excel | 复制只选取当前筛选中的唯一源基因，支持保留重复或按编号去重。概览图和 Excel 始终包含全表，关系图只导出当前行。 |

![人鼠关系图截图，人类 INS 连到小鼠 Ins1 和 Ins2，选中 Ins1 后下方显示编号](docs/relationships.jpg)

**判断时先看源基因。** 人类 `ABC1` 可能是 `HEATR6` 的别名，也可能是 `ABCA1` 的曾用符号。两者都会保留。人类 `INS` 唯一命中一个源基因，在 MGI 同源组里关联到 `Ins1` 和 `Ins2`。同源分布的分母是唯一匹配的输入行，歧义行不进入这个分母。

## 从 Excel 直接粘贴表格

1. 选“本地表格”再点“从 Excel 粘贴多列”。也可以直接粘到编号框，在多列提示中选择“按表格选列”。
2. 确认首行是列名还是数据。带表头时从第 2 行核对。无表头时从第 1 行核对，手动指定编号列和物种列的位置。Excel 区域通常用制表符，也可以粘贴逗号分隔的 CSV。
3. 看一眼显示的列名和物种选择，再点“开始核对”。可回到“编辑粘贴的表格”修改。粘贴只取得文本，若要检查原始格式、日期类型或公式，请直接选择 XLSX 文件。

![粘贴两列人鼠混合数据，首行包含“基因编号”和“物种”两个列名，下方可选择分隔符](docs/paste.jpg)

## 用对话操作

| 可以直接发给 DSH 的问题 | 主要工具 |
| --- | --- |
| 用基因身份证核对人类 ABC1、INS、P04637、MARCH1 和 1-Mar，说明所有候选及匹配证据。 | `geneid_lookup` |
| 先检查 genes.xlsx 的可见工作表和可识别的编号、物种列，暂不生成报告。 | `geneid_inspect` |
| 请在当前工作区生成空白的人鼠基因登记模板。 | `geneid_template` |
| 请按每行物种核对 genes.xlsx，导出完整的 Excel，并给出统计和文件位置。 | `geneid_batch` |

每次对话查询可给 1–20 个原始标识符。文件工具只处理本机当前工作区中的文件。可以显式指定工作表、编号列和物种列。批量工具向对话返回统计、路径、快照和校验值。聊天中提供的内容仍受模型与 DSH 的数据管理规则约束。希望输入留在本机窗口时，请使用侧栏面板。

## 表格准备与复核

支持 UTF-8 CSV、TSV 和 XLSX。首行是表头，默认处理第一张可见工作表。可以下载带文本格式及物种下拉框的模板，只填写第一张“输入”表。

| 基因编号 | 物种 |
| --- | --- |
| TP53 | 人 |
| HGNC:11998 | 9606 |
| P02340 | 小鼠 |
| ENSMUSG00000059552.1 | 10090 |

- 每行一个标识符。物种可用人、小鼠、human、mouse、9606、10090。未指定时自动查两种物种，不依据字母大小写猜测。冲突行请回到原文件确认。
- 支持 HGNC、MGI、NCBI Gene / Entrez、Ensembl 基因编号与 UniProt 主登录号。纯数字默认查 NCBI Gene ID。HGNC、MGI 可写带前缀的编号或用专用列。比如 `225` 默认命中人类 `ABCD2`，明确选择“别名”时命中 `EGR1`。
- 专用列和前缀会限定检索数据库。Ensembl 版本、UniProt 异构体、条目名和审核状态不会被独立核实。转录本、RefSeq 和任意蛋白编号不在本版转换范围内。
- 日期、公式、单元格错误、数字格式异常和疑似同格多编号会提示回查。Excel 自动改写的原文需要回到上游文件找回。未匹配仅表示当前快照没有命中。
- 每次最多 12 MiB、10,000 行、256 列。单个标识符最多 160 个字符。候选与关联明细合计超过 60,000 行时请拆分。中间空行保留原行号，尾部空行忽略。
- 报告包含“逐行结果”“待复核”“候选明细”“人鼠同源”“未匹配与拦截”“重复记录”“统计与来源”。按原行号与输入文件回连。额外原始列不会写入报告，工作区工具也不覆盖输入文件。

![小鼠 Ins1 身份卡预览，包含 MGI 编号、同源来源和快照日期，可下载 PNG 或 SVG](docs/card.jpg)

## 数据与适用边界

本版使用内置快照，运行时无需在线查询数据库。人类数据为 2026-12-18 的 [HGNC](https://www.genenames.org/download/) 45,633 条，适用 [CC0](https://www.genenames.org/about/license/)。小鼠数据及同源关系为 2026-12-21 的 [Mouse Genome Informatics, The Jackson Laboratory](https://www.informatics.jax.org/downloads/reports/index.html)，含 90,777 条小鼠记录及 20,179 个人鼠同源组，适用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。GeneID 对记录筛选、合并和压缩。详见[快照清单](data/manifest.json)及[第三方声明](THIRD_PARTY.md)。

同源组关联不能直接证明功能等价。结果仅供科研记录与编号复核。重要结论请沿权威编号回查来源及当前版本。点击外部数据库链接会访问对应站点。

## 构建和验证

仓库包含预构建入口与压缩快照，直接安装不需要构建依赖。开发验证使用 Node.js 24、pnpm 11。独立的工作簿检查还需 Python 3 与 openpyxl 3.1.5。

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run build
pnpm test
pnpm pack --pack-destination ./build
```

`python test/fixtures.py ./build/fixtures` 可生成 100 行合成数据。通过面板或 DSH 导出后，以 `python test/verify.py <报告路径> <输入路径>` 对照快照检查每行及所有候选。基线为 82 行唯一匹配、4 行多候选、2 行未匹配、12 行拦截。测试文件不含患者数据。
