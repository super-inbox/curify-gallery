# 巴菲特系列：交付与后续 TODO

记录日期：2026-12-02（Asia/Shanghai）。本轮需求：用现有模板先做三张，记录后续事项。

## 已完成

- [x] 《巴菲特：一生六个节点》：`01-buffett-life.png`，现有 `template-serpentine-timeline-infographic`。
- [x] 《巴菲特与芒格：改变投资方式的伙伴》：`02-buffett-munger.png`，现有 `template-history-timeline-infographic`。
- [x] 《巴菲特与盖茨：从相识到慈善》：`03-buffett-gates.png`，现有 `template-serpentine-timeline-infographic`。
- [x] 三张均为 1024×1536 PNG；使用现有模板的实际 base_prompt 和参数，经内置 image_gen 生成。没有通过 Curify 线上生成接口运行，也没有记录为线上生成任务。
- [x] 保存 template IDs、参数、最终 prompt、修订 prompt、图片哈希与尺寸。见 `generation-manifest.json`、三个 `.prompt.txt`、`edit-prompts.json`。
- [x] 检查文字、日期、节点、顺序和图片寓意。两张蛇形图均 6 节点，顺序 01→02→03→04→05→06；芒格图为四节点纵向时间线。
- [x] 修正人生图 1965 节点中的飞机、铁路等后期业务示意，改为纺织场景；修正盖茨图四家基金会像墓碑的问题，改为办公建筑；调整 1991 相识场景人物年龄。

状态更新（2026-12-02）：已补三张英文版，六条content drop记录、别名、模板参数、搜索索引和回归已完成；12个CDN资产已验证。前端推送目标 codex/seo-week1-content-20261201，未验证生产部署。V26/V27已追加到visual design中英文发布序列，未平台排期或发布。

## 后续优先事项

- [ ] P1：创建「双人关系故事图」新模板。独立参数至少包括 person_a、person_b、relationship_type、each_contribution、dated_events、changes、source_note、language、visual_style。双人肖像＋双方贡献＋共同事件＋关系变化；不默认对立，不自动补心理动机或人物语录。
- [ ] P1：把这批案例用于新模板对照：芒格侧重投资理念与搭档贡献；盖茨侧重相识、合作、治理角色及后续慈善安排。验收：关系不是两个独立履历，日期与来源可追溯，不把基金会职务等同于私人友谊。
- [ ] P1：将历史时间线模板的标题、节点、来源、风格拆成独立参数。现版只有 timeline_topic，本批通过长参数约束实现，维护不便；避免自动添加年代、人物动机与不适用的英文副标题。
- [x] P1：按用户本轮授权完成既有内容流程的 content drop：核验模板当前线上版本、选择最终图片、CDN 上传与可访问验证、生成示例元数据/别名/参数、更新搜索内容索引并回归。候选词：巴菲特、Warren Buffett、巴菲特人生时间线、巴菲特与芒格、Buffett Munger、巴菲特与盖茨、Buffett Gates、慈善时间线。不要把本地生成误标为已上线。
- [ ] P2：扩展人物关系内容，先调研导师格雷厄姆、家族慈善治理、接班人阿贝尔；避免重复生平节点，分别明确关系主题与来源。
- [ ] P2：另做「从财富积累到慈善安排」选题，按年份区分承诺、实际捐赠、剩余股份和未来目标，避免把财产估值、股份比例及孩子受托管理混为一谈。
- [ ] P2：另做「慈善午餐」案例。先查 2022 拍卖最终金额、成交日期、受益机构及累计筹款官方记录；人民币换算须标明当时口径。
- [ ] P2：饮食逸闻仅在原始采访核实后考虑制作。不可用长寿个案推导饮食健康因果；与投资/慈善系列区分。
- [ ] 发布适配：确认平台与账号，准备标题、配文、裁切和可读性检查后再排期；当前没有创建发布任务。

## 用户提供的微信素材：待核实与取舍

来源：https://mp.weixin.qq.com/s/RlXn1TrKDptXXBYFnzuDSw?scene=1 。网页访问遇验证页；用户在聊天中提供了正文，本记录依据所提供文字梳理，不声称抓取到网页原文。

| 素材说法 | 本批处理 / 待办 |
|---|---|
| 巴菲特去世、96岁 | 已与伯克希尔 2026-12-01 公告核对，纳入图中。 |
| 95岁卸任 CEO | 图中采用可核实的 2026-01-01 阿贝尔接任节点；不等同于当日退出所有董事会角色。 |
| 个人财富1600亿／1500亿／1490亿美元 | 正文混合不同时间估值，未纳入；需逐项标日期与估值来源。 |
| 股份占财富99.5%，所以只给孩子0.5% | 不能由股份占比直接推出遗嘱个人继承比例；待查原信，不作图表事实。 |
| 过世后10年捐完，与2034年底前捐完 | 不同时间的安排须梳理版本；本图只写2026公告中的2034目标，明确是目标而非已完成。 |
| 捐赠名单没有盖茨基金会 | 图中客观写后续四家家族基金会安排，不据此推断私人关系破裂或原因。 |
| 48年不喝白开水、每天五罐可乐、从不饮酒 | 待查原始采访、具体时间和转述上下文；未用于三张图。 |
| 热狗薯条让心情愉悦／像6岁儿童饮食 | 不把个人玩笑或习惯写成健康结论；未用于三张图。 |
| 2022最后午餐拍卖1900.01万美元 | 留作独立案例，待查拍卖方或受益机构原始记录。 |

## 核验来源

- 伯克希尔讣告及生平回顾：https://www.berkshirehathaway.com/news/dec0126.pdf
- 美联社生平报道（1956合伙企业）：https://apnews.com/article/eb3d24dc3a4446eb853d72a21edd84e0
- 伯克希尔2023年报（2024年发布），第2页芒格致敬，含1959相识、1965理念建议、2023离世：https://www.berkshirehathaway.com/2023ar/2023ar.pdf
- CEO交接 SEC 公告：https://www.sec.gov/Archives/edgar/data/1067983/000119312526004727/d32284d8ka.htm
- 盖茨2016年回忆，确认1991-07-05相识：https://www.gatesnotes.com/snapshots-of-an-amazing-friendship
- 基金会受托人任职2006—2021：https://www.gatesfoundation.org/about/leadership/warren-buffett
- 2006慈善承诺、2010共同倡议：https://www.givingpledge.org/pledger/warren-buffett/
- 2026-07-14四家基金会与2034目标：https://www.berkshirehathaway.com/news/jul1426.pdf

图片为现代插画演绎，并非历史照片。三张均在页脚标示来源与插画属性；图内没有采用未经核实的财富估值、继承比例、饮食健康论断或私人关系动机。

## 更大的产品策略 TODO（2026-12-02）

用户明确将重点扩展至 Search × Agent 的整体设计产品策略：模板匹配、Creative Exploration、已有 Design Agent 如何共享入口和任务状态、分别承载什么需求，兼顾自有产品与通用Agent分发。研究和规划统一保存在 super-inbox/agentic-adhoc/design-agent-v0/planning/search-design-agent-2026-12-02/，不放 frontend production。双人关系模板保留为其中一个具体能力增量，不能替代整体策略讨论。
