window.DECK_MANIFEST = {
  title: "DaDu-Corki: Algorithm-Architecture Co-Design for Embodied AI-powered Robotic Manipulation",
  venue: "ISCA '25",
  slides: [
    {
      id: "cover",
      file: "slides/01-cover.html",
      section: "Title",
      title: "DaDu-Corki (ISCA '25)",
      claim: "面向具身智能机械臂操作的算法—架构协同设计：解耦 LLM 推理、高频力矩控制与通信。",
      notes: "今天汇报 ISCA '25 论文《DaDu-Corki: Algorithm-Architecture Co-Design for Embodied AI-powered Robotic Manipulation》（中科院计算所、深圳市人工智能与机器人研究院、美团、天津大学合作，arXiv:2407.04292）。文章针对低层视觉-语言-动作（VLA）具身控制系统的硬实时性瓶颈，从算法、硬件加速器与系统流水线三个层面进行协同设计，将传统逐帧离散执行改为连续轨迹预测与并行流水执行。"
    },
    {
      id: "motivation",
      file: "slides/02-motivation.html",
      section: "1–2. Background",
      title: "逐帧串行执行流水线的实时性瓶颈",
      claim: "RoboFlamingo 单帧端到端延迟达 249.4 ms（LLM 占 72.7% 延迟与 95.8% 能耗）；即使 LLM 耗时归零，CPU 控制与通信仍仅达 22.1 Hz。",
      notes: "以 RoboFlamingo（3B VLM + LSTM 策略头，NVIDIA V100 推理 + Franka Emika Panda 7-DoF 机械臂板载 i7-6770HQ 控制 + Wi-Fi 通信）为例。传统具身系统沿用视频处理的逐帧串行模式：每执行一帧 7 维增量动作，都要依次完成 LLM 推理、力矩控制与图像回传。实测单帧最大延迟 249.4 ms，其中 LLM 占 72.7% 时间与 95.8% 能耗，通信占 17.4%，控制占 9.9%（若提升至平滑轨迹所需频率，控制占比升至 13.9%）。更关键的是，即便把 LLM 延迟降为 0，仅靠板载 CPU 和通信也只能跑出 22.1 Hz（其中控制占 39.7%），更换 i7-13700 桌面 CPU 仍无法稳定达到机器人实时平滑控制所需的 30–100 Hz，这直接引出了算法降频 + 专用硬件加速 + 通信隐藏的协同动机。"
    },
    {
      id: "overview",
      file: "slides/03-overview.html",
      section: "1 & 4.4 Co-Design",
      title: "算法—硬件—系统三层解耦的执行流水线",
      claim: "遵循机器人系统“前端低频规划、后端高频控制”原则，以连续轨迹为中间表示，并行隐藏通信并加速力矩计算。",
      notes: "机器人软件栈的基本原则是：前端感知与规划无需硬实时，而后端控制必须高频实时，两者通过连续运动轨迹（Trajectory）衔接。DaDu-Corki 将这一原则引入具身大模型：1）算法层把单帧增量预测改为未来多步连续三次轨迹预测，大幅降低 LLM 调用频率；2）硬件层在 FPGA 上设计面向任务空间计算力矩控制（TS-CTC）的数据流加速器，实时把轨迹转为关节力矩；3）系统层在机械臂执行当前轨迹期间并发采集并回传图像，将 Wi-Fi 通信延迟隐藏在运动执行时间之下。"
    },
    {
      id: "trajectory-algo",
      file: "slides/04-trajectory-algo.html",
      section: "3.1–3.2 Algorithm",
      title: "连续三次轨迹预测与掩码策略头训练",
      claim: "用三次多项式拟合未来 6 维位姿轨迹，直接对轨迹采样点施加 MSE 监督，并用可学习 Mask Embedding 模拟低频视觉输入。",
      notes: "RoboFlamingo 原始策略头维持长度 12 的视觉-语言 token 队列，经 LSTM 与 MLP 预测下一帧 7 维离散动作（6 维位姿增量 + 1 维夹爪二值状态）。Corki 将前 6 维输出改为三次多项式系数 a,b,c,d，得到连续函数 r(t)=at³+bt²+ct+d。选三次多项式有两个原因：一阶导（速度）与二阶导（加速度）连续，贴合真实机械臂动力学；同时自由度适中、抗噪且不易过拟合。监督时不直接拟合 a,b,c,d（数据集无系数真值，先拟合再监督会累积误差且系数幅值波动大），而是把预测多项式在各时间步求值后与真值轨迹直接算 MSE。为对齐推理时跳帧不调用 LLM 的状态，训练时用类似 BERT 的可学习 Mask Embedding 替换中间时间步的视觉-语言 token。"
    },
    {
      id: "adaptive-closeloop",
      file: "slides/05-adaptive-closeloop.html",
      section: "3.3–3.4 Optimization",
      title: "基于路点曲率的自适应截断与闭环视觉特征",
      claim: "以几何曲率（∠>90° 或偏离距离 >d）与夹爪状态变化为判据动态截断轨迹（<500 FLOPs），并引入轻量 ViT 闭环视觉特征抑制误差累积。",
      notes: "定长轨迹难以兼顾静态平滑段与环境突变段。Corki 首先允许以预测长度（如 9 步）为上界提前截断，但训练与推理截断步长不一致会损失精度。因此提出运行时自适应路点提取算法（Algo. 1）：按 33 ms 步长在轨迹上取路点 B..F，只要当前或下一路点发生夹爪开合变化，或中间点 p 与弦 AP 构成钝角（∠>90°）或垂直距离超过阈值 d，即判定为高曲率/关键动作点并在此提前终止轨迹、触发新一轮重规划；整个判据不到 500 FLOPs。此外，为避免多步开环执行累积误差，在轨迹执行途中随机抽帧回传，仅经过轻量化 ViT 编码（不走完整 VLM）后与 LLM token 拼接输入策略头，形成低开销闭环反馈。"
    },
    {
      id: "tsctc-analysis",
      file: "slides/06-tsctc-analysis.html",
      section: "4.1 Control Kernel",
      title: "任务空间计算力矩控制（TS-CTC）与算子复用依赖",
      claim: "TS-CTC 包含 5 个核心计算块，底层共享连杆位姿、速度、加速度与受力 4 类基础算子，软件模块化调用导致严重冗余计算。",
      notes: "LLM 输出的是任务空间（末端执行器）参考轨迹 x_d 及其一阶导速度、二阶导加速度。后端采用经典的 TS-CTC（公式 4）将其与传感器采集的关节角 θ、角速度 θ̇ 转化为各关节电机力矩 τ，平滑控制通常需要 ≥100 Hz。分析 TS-CTC 的 5 个高耗时块——正运动学 FK、雅可比 J、雅可比转置 Jᵀ、任务空间质量矩阵 M_x、任务空间偏置力 h_x——可以发现两条核心硬件设计线索：第一，跨块中间结果高度可复用（J 复用 FK 的连杆位姿，M_x 和 h_x 复用 J 与 Jᵀ）；第二，底层均由连杆级 Pose→Velocity→Acceleration→Force 四个固定依赖算子构成，而传统软件库按函数独立封装，重复计算了大量相同中间量。"
    },
    {
      id: "hw-arch",
      file: "slides/07-hw-arch.html",
      section: "4.2 Hardware Arch",
      title: "数据流加速器、定制电路与片上缓存架构",
      claim: "融合跨模块数据复用（-54.0% 延迟）与跨连杆流水线（累计 -86.0% 延迟），仅用 6.6% BRAM 实现控制全程零片外 DRAM 访存。",
      notes: "基于上述特征，Corki 在 Xilinx Zynq-7000 ZC706 FPGA 上设计了异构控制加速器：上半蓝色区为数据流加速器，依次串联 Pose、Velocity、Acceleration、Force、Torque 五个单元，利用“依赖仅存于同一连杆内部”的物理规律实现跨连杆流水（算连杆 1 的 Force 时并行算连杆 2 的 Acceleration 和连杆 3 的 Velocity）；下半黄色区为定制电路，集中计算 M_x、h_x 与最终力矩 τ，并为 6×7 雅可比转置单独保存副本避免不规则访存冲突。缓存方面，前四级速率匹配用 3 个 FIFO 衔接，Force 与 Torque 间速率不匹配用 Line Buffer 吸收，其余放小容量 Scratchpad，全程零 DRAM 通信。实测数据复用降延迟 54.0%，叠加流水线再降 69.6%（累计降 86.0%），整体资源仅占 6.6% BRAM、13.6% DSP、7.8% FF、16.9% LUT。"
    },
    {
      id: "approx-computing",
      file: "slides/08-approx-computing.html",
      section: "4.3 Approximation",
      title: "基于关节形态敏感度的自适应近似计算",
      claim: "末端关节（J1/J5–J7）对质量矩阵影响极微而中段关节（J2–J4）敏感；ACE 单元（<100 FLOPs）按 40% 阈值跳过 >51% 矩阵更新且误差几乎不变。",
      notes: "高频控制有一个独特物理特征：频率很高，但相邻周期关节角变化极小。作者在 7-DoF Franka Panda 上定量扰动各关节 6°、17°、29° 发现：第 1、7 关节（基座与末端）几乎不改变机械臂整体形态，质量矩阵元素变化接近 0；第 5、6 关节转动 29° 绝对变化也不超 0.1；而中段第 2 关节仅转 6° 绝对变化就达 0.17（相对 15.4%），转 29° 相对变化高达 45.2%。据此设计 ACE（Approximate Computing Enable）硬件模块：给高敏感中段关节赋高权重、末端关节赋低权重，以 <100 FLOPs 评估各矩阵更新概率；低于阈值则直接复用上一周期缓存的 J 和 M_x。敏感度实验表明，40% 阈值下可跳过 >51% 矩阵更新，轨迹误差保持在 ~0.53 cm 几乎无损。"
    },
    {
      id: "accuracy-eval",
      file: "slides/09-accuracy-eval.html",
      section: "6.1–6.2 Accuracy",
      title: "CALVIN 长时程任务准确率与轨迹误差评测",
      claim: "Corki-5 在 Seen 场景平均任务长度提升 17.3%（2.916→3.421），Corki-ADAP 在 Unseen 场景居首（2.827），轨迹 RMSE 平均下降 25.0%。",
      notes: "在 CALVIN 基准（34 类任务、22,994 条训练演示、1,000 条 5 步连续测试序列）上评测 Seen 与 Unseen 两类场景。几乎所有 Corki 变体均超过重训的 RoboFlamingo 基线：Seen 场景中 Corki-5 综合最高（5 步连成率 45.8% vs 31.2%，平均任务长度 3.421 vs 2.916，提升 17.3%），Corki-ADAP 单任务成功率最高达 93.5%；Unseen 场景中 Corki-ADAP 平均长度最高（2.827 vs 2.480，提升约 13.9%–14.0%）。步长 T 呈先升后降规律：T 过小退化为离散微操，T 过大（如 T=9）导致闭环视觉反馈过疏。轨迹定量对比显示 Corki 将平均 RMSE 降低 25.0%（1.509→0.995~1.167），且文章指出轨迹误差与任务成功率并非严格单调，因后者还高度依赖夹爪时机。"
    },
    {
      id: "perf-eval",
      file: "slides/10-perf-eval.html",
      section: "6.3 Performance",
      title: "端到端加速比、能耗收益与跨平台泛化",
      claim: "Corki-ADAP 降频 5.1×、加速 5.9×；Corki-9 最高 9.1× 加速与 9.2× 节能；FPGA 控制加速 29.0×，但分段执行引入更明显的长尾延迟波动。",
      notes: "端到端系统评测整合了 V100 推理、ZC706 FPGA 实测控制与 Panda 机械臂 Wi-Fi 实测通信。随步长 T 从 1 增至 9，端到端加速比从 1.2× 增至 9.1×（Corki-9 降频 8×、节能 9.2×）；Corki-ADAP 以 5.1× 推理降频实现 5.9× 综合加速，在精度与效率间取得最佳平衡。对比纯软件版 Corki-SW（26.9 Hz vs 18.7 Hz，延迟高 43.6%）可见，FPGA 控制加速器（最高 29.0× 控制加速）是突破 20+ Hz 天花板的关键。跨平台测试表明，无论在 H100（6.4×）、Jetson Orin（5.3×）还是 Xeon CPU（5.4×）上，以及 FP32/FP16/INT8 精度下，Corki-ADAP 均稳定提供 5.3×–6.4× 加速。最后，逐帧长尾分析诚实揭示了代价：由于推理帧与纯执行帧交替出现，基线的相对延迟波动比 Corki 低 56.0%，存在更显著的峰值长尾。"
    },
    {
      id: "discussion",
      file: "slides/11-discussion.html",
      section: "8. Discussion",
      title: "方法局限性、安全性权衡与系统边界分析",
      claim: "当前设计局限于 ≤9-DoF 低速单臂操作，存在长尾抖动与开环安全权衡，且计算仅占机器人本体总功耗的 40.6%。",
      notes: "作者在 Sec. 8 与 Sec. 6.3 中坦诚讨论了四项系统边界，值得做系统架构复盘：第一，自由度扩展性——当前面向 ≤9-DoF 桌面协作单臂，若迁移到人形机器人，需要同时预测双足与双臂耦合轨迹并满足平衡约束，直接套用并不可行。第二，动态突变与长尾延迟——机械臂速度较慢时多步轨迹有效，但面对高速突变任务需更激进重规划；且推理帧仍存在百毫秒级尖峰（相对延迟波动大于基线 56%），需在后续工作中引入异步预取或流水线重叠 LLM 推理。第三，开环安全权衡——预测更长未来轨迹会拉大开环窗口风险，虽通过 ViT 闭环特征和高频平滑控制（低抖动、低轨迹误差）缓解，但仍缺物理力觉/碰撞硬约束。第四，整机功耗边界——报告的 9.2× 节能仅针对计算子系统，机器人本体中计算功耗占 40.6%（不含云端服务器与电机机械功），计入电机后整机节能幅度会明显收敛。"
    },
    {
      id: "conclusion",
      file: "slides/12-conclusion.html",
      section: "9. Conclusion",
      title: "总结与具身智能系统设计启示",
      claim: "以机器人为中心的“轨迹解耦 + 物理感知近似 + 全栈协同”为实时具身计算提供了可迁移的架构范式。",
      notes: "总结全文贡献与系统层面的三点启示：DaDu-Corki 证明具身智能不能直接照搬视觉/NLP 的逐帧同步推理范式，而应回到机器人学“低频规划 + 高频控制”的分层本质——通过三次轨迹预测与自适应路点将 LLM 推理频次降低 5.1×，通过数据流 + 近似计算 FPGA 加速器将 TS-CTC 控制提速 29.0×，并通过并行流水隐藏通信延迟，最终取得 5.9× 端到端加速与最高 13.9%–17.3% 成功率收益。对后续具身系统研究的启发包括：1）用连续时空中间表示打破模型与执行器的频率强耦合；2）利用机构动力学与形态学先验做应用定制近似计算；3）面向高自由度与云边协同场景，进一步消除周期性 LLM 推理尖峰带来的长尾延迟。"
    }
  ]
};
