/* Canonical slide manifest (paper-subsection academic style) */
window.DECK_MANIFEST = {
  title: "ARDY (SIGGRAPH 2026) — 论文汇报",
  slides: [
    {
      id: "01-cover",
      file: "slides/01-cover.html",
      section: "Title",
      title: "ARDY (SIGGRAPH 2026)",
      claim: "Autoregressive Diffusion with Hybrid Representation for Interactive Human Motion Generation.",
      notes: "本文由 NVIDIA 与 ETH Zürich 发表于 SIGGRAPH 2026。目标是构建一个流式自回归扩散模型，在单卡 RTX 4090 上以 33 ms（4 步）的延迟，原生支持在线文本切换以及路径、路点、全身关键帧、末端位姿和键鼠实时控制。"
    },
    {
      id: "02-trilemma",
      file: "slides/02-trilemma.html",
      section: "1. Introduction",
      title: "实时、连贯与精确控制的矛盾",
      claim: "分析低延迟、动作连贯性与精确空间控制难以同时兼顾的三个核心成因。",
      notes: "从三个直接成因切入：(1) 低延迟与连贯性：离线双向注意力完整但无法交互；自回归窗口过短（Table 3 中 G=4 帧）会导致 FID 恶化至 0.224、R-Prec 跌至 33.4%，历史过短则无法判断非周期复合动作的当前阶段。(2) 低延迟与精确控制：测试时梯度优化虽然把误差压到 0.45 cm，但 MaskControl 延迟高达 68.65 s；强行将扩散压至 1–2 步则位置误差升至 1.04 m。(3) 连贯性与精确控制：显式空间易覆写但高维特征在少步扩散下 FID 恶化至 0.065；纯潜空间连贯但无法写入全局 3D 坐标；看不到窗口外目标导致 DiP 在 9s 远期任务中误差升至 17.64 cm。"
    },
    {
      id: "03-landscape",
      file: "slides/03-landscape.html",
      section: "2. Related Work",
      title: "现有条件动作生成方法对比",
      claim: "Table 1 对比离线与在线方法在实时性、在线文本、空间控制与上下文长度上的差异。",
      notes: "Table 1 总结了现有方法的能力矩阵：MaskControl 和 Kimodo 为离线生成，无法实时交互；在线方法中，MotionStreamer 不支持空间约束，AMDM/DartControl 依赖 RL 或优化且上下文极短，DiP 历史 1s、未来 2s 且不支持关节旋转控制。ARDY 在不依赖测试优化和 RL 的前提下覆盖了全部控制项，并将上下文扩展到 8s 历史与 10s 未来。"
    },
    {
      id: "04-hybrid-rep",
      file: "slides/04-hybrid-rep.html",
      section: "3.1–3.2 Method",
      title: "混合动作表征与因果动作分词器",
      claim: "全局显式 Root 支持直接覆写，因果 FSQ 潜空间 Body 压缩高维特征，解码端 Global2Local 减少滑步。",
      notes: "ARDY 将每一帧拆为 5 维全局根特征 m_root=(p, cosψ, sinψ) 与身体特征 m_body=(θ, J, J̇, c)。Body 经 8 层因果 Transformer 以 Patch P=4 帧打包并经 64 级 128 维 FSQ 量化，再与全局 Root 拼接为混合 Token。关键细节是解码身体前先将全局 Root 转为局部速度与高度 (Global2Local)，并叠加权重 0.01 的脚部触地滑步损失。消融表明混合表征较纯显式将路点误差从 20.3 cm 降至 2.4 cm，Global2Local 将路点误差从 6.0 cm 降至 2.4 cm。"
    },
    {
      id: "05-denoiser",
      file: "slides/05-denoiser.html",
      section: "3.3–3.4 Method",
      title: "交错两阶段自回归扩散去噪器",
      claim: "每步去噪先预测干净全局 Root，再条件化预测潜空间 Body，并在多步去噪中交错迭代。",
      notes: "逐步说明：(1) 约束注入：当前窗口内对带噪 Root 执行掩码硬覆写，显式 Body 约束与掩码拼接进特征维，窗口外远期目标作为额外变长 Token 追加；(2) Root Transformer（8L/8H/1024D）先预测干净全局 Root 并 detach；(3) Body Transformer 以干净 Root 为条件预测潜空间 Body，且全程禁用 Dropout 以防稀疏 Root 约束丢失；(4) 拼接重加噪进入下一步实现双向耦合。Table 2 表明两阶段较单阶段将路点误差从 16.4 cm 降至 2.4 cm。"
    },
    {
      id: "06-replanning",
      file: "slides/06-replanning.html",
      section: "4.1 Runtime",
      title: "流式推理与延迟感知重规划",
      claim: "利用 B 帧预生成缓冲同步播放并作为历史条件，掩盖超过单帧间隔的推理延迟。",
      notes: "20 fps 下帧间隔为 50 ms。4 步模型耗时 33 ms 小于 50 ms，无需缓冲（B=0）；10 步模型耗时 63 ms，若无缓冲会卡顿 13 ms，设置 B=1 帧缓冲后可用预算扩至 100 ms，实现无掉帧切换。此外推理期将历史与未来约束窗口均截断在 8s 以内，每次滚动前把历史末帧 Root 平移至原点以防绝对坐标漂移。"
    },
    {
      id: "07-demo",
      file: "slides/07-demo.html",
      section: "4.2 & 5.1 Results",
      title: "多模态可控生成定性结果",
      claim: "展示 Bones Rigplay 测试集上四类运动学约束与在线文本联合控制效果。",
      notes: "Bones Rigplay 包含约 700 小时、150+ 演员的 27 关节动捕数据，按动作类别严格 90/10 划分（315k 训练 / 35k 零样本测试）。图示覆盖稠密根轨迹、稀疏路点、全身关键帧及末端关节位置与旋转控制；鼠标路点经插值平滑、键盘速度经插值积分后统一作为 Root 轨迹输入。"
    },
    {
      id: "08-ablations",
      file: "slides/08-ablations.html",
      section: "5.2–5.3 Ablation",
      title: "消融实验与超参数分析",
      claim: "在 Bones Rigplay 上验证核心架构设计及生成窗口、扩散步数与 Patch 大小的影响。",
      notes: "依次切换四组结果：(1) 架构消融验证混合表征、两阶段与 Global2Local 的各自贡献；(2) 生成窗口 G=4 帧会发散漂移，G=40 帧质量与语义最佳，G=8 帧切词更快；(3) 扩散步数 1–2 步误差崩溃，4 步实用，10 步已接近 100 步；(4) Patch P=1 后期发散，P=8 损失姿态细节，P=4 最均衡。Tokenizer 类型方面，Vanilla AE 在 G=40 下易发散，因此默认选用 FSQ。"
    },
    {
      id: "09-benchmarks",
      file: "slides/09-benchmarks.html",
      section: "6. Benchmark",
      title: "公开基准对比与人工感知评测",
      claim: "在 HumanML3D 上分别对比离线方法 MaskControl 与自回归方法 DiP，并给出 240 组盲测结果。",
      notes: "HumanML3D（剔除无原生旋转的 HumanAct12，保留原生 SMPL 旋转避免 IK 后处理）：(1) 对比 MaskControl：不加测试优化时 ARDY 误差 4.15 cm vs 46.18 cm 且快 3 倍；加优化后 0.30 cm @ 9.25s vs 0.45 cm @ 68.65s；(2) 对比 DiP：同为 0.15s 延迟，窗口外远期目标误差 2.92 vs 17.64 cm，FID 0.100 vs 1.453；(3) 240 组人工盲测中 ARDY 在三项指标上均获 64.6%–67.5% 偏好率。"
    },
    {
      id: "10-conflicts",
      file: "slides/10-conflicts.html",
      section: "Discussion I",
      title: "多条件冲突分析与取舍机制",
      claim: "基于 ARDY 输入注入机制剖析条件冲突成因，并给出分层取舍原则。",
      notes: "紧扣 Sec. 3.4 机制批判：ARDY 对 Root 采用输入端硬覆写且无 Dropout，对 Body 采用拼接与 L_goal 软约束，对文本仅注入单 Token 与 CFG，且训练约束全部采自同一条真值。因此冲突时 Root 强拉与 Body 先验对抗易导致滑步或扭曲。系统层应按四级取舍：L0 物理可行域投影为硬底线；L1 显式接触关键帧 ≥ 安全路径 > 抽象文本；L2 按部位解耦或放宽非刚性时间戳；L3 依动画/游戏/机器人场景动态分配权重，并用分模态 CFG 替代刚性覆写。"
    },
    {
      id: "11-failures",
      file: "slides/11-failures.html",
      section: "Discussion II",
      title: "方法局限性与失效场景分析",
      claim: "结合模型架构设定与论文 Sec. 7，归纳六类典型失效场景及其成因。",
      notes: "逐条对应架构成因：(1) 纯运动学无物理动力学 → 推搡、负重、复杂地形易滑步浮脚，机器人真机需外接物理跟踪器；(2) 10s 训练上限与 8s 推理截断 → 超 8s 远期目标被忽略、跨分钟指令遗忘前序阶段；(3) 无 3D 场景/物体几何条件 → 狭窄空间穿梭与人-物交互易穿模抓空；(4) 20 fps + Patch 4 + G=40 + 27 关节骨架 → 高频瞬态被平滑、无手指、切词偏慢；(5) 同源真值约束训练 + Root 硬覆写 → 矛盾/超速/OOD 约束易崩坏；(6) 自回归误差累积 + 156M 多步扩散 + Llama-3-8B → 长时间无约束易漂移，多 NPC 或机载端算力受限。"
    },
    {
      id: "12-summary",
      file: "slides/12-summary.html",
      section: "7. Conclusion",
      title: "总结与后续研究方向",
      claim: "概括 ARDY 的三项主要技术贡献及面向物理交互与长程记忆的三个改进方向。",
      notes: "总结三点技术贡献（混合表征、交错两阶段去噪、延迟感知重规划）以及三个后续方向（融合动力学与物理仿真、结构化长记忆与单步扩散加速、场景几何感知与显式冲突仲裁）。"
    }
  ]
};
