---
name: paper-writing-hxs
description: Xiaoshen Han 的论文写作规范（机器人 / CV 会议论文，CVPR 风格）。写、改、审 LaTeX 论文正文、摘要、标题、表格、引用时使用；包括句子写法、结构、术语、格式、引用诚信、与代码核对事实、Overleaf 协作流程。
---

# 论文写作规范（hxs）

从机器人 / CV 会议论文（如 COMPASS）的多轮写作中总结。分析和讨论用中文写在对话里，LaTeX 直接用英文写进论文。

## 1. 句子

- **不照搬已有论文的句子。** 参考论文只用来学风格和结构。
- **长度。** 段首一句短结论；之后每句 15–25 词，每句最多一个从句。不写长难句，也不连续写 5–10 词的碎句。
- **连接。** 多用 whereas、however、therefore 等连接词；连续几句换着主语开头。
- **指代明确。** 不写 "the two"、"it"、"this" 这类要读者回头找的指代，每句单独拿出来也能读懂。
  - 差：`which connects the two through a task field`
  - 好：`which bridges VLM reasoning and dexterous control through compiled task fields`
- **结果之后写意义。** 陈述一个事实后，接着写它带来什么好处。
  - 差：`No LLM is queried during execution.`
  - 好：`With no VLM queries in the control loop, execution remains smooth while preserving the policy's reactivity and robustness during contact-rich manipulation.`
- **用分词区分主次。** 主动作做谓语，结果用分词。
  - `the agent reasons about the instruction and the scene, compiling its decisions into ...`
- **结论用正面陈述。**
  - 差：`neither a strong agent nor a strong policy alone is sufficient`
  - 好：`success depends on both the reasoning capabilities of the agent and the motor skills of the policy`
- **领域惯用词。** closed-loop control、distractors、spatial arrangements、bridges、contact-rich manipulation、real-time。
- **平实动词。** 用 check / keep / store / handle 这类机器人论文常用词（VoxPoser、Diffusion Policy、π0.5 的水平）。避免显得花哨或有歧义的词：screen、resides、absorbed、blends、swings、steps back、look-alike、admissibility。
- **禁用词。** 不用第二人称 "you"（显得有攻击性）；不用 simple、exactly、stand out、best-ever 这类夸张词；Related Work 里不写 "in stark contrast"。
- **说法和动作要准确。** 写之前想清楚范围，例如 "deviate from the task plan" 比 "head toward the wrong object" 覆盖面更广也更准确。

## 2. 结构

- **总分结构。** 每个大节、每个小节、每段，先用一句结论，再展开。
- **段落标题平实地说明内容。** 例如 "Admissibility test"、"Field state and ledger"。不用口号式标题，如 "One carrier for each reasoning need"、"Every term needs a reason"。
- **段落顺序要让逻辑关系一眼可见。** 每个小节开头用一句话把它和上一节连起来；符号在使用之前定义。
- **Method 只讲方法本身。**
  - 讲清各组件如何连接、各自负责什么。
  - 不和已有方法比较，对比都放到 Related Work。
  - 不罗列多个实验的例子，保持通用；四个 claim 和组件的对应放在 Intro 和实验分析里。
  - 实现数值（工作区大小、预算、阈值）放附录。
- **比喻。** 摘要和方法里不用比喻；人类大脑 / 小脑这类类比只在 intro 第一段出现一次。
- **Related Work 语气。** 先肯定对方的贡献，再沿一个维度和我们比较。
- **不提前下结论。** Method 里不引用还没有数据支撑的实验结论。

## 3. 术语

- 先定下全文术语，第一次出现时给出定义，之后全文一致。改术语就全文一起改，包括标题、表头、图注。
- policy 第一次出现写全称（如 "a pretrained, frozen visuomotor policy"），之后写 "the policy"。
- 时间上用 before execution / at run time；offline / online 只在实验对比里用，不加连字符。
- 避免和其他领域的已有含义冲突，例如不写 "value function"（会联想到 RL），不写 "task program"（太像 Code as Policies）。
- 模型称呼要和它的实际能力一致：会看图的模型称 VLM，或在第一次出现时说明 "LLM" 也接收图像。

## 4. 格式（LaTeX）

- Oxford comma："A, B, and C"。
- `~\cite{a,b}`：`~` 前没有空格，`\cite` 里不加空格。
- 正文写 "Fig." 和 "Table"，句首写 "Figure" 和 "Table"；多个写 "Figs. 1, 2, and 3"。
- `\eg, `、`\ie, `；`$\times$2` 不加空格；公式引用用 `\eqref{}`；引号用 ``` ``...'' ```；撇号用直撇号 `'`，不用 Unicode 弯撇号。
- 正文小写，标题用 title case。检查时态、冠词、单复数。
- 表格只用一种高亮颜色（`\best{}` 浅蓝），不用紫色。列太窄会断词时用 `>{\raggedright\arraybackslash}p{}`；不要用 `\resizebox` 把表缩得太小。
- 未完成的内容用 `\todohxs{label}` 标出，方法名用 `\ours`，候选方案用 `\altname{}`（橙色，投稿前删除）。
- 图裁掉白边，排版紧凑，字体用 Arial（sans-serif）。

## 5. 引用

- 用到的工作都要引，宁多勿少；但每条都要核对 arXiv ID 和标题，绝不编造。
- 自己的论文在确实相关时引用（相关工作、感知、动作表示、异步执行等），牵强的不引，实事求是。
- 有和我们很接近的工作（如 AFI、Critic in the Loop），在 Related Work 里主动说明差异。

## 6. 事实和数据

- **主张必须和代码、日志一致。** 写方法细节或实现参数前，先查实际代码库和实验日志，不凭印象写。查不到的内容标 `\todohxs`，不猜。
- **数字要能被表格支撑。** 例如 "stronger models are cheaper" 必须和费用列一致。
- **样本量小时注意显著性。** 15 次 trial 时，9/15 对 6/15 不显著（Fisher p≈0.47），这时以 progress 为主来讲，成功率的措辞要收着写。
- **口径统一。** 执行时间、准备时间、每条和每套的定义全文一致；口径不同的结果要在表注里注明。
- **不扩大结论。** 没做完的任务不写成已完成；"so far" 这类临时措辞投稿前必须改掉。

## 7. 标题和方法名

- 方法名最好能凑成缩写，每个词都对应方法里实际存在的东西（如 COMPASS = COMpiled Potentials for Action Selection and Steering）；不要为了凑字母塞进不准确的词（如 Offline、Multimodal）。
- 定名前检索是否重名；有重名时，靠副标题和缩写展开区分开。
- 标题直接点明核心思想（如 "Reasoning Before Moving"）。

## 8. 协作流程

- 论文在 Overleaf 上，可能有合作者直接修改。**每次改之前先从 Overleaf `read_file` 拉最新版**，不能用本地旧快照覆盖别人的修改。
- 改完编译一次，检查 undefined reference、overfull box 和页数；必要时把页面渲染出来看。
- 别人改得更好时，按句子做 diff 对比，总结可以学的写法，补充到本 skill。
- 篇幅超出时，压缩的优先顺序：Method 里的冗余句 → 把算法或细节移到附录 → 合并 Related Work 段落。
