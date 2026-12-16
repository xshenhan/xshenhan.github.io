/* Canonical slide manifest for ARDY Paper Reading Deck */
window.DECK_MANIFEST = {
  title: "ARDY [SIGGRAPH 2026] — Paper Reading & 深度讨论",
  subtitle: "实时、可控的人体动作生成",
  slides: [
    {
      id: "01-cover",
      file: "slides/01-cover.html",
      section: "概览",
      title: "ARDY: 实时可控人体动作生成",
      claim: "SIGGRAPH 2026 (NVIDIA & ETH Zürich)：混合表征 + 两阶段自回归扩散，实现 33ms 在线文本与长程运动学控制。"
    },
    {
      id: "02-problem",
      file: "slides/02-problem.html",
      section: "背景",
      title: "离线与在线方法的鸿沟 (Table 1)",
      claim: "现有方法要么离线慢但可控，要么在线快却缺原生空间控制或受限于短上下文，ARDY 首次全维度打通。"
    },
    {
      id: "03-hybrid-rep",
      file: "slides/03-hybrid-rep.html",
      section: "方法 1",
      title: "混合表征与因果 FSQ 动作分词器",
      claim: "显式全局 Root（防漂移、可覆写）+ 压缩 FSQ 潜空间 Body（高生成效率）+ 解码端 Global2Local（抗滑步）。"
    },
    {
      id: "04-denoiser",
      file: "slides/04-denoiser.html",
      section: "方法 2",
      title: "交错两阶段自回归扩散去噪器",
      claim: "每步去噪先预测干净全局 Root 再条件化预测潜空间 Body，结合变长历史(≤8s)与窗口外未来目标(≤10s)。"
    },
    {
      id: "05-replanning",
      file: "slides/05-replanning.html",
      section: "系统",
      title: "流式推理与延迟感知重规划",
      claim: "用 B 帧预生成缓冲同步播放并充当历史条件，无缝掩盖多步扩散延迟；动态窗口渐进吸纳远期目标。"
    },
    {
      id: "06-qualitative",
      file: "slides/06-qualitative.html",
      section: "演示",
      title: "多模态可控交互演示与定性结果",
      claim: "单一模型原生支持流式文本切换、路径/路点、全身关键帧、末端位姿与键鼠实时操控，无需外挂优化或 RL。"
    },
    {
      id: "07-ablations",
      file: "slides/07-ablations.html",
      section: "消融",
      title: "Bones Rigplay 大规模消融与权衡探索",
      claim: "700 小时数据验证混合表征、Global2Local、两阶段解耦以及窗口/步数/Patch 大小的帕累托最优点。"
    },
    {
      id: "08-benchmarks",
      file: "slides/08-benchmarks.html",
      section: "评测",
      title: "HumanML3D 基准对比与感知评测",
      claim: "原生控制误差远超无优化 MaskControl (4.15 vs 46.18 cm)；长程目标误差仅为 DiP 的 1/6 (2.92 vs 17.64 cm)。"
    },
    {
      id: "09-q1-trilemma",
      file: "slides/09-q1-trilemma.html",
      section: "问题 1",
      title: "Q1：低延迟、动作连贯与精确控制为何难兼顾？",
      claim: "三者在计算范式、表征空间与时间视野上存在结构性张力，ARDY 通过混合解耦与缓冲调度将其推向新前沿。"
    },
    {
      id: "10-q2-conflicts",
      file: "slides/10-q2-conflicts.html",
      section: "问题 2",
      title: "Q2：文本、路径与关键帧冲突时如何取舍？",
      claim: "剖析 ARDY 硬覆写导致的隐式失衡，提出四层仲裁金字塔：物理底线 > 场景硬约束 > 时空解耦 > 意图策略。"
    },
    {
      id: "11-q3-failures",
      file: "slides/11-q3-failures.html",
      section: "问题 3",
      title: "Q3：论文方法在哪些场景下可能失效？",
      claim: "从纯运动学无物理、8s 上下文截断、无场景几何、Patch/低帧率平滑、冲突/OOD 约束与算力瓶颈六大维度诊断。"
    },
    {
      id: "12-takeaways",
      file: "slides/12-takeaways.html",
      section: "总结",
      title: "核心启发与下一代交互式动作生成",
      claim: "从 ARDY 出发，通向物理动力学统一、结构化长记忆、快捷少步扩散与显式冲突仲裁的具身交互动作基础模型。"
    }
  ]
};
