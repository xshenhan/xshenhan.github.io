/* Canonical slide manifest with optional presenter notes (toggle with N) */
window.DECK_MANIFEST = {
  title: "ARDY — SIGGRAPH 2026 Paper Reading",
  slides: [
    {
      id: "01-cover",
      file: "slides/01-cover.html",
      section: "Title",
      title: "ARDY (SIGGRAPH 2026)",
      claim: "Autoregressive Diffusion with Hybrid Representation for Interactive Human Motion Generation.",
      notes: "开场直接展示核心能力：NVIDIA 与 ETH Zürich 在 SIGGRAPH 2026 提出的 ARDY，用一个自回归扩散模型同时实现在线文本切换、路径/路点、全身关键帧、末端位姿和键鼠实时操控，4 步去噪在 RTX 4090 上平均延迟仅 33 ms。"
    },
    {
      id: "02-trilemma",
      file: "slides/02-trilemma.html",
      section: "Motivation",
      title: "实时可控动作生成的三重张力",
      claim: "低延迟、动作连贯与精确控制在计算范式、表征空间与时间视野上存在结构性矛盾。",
      notes: "【自然切入问题1】为什么低延迟、动作连贯与精确控制难以兼得？(1) 因果视野悖论：离线双向注意力连贯但慢；自回归短窗口（如 G=4 帧）会导致 FID 恶化到 0.224、R-Prec 暴跌至 33.4%，短历史（DiP 1s）无法判断非周期多阶段动作（走→弯腰捡物→再走）是否已完成。(2) 迭代开销冲突：MaskControl 测试时优化将误差压到 0.45cm 但耗时 68.65s；强压至 1-2 步去噪则误差崩盘（1.04m）。(3) 表征与预判矛盾：显式空间易覆写但高维难学（FID 0.065），纯潜空间连贯却难写回全局坐标；看不到窗口外远期目标只能临近硬拉（DiP 17.64cm）。"
    },
    {
      id: "03-landscape",
      file: "slides/03-landscape.html",
      section: "Motivation",
      title: "方法全景对比 (Table 1)",
      claim: "ARDY 首次在不依赖测试时优化与 RL 的前提下，全维度打通流式实时、在线文本与长程运动学控制。",
      notes: "对照 Table 1：离线方法（MaskControl/Kimodo）无法实时交互；在线方法要么不支持空间控制（MotionStreamer），要么历史/未来窗口太短（AMDM 0.03s、DartControl 0.07s/0.27s、DiP 1s/2s）或需外挂 RL/优化。ARDY 是唯一实现 8s 变长历史 + 10s 远期目标 + 旋转控制的原生流式模型。"
    },
    {
      id: "04-hybrid-rep",
      file: "slides/04-hybrid-rep.html",
      section: "Method",
      title: "混合表征与因果 FSQ 分词器",
      claim: "显式全局 Root 保证无漂移精确覆写，FSQ 潜空间 Body 压缩高维肢体动态，解码端 Global2Local 抑制滑步。",
      notes: "核心设计直觉：不要在“纯显式”和“纯潜空间”之间二选一。Root 只有 5 维（位置+朝向），留在显式全局坐标可直接覆写约束；Body 包含 27 关节旋转/位置/速度/触地，用 8 层因果 Transformer + FSQ (64级×128D, Patch=4) 压缩。关键细节：生成时用全局 Root，解码身体前先转为局部速度 (Global2Local)，大幅降低脚底打滑（0.303→0.264）与路点误差（6.0→2.4cm）。"
    },
    {
      id: "05-denoiser",
      file: "slides/05-denoiser.html",
      section: "Method",
      title: "交错两阶段自回归去噪器",
      claim: "每步去噪先解干净全局 Root，再条件化生成潜空间 Body，并在多步迭代中持续双向修正。",
      notes: "点击可逐步展示单步去噪流向：(1) 对当前窗口带噪 Root 执行硬覆写，拼接身体约束与掩码，并把窗口外远期目标作为额外 Token 追加；(2) Stage 1 Root Transformer 先预测干净 Root 并 detach；(3) Stage 2 Body Transformer 在明确全局位移下预测 Body；(4) 拼接后重加噪进入下一步实现双向耦合。两阶段比单阶段将 Waypoint 误差降低 6.8 倍（16.4→2.4cm）。训练禁用 Dropout 防止稀疏 Root 约束丢失。"
    },
    {
      id: "06-replanning",
      file: "slides/06-replanning.html",
      section: "System",
      title: "延迟感知重规划",
      claim: "用 B 帧预生成缓冲同时播放并充当历史条件，无缝隐藏超过单帧间隔的扩散推理耗时。",
      notes: "20 fps 下每帧间隔 50ms。4-step 模型耗时 33ms < 50ms，可设 B=0 零缓冲直出；10-step 耗时 63ms > 50ms，若无缓冲会卡顿，启用 B=1 帧缓冲后预算扩至 100ms，异步线程在播放缓冲帧期间完成推理并无缝拼接。同时推理期采用 ≤8s 滑动窗口和每步原点归零平移防止长距离漂移。"
    },
    {
      id: "07-demo",
      file: "slides/07-demo.html",
      section: "Results",
      title: "多模态可控生成展示",
      claim: "单一模型原生支持稠密路径、稀疏路点、全身关键帧、末端位姿与实时键鼠驱动。",
      notes: "展示 Bones Rigplay (700h, 150+ 演员, 27 关节, 按动作类别严格 90/10 零样本划分) 上的定性效果：灰到蓝表示时间推进，红色为输入约束。鼠标路点经线性插值平滑、键盘速度经插值积分后都统一映射为 Root 轨迹输入。"
    },
    {
      id: "08-ablations",
      file: "slides/08-ablations.html",
      section: "Experiments",
      title: "架构消融与超参数权衡",
      claim: "Bones Rigplay 大规模消融定位了窗口 G=40、步数 K=4~10、Patch P=4 的帕累托甜点。",
      notes: "可切换 4 组交互视图：(1) 架构消融：纯显式表征 Waypoint 误差 20.3cm、单阶段 16.4cm、去 Global2Local 6.0cm，均远逊于 ARDY 2.4cm；(2) Horizon G：G=4 崩溃，G=40 最稳，G=8 切换更快；(3) Steps K：1-2 步崩盘，4 步即实用，10 步逼近 100 步上限；(4) Patch P：P=1 训练失稳，P=8 丢失姿态细节，P=4 最优。"
    },
    {
      id: "09-benchmarks",
      file: "slides/09-benchmarks.html",
      section: "Experiments",
      title: "HumanML3D 基准与感知评测",
      claim: "无优化时误差仅为 MaskControl 的 1/11；长程远期目标误差仅为 DiP 的 1/6，人工盲测大幅胜出。",
      notes: "在公开 30h HumanML3D 上隔离专有数据影响：(1) 对比离线 SOTA MaskControl：不加测试时优化时 ARDY 误差 4.15cm vs 46.18cm 且快 3 倍；加优化后 0.30cm @ 9.25s vs 0.45cm @ 68.65s；(2) 对比在线 DiP：窗口外远期目标下 ARDY 保持 2.92cm / FID 0.100，DiP 退化到 17.64cm / FID 1.453；(3) 240 组盲测 ARDY 胜率 64.6%–67.5% vs DiP 4.2%–9.2%。"
    },
    {
      id: "10-conflicts",
      file: "slides/10-conflicts.html",
      section: "Discussion",
      title: "条件冲突时的仲裁机制",
      claim: "ARDY 隐式表现为 Root 硬覆写主导；理想系统应建立物理底线 → 硬几何 → 时空解耦 → 意图策略的四层仲裁。",
      notes: "【自然展开问题2】剖析 ARDY 架构：三路条件权重不平等（Root 输入硬覆写 + 无 dropout > Body 拼接 + L_goal > 文本单 token + CFG），且训练仅采样同条真值，冲突时易强拉滑步或撕裂。理想系统应：(L0) 物理可行域投影为不可违背底线；(L1) 显式接触关键帧 ≥ 避障路径 > 抽象文本，文本降级为风格修饰；(L2) 空间解耦（下肢跟路径、上肢跟文本）+ 弹性时间重参数化（放宽时间戳或平滑切步态）；(L3) 按动画/游戏/机器人场景切换优先级模板，并辅以分模态 CFG 与部分冲突训练样本。"
    },
    {
      id: "11-failures",
      file: "slides/11-failures.html",
      section: "Discussion",
      title: "局限性与典型失效边界",
      claim: "脱离“开阔平地、单人、≤8s 窗口、合理约束、桌面 GPU”假设时，ARDY 会在六类场景显著退化。",
      notes: "【自然展开问题3】六类失效边界：(1) 强物理接触/推搡/复杂地形：纯运动学模型无物理动力学，机器人真机易摔倒；(2) 超 8s 远期规划与跨分钟任务：窗口硬截断导致无法提前绕路或遗忘前置动作；(3) 人-物/场景几何交互：无 3D 网格/点云条件易穿模抓空；(4) 高频瞬态与毫秒响应：20fps + Patch=4 + G=40 + 27 关节无手指；(5) 矛盾或 OOD 极端约束：Root 硬覆写与先验冲突导致崩坏；(6) 无限长滚动漂移与端侧并发：156M 多步扩散 + Llama-3-8B 编码器在多 NPC 或 Jetson 端侧难以实时。"
    },
    {
      id: "12-summary",
      file: "slides/12-summary.html",
      section: "Summary",
      title: "总结与展望",
      claim: "选对混合表征与两阶段解耦，比外挂优化更能重塑实时动作生成的帕累托前沿。",
      notes: "收尾总结三大启示（混合表征、交错两阶段、延迟感知缓冲）与四个演进方向（物理动力学统一、一步快捷扩散 MeanFlow/Consistency、结构化长记忆与 3D 场景感知、显式冲突仲裁）。"
    }
  ]
};
