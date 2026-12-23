/* Canonical slide manifest for COMPASS (15 English Conference Slides + Step-by-Step Chinese Speaker Notes) */
window.DECK_MANIFEST = {
  title: "COMPASS — Bridging Agentic Reasoning and Dexterous Policies via Compiled Task Fields",
  slides: [
    {
      id: "01-cover",
      file: "slides/01-cover.html",
      section: "Title",
      title: "COMPASS: Compiled Task Fields",
      claim: "Bridging high-level agentic reasoning and frozen dexterous visuomotor policies via offline-compiled stateful task fields, with zero VLM queries in the control loop.",
      stepNotes: [
        {
          cue: "开场破题 · COMPASS 概览 (Fig. 1)",
          text: "大家好，我是来自上海交通大学 Apex 实验室与小米机器人的韩潇申。今天和大家分享我们近期的工作 COMPASS（COMpiled Potentials for Action Selection and Steering）。\n这项工作的核心目标非常直接：如何把前沿 VLM 智能体的高层语义、空间推理与工作记忆，无缝注入到冻结的 30 Hz 双臂灵巧视觉运动策略中——既不微调策略权重，也不在实时控制环路里做哪怕一次在线大模型查询。在总计 585 次双臂真机试验中，COMPASS 将四项日常操作任务的平均成功率从 6.7% 提升到了 76.7%。"
        }
      ],
      notes: "开场介绍 COMPASS（上海交大 Apex 实验室与小米机器人合作工作）：通过执行前一次性编译的带状态任务场（Compiled Task Fields），连接 VLM 智能体推理与冻结的高频视觉运动策略。在控制闭环中实现 0 次在线 VLM 调用，在 4 项双臂真机任务（全篇共 585 次真机试验）上将平均成功率从 6.7% 提升至 76.7%。"
    },
    {
      id: "02-problem",
      file: "slides/02-problem.html",
      section: "1. Introduction",
      title: "Everyday Tasks Demand Slow Reasoning and Fast Dexterity",
      claim: "Everyday manipulation like order packing and electronics repair requires deliberate reasoning, episodic memory, and 30 Hz contact skill—capabilities currently split across frozen policies (6.7% SR) and slow VLMs (0% SR).",
      stepNotes: [
        {
          cue: "1/3 · 从日常任务看割裂：策略会“动手”，但缺推理与记忆",
          text: "看左上角这两个大家每天都再熟悉不过的场景——按清单打包礼盒，以及精细拆装焊接电路板。看起来很自然，但仔细拆开，它们都同时要求两件事：一是在杂乱干扰物里看清目标、记住进度与配额（慢思考），二是双手毫米级对准、严丝合缝卡进槽位与合盖（快操作）。\n我们把最先进的双臂 VLA 策略（π0.5 / XR1）在 5 到 13 小时高质量遥操作数据上后训练后，它确实掌握了绿色这一半的 30 Hz 局部接触技巧（平均子目标进度 33.4%），但一旦遇到开放指令顺序、相似干扰物或深袋遮挡计数，没有推理和工作记忆就会直接跑偏，完整任务成功率只有 6.7%。"
        },
        {
          cue: "2/3 · 另一极：前沿 VLM 会“动脑”，却进不了 30 Hz 接触环",
          text: "反过来切到前沿大视觉语言模型（VLM Agent）：它恰好擅长蓝色这一半——轻松理解开放指令、在密集布局里找准目标点位、显式维护完成清单与配额。\n但它的短板也同样致命：单次查询动辄约 25 秒，3D 空间精度粗糙，完全无法驱动 30 Hz 的毫米级双手对准、插装与合盖操作，直接控真机在 60 次试验里成功率为 0。"
        },
        {
          cue: "3/3 · 核心问题：如何把“慢推理”与“快灵巧”无缝合二为一？",
          text: "这就引出了贯穿全文的核心问题：人类做日常任务时，前额叶的规划记忆与小脑的高频运动协调天然协同；在机器人上，我们能否设计一个干净的中间接口，把 VLM 的高层推理与工作记忆注入 30 Hz 闭环控制，同时完全保留冻结策略在接触瞬间的灵巧度？"
        }
      ],
      notes: "以打包礼盒与电子电路维修两项直观日常任务破题：日常操作同时依赖慢思考（语义对齐、空间规划、工作记忆）与快操作（30 Hz 双手精细接触）。(1) 冻结策略（π0.5 / XR1，4.6–13.3 h 遥操作）掌握接触技巧（33.4% 进度），却因缺乏接地与遮挡记忆仅获 6.7% 完整成功率；(2) 前沿 VLM 擅长推理记账，但 ~25 s/次延迟与粗糙 3D 精度导致真机 0/60；(3) 引出核心问题：如何桥接慢推理与快控制。"
    },
    {
      id: "03-bridges",
      file: "slides/03-bridges.html",
      section: "2. Related Work",
      title: "Existing Paradigms for Bridging Reasoning and Control",
      claim: "Hardware comparison shows planner-only, online-VLM, language-subgoal, and one-shot waypoint bridges fail due to missing contact precision, query latency, or unchecked trajectory drift.",
      stepNotes: [
        {
          cue: "1/3 · 四类直观桥接路线在真机上的真实表现",
          text: "在介绍我们的方法之前，先看学术界最自然的四种连接方式在真机上会发生什么——这里所有基线都共享完全相同的双臂硬件、SAM 3 + Depth Anything 3 感知以及 GPT-6-Astra 模型：\n第一类 VoxPoser：不要学习策略，直接让 VLM 写 3D 价值图加 A* 运动规划，结果 60 场全败（0/60）；\n第二类 Online Agent：每个动作块都让 VLM 在线审阅修正，真机不会像仿真器那样暂停物理时间等你推理，结果 60 场全部卡到超时（0/60）；\n第三类 Language Subgoals：每完成一步动态更新剩余目标的文本 prompt，结果 0/30；\n第四类 Waypoint Handoff（类似 SkipVLA）：规划器送到目标上方 2.5 厘米处交权给策略，成功率升到 28.3%（17/60），但在多干扰物任务上依然大量失手。"
        },
        {
          cue: "2/3 · COMPASS 的定位：离线编译一次，运行时零 VLM 逐块护航",
          text: "对比高亮这一行 COMPASS：我们在执行前把高层决策编译成带状态的动作空间任务场。运行时既有学习策略负责接触，又保持 0 秒在线 VLM 延迟，还能对每一个动作块持续施加空间与记忆约束，把真机成功率从 6.7% / 28.3% 一举推高到 76.7%（46/60）。"
        },
        {
          cue: "3/3 · 为什么其他接口不够？提炼三条硬性设计准则",
          text: "底部的三点总结了原因：没有学习策略就做不好精细接触；把大模型放进控制环会被 ~25 秒/次的延迟拖垮；而纯语言或一次性路点在交权后完全管不住策略向邻近干扰物或已达标类别漂移。因此，真正的接口必须满足：**执行前编译一次、动作空间连续闭环校验、接触邻域彻底放权**。"
        }
      ],
      notes: "横向对比四类现有桥接范式：(1) VoxPoser (0/60)：4mm 体素 A* 规划缺乏接触精度，耳机与拼图进度为 0%；(2) Online Agent (0/60)：真机无法暂停等待，每次查询约 25s 导致耗尽 20 分钟限时；(3) COMPASS-language (0/30)：动态更新训练模板语言子目标无法阻止底层轨迹漂移；(4) COMPASS-waypoint (17/60, 28.3%)：单次 2.5cm 预抓取交接后策略失去约束。COMPASS 通过离线编译带状态任务场实现 46/60 (76.7%)。"
    },
    {
      id: "04-overview",
      file: "slides/04-overview.html",
      section: "3.1 Overview",
      title: "Decoupling Offline Reasoning from Closed-Loop Control",
      claim: "COMPASS observes that most semantic task decisions depend only on the instruction and initial scene, allowing one-shot compilation into a stateful task field F.",
      stepNotes: [
        {
          cue: "1/4 · 核心洞察与整体架构 (Fig. 2)",
          text: "COMPASS 建立在一个很干净的观察之上：日常操作中绝大多数高层语义决策——比如“指令指代桌上哪几个实例、先后按什么顺序、每个类别装几个、哪些是干扰物”——其实只取决于语言指令 L 和初始场景图像 o0，完全可以在机器人动起来之前一次性想清楚。"
        },
        {
          cue: "2/4 · 底层策略的动作空间定义 (Sec. 3.1)",
          text: "先明确底层接口：双臂每只手臂的控制动作是 a = (p, R, g)，即指尖中点三维位置 p、旋转姿态 R ∈ SO(3) 和夹爪开合度 g。在 30 Hz 控制频率下，冻结策略接收三视角 RGB 图像、当前关节末端状态 s_t 以及符合训练分布的短提示词 ℓ_k，每次预测 H=30 帧（1 秒）的相对动作块 A_t。"
        },
        {
          cue: "3/4 · (a) 执行前：一次性编译任务场 F",
          text: "看图左半边 (a)：执行前，双臂回到 Home 位，VLM Agent 观测初始头部相机图像 o0，调用分割、单目深度与手眼标定工具，将整场任务的阶段划分、目标位姿、避障区域和完成判据一次性编译成任务场 F = (V, {W_k, ℓ_k, E_k}, z_0, δ)。"
        },
        {
          cue: "4/4 · (b) 运行时：零 VLM 的三路仲裁闭环",
          text: "再看图右半边 (b)：一旦开始执行，VLM 完全退出环路！任务场维护离散状态 z=(k, m)。每个周期策略提出动作块 A_t：若已在目标工作空间 W_k 内，直接放行由策略完成精细接触；若在 W_k 外且满足势场下降与避障条件，保留原动作块；若偏离目标或靠近干扰物，则用势场有界梯度下降替换该动作块。注意双臂各自拥有独立势函数而不相加，把双臂协同留给策略自己处理。"
        }
      ],
      notes: "详解 Fig. 2 与 Sec. 3.1：每只机械臂动作空间为 A = R^3 × SO(3) × R，30 Hz 下预测 H=30 帧动作块。(a) 执行前：VLM 从指令 L 和初始图像 o0 编译出任务场 F；(b) 运行时：无 VLM 参与，通过离散状态 z=(k,m)、势能 V_z 与工作空间 W_k 对策略动作块执行“放权接触 / 保留通过 / 梯度修正”三路仲裁，并由物理测量证据更新状态。"
    },
    {
      id: "05-field",
      file: "slides/05-field.html",
      section: "3.2 Task Field",
      title: "Stateful Action-Space Potential and Memory Ledger",
      claim: "Equation (2) combines quadratic goal attraction, pose/gripper alignment, and C^2 finite-support repulsive bumps, parameterized dynamically by memory ledger z=(k,m).",
      stepNotes: [
        {
          cue: "1/4 · 目标吸引、姿态对齐与夹爪日程 (Eq. 2 前三项)",
          text: "我们打开任务场的数学形式 Eq. (2)。它是一个定义在单臂动作空间上的非负标量势函数 V_z(p, R, g)，由闭式可加项组成，在 CPU 上计算函数值和梯度只需微秒级。\n第一组项负责引导接近：包括将指尖拉向阶段目标 p_k* 的二次型吸引项（容差 Σ_k 典型为 4–8 cm）、测地角或接近轴夹角惩罚 ψ(R, R_k*)（容差 10°–45°），以及随位置平滑切换开合的夹爪目标 g_k*(p)。"
        },
        {
          cue: "2/4 · 紧支集 C² 非目标排斥势垒 Φ_z (Eq. 5)",
          text: "第二组项负责安全与抗干扰：除了对桌面、盒壁的净空惩罚外，我们在每个非目标实例 i ∈ N_z（例如同色干扰耳机或别的拼图块）上放置一个二阶连续可微的五次多项式排斥包 φ_i(p)。\n这里有个非常关键的几何设计：排斥包的支集半径 κ_i 严格在到达当前阶段目标 p_k* 之前衰减为零，因此它只会在干扰物周围（外扩 1.2–2.5 cm）推开机械臂，绝不会偏移目标点本身的全局极小值！"
        },
        {
          cue: "3/4 · 策略工作空间 W_k：为感知误差与接触留出自由度",
          text: "看图中绿色虚线框出的策略工作空间 W_k（目标周围 6–8 cm）：因为单目深度与分割天然存在厘米级误差，如果用势场硬推到底反而会卡死接触。所以一旦测量状态 s_t 进入 W_k，势场引导立刻停止，把全部 6 个自由度交还给视觉运动策略去依靠腕部相机做闭环对准和插装。"
        },
        {
          cue: "4/4 · 记忆账本 z=(k,m)：用状态改变势场，而不是改策略",
          text: "最后看第四项：任务记忆存在哪里？全部存在离散状态 z=(k,m) 的账本 m 里！账本记录每个类别的目标配额、已完成计数和重试预算。比如装果蔬任务中，每当检测到第 2 根玉米松爪入袋、达到配额，桌面上剩余的玉米实例就会自动加入非目标集合 N_z，在图左侧瞬间升起新的排斥势垒——记忆直接改变了势场地形，因此无记忆的冻结策略再也不会多抓！"
        }
      ],
      notes: "深入讲解 Sec. 3.2 (Eq. 2) 与附录 Sec. 6 (Eq. 5, Table 3)：(1) 目标吸引（Σ_k: 4–8 cm）、姿态测地角 ψ（10°–45°）与夹爪开合项；(2) C^2 紧支集五次多项式非目标排斥包 φ_i(p)，支集截断半径 κ_i = min(2.5, (1+u_i(p_k*))/2) 保证不移动目标极小值；(3) 6–8 cm 策略工作空间 W_k 覆盖感知误差并放权接触；(4) 账本 m 记录配额与计数，类别满额后动态将其余同类实例并入 N_z。"
    },
    {
      id: "06-compilation",
      file: "slides/06-compilation.html",
      section: "3.3 & Sec. 7 Compilation",
      title: "Board-Free Calibration, 3D Grounding, and Self-Verification",
      claim: "From RGB cameras alone, COMPASS calibrates extrinsics without checkerboards (~2.5 px RMSE), lifts SAM 3 + Depth Anything 3 masks to 3D, activates sparse terms, and self-verifies via 2D projection overlays.",
      stepNotes: [
        {
          cue: "1/4 · 免标定板手眼标定：每台机器人只需做一次 (Sec. 7.1, Eq. 6)",
          text: "要把头部相机看到的像素编译成机械臂基座系下的 3D 势场，第一步是手眼标定。为了降低真机部署门槛，我们在附录 Sec. 7.1 提出了一套完全不需要棋盘格标定板的标定方法：\n只需让每只手臂走 15–16 个姿态，在图像上点选可见的 4 个夹爪特征点（两个指尖加两颗螺丝，未知偏移量 b_l 一并作为优化变量，共 6+3L=18 个自由度），通过 PnP 初始化加 Huber 鲁棒重投影优化，留一交叉验证重投影误差在 RealSense D405 和鱼眼相机上都只有 2.4 到 2.7 个像素！"
        },
        {
          cue: "2/4 · 指令对齐与纯 RGB 单目 3D 感知 (Sec. 7.2)",
          text: "到具体每一个测试布局时，请注意我们全程只用纯 RGB 流，没有用任何硬件深度图。Agent 首先把用户的自由语言指令解析成阶段序列，并映射成策略训练词表里的提示词 ℓ_k；接着在头部图像上打正负点提示调用 SAM 3 分割，结合锚定在桌面参考平面的 Depth Anything 3 单目深度，反投影得到所有物体与容器的 3D 包围盒（异形拼图与长条果蔬则按 2D 轮廓拉伸）。整个远程 3D 感知只需 0.4–1.1 秒。"
        },
        {
          cue: "3/4 · 四层可复用技能文档与“稀疏激活”原则 (Sec. 3.3 & 7.3)",
          text: "第三个关键细节是四层模块化技能层级（Skill Hierarchy）：接口分工规则、本体标定变换、任务族模板（如顺序打包）在前三层跨任务共享，具体任务只需写第四层语义逻辑。\n而且 Agent 遵循严格的**选择性激活（Selective Term Activation）**：只有策略自己搞不定的语义约束才加进势场，并明确指定在哪一阶段激活、哪个转换卸载——绝不画蛇添足干扰策略原本擅长的接触动作。"
        },
        {
          cue: "4/4 · 投影叠加视觉自校验：动机械臂之前先查错 (Sec. 7.3)",
          text: "编译的最后一步是视觉自校验（Visual Self-Verification）：校验渲染器会把编译好的 3D 包围盒、阶段目标位姿、工作空间 W_k 和非目标排斥包全部重投影回头部图像生成叠加图。Agent 自己检查这张图，一旦发现分割漂移、实例绑错或接近轴碰撞，就在机械臂启动前重新打点或微调参数。"
        }
      ],
      notes: "详解离线编译工程闭环 (Sec. 3.3 & Sec. 7)：(1) 免标定板手眼标定 Eq. (6)：联合估计 SE(3) 外参与 L=4 个夹爪关键点偏移（18 DoF），D405 重投影 RMSE 2.47/2.42 px，鱼眼 2.68/2.69 px；(2) 纯 RGB 感知：SAM 3 正负点分割 + 桌面锚定 Depth Anything 3 单目深度恢复米制 3D 范围（耗时仅 0.4–1.1 s）；(3) 四层技能架构与稀疏势场项激活；(4) 3D 势场几何重投影回头部视图进行视觉自校验。"
    },
    {
      id: "07-runtime",
      file: "slides/07-runtime.html",
      section: "3.4 & Sec. 8 Execution",
      title: "Chunk Selection, Gradient Correction, and Interactive Field",
      claim: "Interactive 2D puzzle task field demonstrating closed-loop chunk admissibility (Eq. 3), bounded gradient correction with obstacle detours (Eq. 4), and workspace handoff inside W_k.",
      stepNotes: [
        {
          cue: "1/4 · 交互式任务场演示：W_k 外的动作块准入判据 (Eq. 3)",
          text: "这一页我们把项目主页上的交互式 2D 拼图任务场直接搬进了幻灯片里（大家可以随时拖动手爪画轨迹，或者点右上角 Simulate policy）。热力图蓝色低谷是当前阶段目标（老虎嘴部拼图块），周围其他拼图块外圈的暖色凸起是非目标排斥包 Φ_z。\n当手爪在虚线工作空间 W_k 之外时，我们对策略提出的动作块做两条极简检查 Eq. (3)：第一，只看起点与终点的净势能变化 ΔV ≤ τ（中间怎么走留给策略自由发挥）；第二，插值路径上不能闯入任何非目标排斥包。满足这两条就直接绿线放行！"
        },
        {
          cue: "2/4 · 偏离或撞向干扰物：拒绝并执行有界梯度修正 (Eq. 4)",
          text: "看画布现在自动演示的第二步：假如策略被旁边的熊猫/狮子干扰块吸引，画出了一条冲向非目标区域的轨迹，Φ_z 立刻超标，动作块被红色虚线拒绝！\n紧接着，任务场在 R^3 × SO(3) × R 上对 V_z 做带回溯线搜索的有界梯度下降 Eq. (4)（平移预算 5–20 cm、旋转 10°–20°）；如果直线路径被干扰块挡住出现局部极小值，闭式势场会自动在阻挡包支集 κ_i 外侧插入临时绕行路点（Detour），稳稳把机械臂引向 W_k 边界。"
        },
        {
          cue: "3/4 · 进入 W_k 边界：修正停手，策略接管精细接触",
          text: "注意一个极其重要的边界行为：势场梯度修正**永远停在工作空间 W_k 的边缘，绝不替策略去抓或去拼**！\n一旦进入蓝色虚线圆 W_k 内部，Eq. (3) 检查关闭，冻结策略接管全部 6-DoF 完成抓柄与拼装；只有当动作块试图大幅冲出 W_k 时才触发重新查询（小幅越界做有界位置拉回）。大家可以点左上角切到 Field off (Base)，就能直观看到没有势场时策略立刻抓错干扰块导致任务失败。"
        },
        {
          cue: "4/4 · 测量证据谓词 E_k 与自动恢复阶段 (Sec. 6 & Sec. 8)",
          text: "最后，阶段怎么往前推进？同样不需要查 VLM！每个块执行完后，轻量级谓词 E_k 根据本体夹爪闭合接触+抬升高度、到位松爪以及腕部/头部裁剪图像的局部外观检查返回 true / false / unknown。只有证据确凿为 true 才更新账本进入下一阶段；若检测到抓空或抓错，状态机 δ 会自动切入带重试预算的恢复阶段（松爪、退回预抓取高度重新进入 W_k）。"
        }
      ],
      notes: "结合左侧实时可交互 2D 拼图势场讲解 Algorithm 1 (Sec. 3.4 & Sec. 8)：(1) W_k 外准入判据 Eq. (3)：仅检查首尾势能差 ΔV ≤ τ (τ≤0.02) 以保留策略自然路径形状，同时要求全路径不侵入排斥势垒 Φ_z；(2) 被拒块由 R^3×SO(3)×R 回溯线搜索有界梯度下降 Eq. (4) 替换，遇阻挡包自动生成 κ_i 外侧绕行点；(3) 进入 W_k 后完全交由策略执行抓取与插装；(4) 30 Hz 本体+局部视觉证据谓词 E_k 驱动状态转移与抓空自动恢复。"
    },
    {
      id: "08-benchmark",
      file: "slides/08-benchmark.html",
      section: "4.1 Experimental Setup",
      title: "Four Bimanual Capability Tasks on Physical Robots",
      claim: "Evaluated across four real-world bimanual ARX X5 tasks (15 layouts each, RGB-only) targeting instruction following, similar distractors, long-horizon occluded memory, and spatial planning.",
      stepNotes: [
        {
          cue: "1/4 · 任务 1：Pack box（自由指令跟随与严格顺序）",
          text: "进入真机实验部分。我们在双臂 6-DoF ARX X5 平台上构建了四项真实任务（三路纯 RGB 相机，30 Hz 高层推理 + 200 Hz 底层关节跟踪），每项任务固定 15 个随机测试布局，专门拷问冻结策略缺失的一种核心能力。\n第一项是 Pack box（冻结 π0.5 策略）：给定自由口语指令，要求从包含 11 种未见物体的桌面中挑出 3–6 件按**严格指定顺序**装箱。左边 Base 策略抓放动作本身很熟练，但经常乱序或误抓旁边的干扰物；右边 COMPASS 准确绑定每个 3D 实例并按序引导完成（0/15 → 12/15）。"
        },
        {
          cue: "2/4 · 任务 2：Pack earphone（高相似干扰物与双臂精细配合）",
          text: "按一下看第二项 Pack earphone（冻结 XR1 策略）：桌上放着 2–3 套耳机（含同色重复套装及额外黑色干扰耳塞）。右臂要先拿起充电盒并撑开盒盖，左臂依次拈起配对的左右两只小耳塞精准插入槽内，再合盖放回。\n左边 Base 策略极易把耳塞塞进同色或邻近的错盒子里（一旦塞错即判不可恢复失败）；右边 COMPASS 用账本严格绑定每对耳塞与对应充电盒，并在整个过程中拦下了 62 个飘向同色干扰耳塞的动作块（3/15 → 11/15）。"
        },
        {
          cue: "3/4 · 任务 3：Count fruit（深袋完全遮挡下的长程计数记忆）",
          text: "第三项 Count fruit（冻结 π0.5 策略）：左臂撑开一个很深的不透明纸袋，右臂按指令配额（如“两根玉米、两个红椒、一根香蕉……”每场 5–10 个，共 120 个目标）装袋。\n难点在于果蔬一掉进深袋就从所有三个相机视野里彻底消失了！左边无记忆的 Base 策略只看当前画面，根本不知道装够没有，频繁多装或漏装（1/15）；右边 COMPASS 靠账本精确记数，某类一满额立刻把桌上同类变成排斥区（1/15 → 12/15）。"
        },
        {
          cue: "4/4 · 任务 4：Puzzle（混杂异套干扰块下的空间拼装规划）",
          text: "第四项 Puzzle（冻结 XR1 策略）：桌面上散落着 2–5 块目标拼图（共 49 块）以及 2–4 块来自其他图案的干扰拼图（共 48 块）。左臂按住锚点块，右臂需要判断哪些块属于当前图案、按什么邻接顺序拼、旋转到什么朝向咬合。\n左边 Base 策略在 15 个布局上全军覆没（0/15），上来就抓不匹配的异套拼图；右边 COMPASS 在排斥 48 个干扰块的同时引导策略依靠精细接触力感完成拼合，拿到 11/15 成功率。"
        }
      ],
      notes: "展示四项双臂真机任务的同步对比视频与评测协议 (Sec. 4.1 & Sec. 9)：2×6-DoF ARX X5 双臂 + 3 路 RGB（D405 或矫正鱼眼），无深度相机，每场限时 20 分钟，出现装错盒、乱序、超额或抓异套拼图即立即终止。(1) Pack box (π0.5): 0/15→12/15；(2) Pack earphone (XR1): 3/15→11/15；(3) Count fruit (π0.5): 1/15→12/15；(4) Puzzle (XR1): 0/15→11/15。"
    },
    {
      id: "09-main-results",
      file: "slides/09-main-results.html",
      section: "4.2 Main Results",
      title: "Task Success and Sub-Goal Progress Across Four Tasks",
      claim: "COMPASS achieves 11/15–12/15 success on every task (76.7% mean SR, 84.5% mean progress), outperforming Base, VoxPoser, Online Agent, and COMPASS-waypoint.",
      stepNotes: [
        {
          cue: "1/3 · 主实验成功率对比 (Fig. 4 Left: Success out of 15)",
          text: "汇总四项任务的定量主结果（Fig. 4）。先看整场任务成功率（满分 15 场）：\nCOMPASS 在四项任务上全部稳定达到 11/15 或 12/15（总平均 76.7%）；相比之下，除了在只需选对目标的 Pack box 上 COMPASS-waypoint 拿到 10/15 之外，在其他三项需要精细接触与持续抗干扰的任务上，没有任何基线方法能超过 4/15！"
        },
        {
          cue: "2/3 · 子目标完成进度对比 (Fig. 4 Right: Task Progress %)",
          text: "切到第二页签看子目标进度（Task Progress %）：这个指标把 Base 策略“有局部手感但没全局脑子”的特征刻画得非常清楚。\n比如在 Count fruit 上 Base 策略能拿到 61.5% 的进度（装进去不少水果），但在配额约束下最终只有 1/15 成功；在 Pack box 上，当目标物体从 3–4 个增加到 5–6 个时，Base 进度直接从 34.7% 暴跌到 4.1%。而 COMPASS 将四项任务的平均子目标进度推高到了 84.5%（Count fruit 高达 95.2%，即便失败的 3 场也平均完成了 76% 的进度）。"
        },
        {
          cue: "3/3 · 拼图任务轨迹定性对比 (Fig. 5)",
          text: "再切到第三页签看论文 Fig. 5 的草莓拼图真机轨迹定性对比：上面一行 Base 策略在第二步（红框）直接沿着红色路径抓起了绿色的葡萄干扰块，任务当场失败；下面一行 COMPASS 在所有干扰块上生成了红色斜线排斥包，蓝色修正轨迹绕开干扰块精准进入目标块工作空间，按顺序拼完整个草莓图案。"
        }
      ],
      notes: "解读 Fig. 4 与 Fig. 5 (Sec. 4.2)：(1) 成功率：COMPASS 在四项任务分别取得 12/15、11/15、12/15、11/15（均值 76.7% vs Base 6.7%、Waypoint 28.3%、VoxPoser 0%、Online 0%）；(2) 子目标进度：COMPASS 达 83.3%、82.8%、95.2%、77.0%（均值 84.5% vs Base 33.4%），Pack box 中 Base 在 3–4 物体时进度 34.7%，到 5–6 物体跌至 4.1%；(3) Fig. 5 直观展示排斥势垒阻止策略抓向葡萄干扰块并引导完成草莓拼图。"
    },
    {
      id: "10-efficiency",
      file: "slides/10-efficiency.html",
      section: "4.3 & 11.2 Efficiency",
      title: "Execution Efficiency vs. Closed-Loop VLM Latency",
      claim: "Closed-loop field evaluation adds negligible runtime overhead (17.7 s vs. 18.3 s per sub-goal on Count fruit), whereas in-loop VLM queries stall at 864–1733 s per sub-goal.",
      stepNotes: [
        {
          cue: "1/3 · 执行时间全景对比 (Table 1)",
          text: "大家可能会问：在 30 Hz 控制环里每步做路径插值、势场评估和回溯梯度下降，会不会拖慢机器人的动作速度？\nTable 1 给出了明确答案。先看红字标出的 Online Agent：每次在控制环里调 GPT-6-Astra 平均要等约 25 秒，导致在 Pack box 和 Count fruit 上每完成一个子目标高达 863.6 秒和 1733.3 秒，所有试验全部卡满 1200 秒（20 分钟）超时！"
        },
        {
          cue: "2/3 · CPU 闭环势场几乎零运行时开销",
          text: "再看最下面一行 COMPASS 在 Count fruit 上的单子目标耗时：**17.7 秒 vs Base 策略的 18.3 秒**！也就是说，闭环任务场在把成功率从 1/15 提升到 12/15 的同时，单次抓取装袋速度与原策略完全一致，CPU 势场计算开销可以忽略不计（整场总时间 119.6s 比 Base 的 74.8s 长，纯粹是因为 COMPASS 装完了全部配额，而 Base 中途犯错提前终止了）。在 Pack earphone 上单子目标时间略长，则是因为势场把走偏的轨迹拉回来并触发了抓空自动重试，而不是像基线那样直接失败退出。"
        },
        {
          cue: "3/3 · 附录 30 分钟延时诊断实验：瓶颈在延迟而非视觉推理 (Sec. 11.2)",
          text: "为了严格证明 Online Agent 失败是因为闭环查询延迟而不是模型看不懂图，我们在附录 Sec. 11.2 专门把 Pack box 的限时放宽到了 30 分钟：Online Agent 的子目标进度确实从 28.4% 涨到了 42.7%，并拿到了 1/15 的成功，但平均每个子目标耗时高达 947.7 秒（是 COMPASS 38.1 秒的近 25 倍）。这充分说明：把大模型请出实时控制环路是真机落地的必然选择。"
        }
      ],
      notes: "解读 Table 1 与附录 Sec. 11.2：(1) Count fruit 上 COMPASS 每子目标耗时 17.7±11.0 s，与 Base 策略 18.3±14.8 s 持平，证明闭式势场评估在运行时几乎零额外延迟；(2) Online Agent 因每步 ~25s 查询延迟，每子目标耗时 863.6–1733.3 s，60 场全超时；(3) Sec. 11.2 将 Pack box 放宽至 30 分钟后 Online Agent 进度升至 42.7% (1/15 SR, 947.7 s/sub-goal vs COMPASS 38.1 s)，证实瓶颈在于环内查询延迟而非 VLM 推理能力。"
    },
    {
      id: "11-control-sharing",
      file: "slides/11-control-sharing.html",
      section: "11.1 & 11.3 Analysis",
      title: "Minimal Runtime Intervention and Negligible Tool Latency",
      claim: "77.7%–87.0% of policy chunks execute unmodified (0 / 5,030 contact insertion chunks touched), while offline perception and field-synthesis tools take only 3–7 s per layout.",
      stepNotes: [
        {
          cue: "1/3 · 深入剖析两个系统级追问",
          text: "在深度报告里，我们再打开附录里两个非常关键的系统剖析图（Fig. 12 和 Fig. 13）：第一，运行时到底是势场在推着机器人走，还是策略自己在干活？第二，离线编译的几分钟时间到底花在了哪里？"
        },
        {
          cue: "2/3 · 控制权共享拆解：5,030 个插耳机接触块 0 干预 (Fig. 12)",
          text: "先看左边 Fig. 12 对上万个动作块的统计：在 Pack earphone 的 10,809 个动作块中，高达 **87.0%** 的动作块是原封不动按冻结策略提议执行的（19.1% 在 W_k 内、67.9% 在 W_k 外合规通过），势场梯度修正只占 **13.0%**（Count fruit 上同样有 77.7% 原样执行、仅 22.3% 修正）！\n更重要的是：这 1,407 个被修正的块主要发生在伸向目标耳塞或拉出 W_k 边界的自由空间接近段；而在真正双手配合操作充电盒与插耳塞入槽的 **5,030 个接触动作块中，被势场修改的数量是 0**！势场真正做到了“只管方向选择，绝不干预接触手感”。"
        },
        {
          cue: "3/3 · 离线编译耗时拆解：感知与建场工具仅需 3–7 秒 (Fig. 13)",
          text: "再看右边 Fig. 13 的离线编译时间拆解（默认 GPT-6-Astra）：四项任务平均编译耗时 172 秒（Count fruit）到 764 秒（Puzzle，需仔细比对拼图凹凸轮廓）。\n但看橙色扇区——真正花在机器人回零拍照（≤2.3s）、远程 SAM 3 + Depth Anything 3 推理（0.4–1.1s）以及势场合成与校验渲染（0.3–5.4s）上的**工具执行总时间只有 3 到 7 秒（占 0.4%–2.9%）**！其余 97.1%–99.6% 全是大模型自身的 token 推理时间。这意味着随着大模型推理加速，整套编译流程天然具备压到秒级的潜力。"
        }
      ],
      notes: "深度拆解附录 Sec. 11.1 (Fig. 12) 与 Sec. 11.3 (Fig. 13, Table 7)：(1) 控制权共享：Pack earphone 共 10,809 个 chunk 中仅 13.0% (1,407 个) 被修正，87.0% 原样执行，其中 5,030 个插耳塞与开合盒子的接触 chunk 修改数为 0；Count fruit 共 1,656 个 chunk 中 77.7% 原样执行；(2) 编译耗时：工具执行（回零采图 + SAM 3 / DA3 + 建场渲染）仅占 3–7 s (0.4%–2.9%)，97.1%–99.6% 为 VLM 推理耗时。"
    },
    {
      id: "12-agent-scaling",
      file: "slides/12-agent-scaling.html",
      section: "4.4 Agent Ablation",
      title: "Scaling with VLM Agent Spatial and Task Reasoning",
      claim: "Fixing the XR1 policy on Pack earphone across six VLM compilers shows strong scaling with spatial reasoning, 12x–80x lower cost than online querying, and viable zero-cost open-weight compilation.",
      stepNotes: [
        {
          cue: "1/3 · 固定底层策略，横评 6 种 VLM 编译模型 (Table 2)",
          text: "接下来回答论文的第三个核心问题（Q3 的上半部分）：任务场的质量有多依赖高层 Agent 的推理能力？我们在高干扰的 Pack earphone 任务上固定底层 XR1 策略、固定 Codex CLI 框架与技能文档，横评了 6 种不同的 VLM 模型（Table 2）。\n先看基线区：最上面一行 Online GPT-6-Astra 每场烧掉 1291 万输入 token、花费 17.87 美元，结果 0/15；下面轻量模型 GPT-6-Luna 虽然便宜，但 15 次里有 6 次没能编译出合法任务场，仅获 3/15。"
        },
        {
          cue: "2/3 · 旗舰推理模型的收益与极低编译成本",
          text: "高亮看表现最好的两款模型：GPT-6-Astra 达到 11/15（82.8% 进度），而 **GPT-6.1-Sol** 拿到了最高的 88.6% 子目标进度和 10/15 成功率——而且单次编译平均只需 **270 秒、0.225 美元**（约 90% 输入 token 命中前缀缓存），成本比在线 VLM 降低了近 **80 倍**！"
        },
        {
          cue: "3/3 · 两个关键发现：语法合法 ≠ 空间绑定准确；开源权重已可工作",
          text: "底部的三点值得特别关注：第一，Gemini-4-Argon 和 Opus 5.5 在全部 15 个布局上都 100% 编译出了语法合法的任务场，但成功率停在 5/15 和 7/15——因为在同色多套耳机下，细微的实例配对或放置位姿偏差会在接触阶段被放大；第二，本地自部署的开源权重模型 **Qwen3.8-27B** 在零 API 成本下已经能拿到 7/15 成功率（远超 Base 的 3/15），证明编译任务场并不绑定闭源商业 API。"
        }
      ],
      notes: "解读 Table 2 (Sec. 4.4)：在 Pack earphone + 冻结 XR1 上对比 6 种离线编译模型与在线模型：(1) GPT-6-Astra (11/15, 82.8%, $1.437, 339s) 与 GPT-6.1-Sol (10/15, 88.6%, $0.225, 270s) 表现最佳，约 90% 输入命中缓存，成本较在线模式 ($17.87/场, 12.91M tokens) 低 1–2 个数量级；(2) Gemini-4-Argon (5/15) 与 Opus 5.5 (7/15) 虽 15/15 语法编译成功，但细粒度实例绑定误差限制了上限；(3) 自部署开源 Qwen3.8-27B 零成本达到 7/15 (59.4%)。"
    },
    {
      id: "13-policy-scaling",
      file: "slides/13-policy-scaling.html",
      section: "4.5 Policy Ablation",
      title: "Complementarity of Task Fields and Dexterous Motor Skills",
      claim: "Fixing the compiled fields across four frozen policy backbones (ACT, pi0, pi0.5, XR1) demonstrates that task fields cannot substitute for missing contact skills, while strong motor policies require task fields to succeed.",
      stepNotes: [
        {
          cue: "1/3 · Q3 的另一半：任务场能拯救接触能力不足的策略吗？(ACT: 0%)",
          text: "反过来，我们把 GPT-6-Astra 编译好的任务场完全固定，把底层冻结策略依次换成使用相同演示数据训练的 ACT、π0、π0.5 和 XR1（Fig. 6）。\n先看最左列高亮的 ACT：无论在 Count fruit 还是 Pack earphone 上，哪怕有完美的任务场领路把机械臂送到 W_k 门口，ACT 的成功率依然是 **0%**！原因很清楚：任务场只管接触前的接近引导，一旦进入 W_k 就放权给策略；如果策略本身抓不稳物体、插不进耳塞，任务场绝不会替它无中生有变出接触技能。"
        },
        {
          cue: "2/3 · 中等接触难度（Count fruit）：策略越强，任务场释放的上限越高",
          text: "切到第二步看左图 Count fruit（抓取果蔬并投入袋口）：红线 Base 策略下，无论从 π0 换到 π0.5 还是 XR1，子目标进度始终卡在 57%–62%，成功率最高只有 13%（因为谁都没有深袋计数记忆）；而一旦加上蓝线 COMPASS，成功率立刻从 ACT 的 0% 跃升至 π0 的 47%，再到 π0.5 和 XR1 的 **80%（12/15，进度 95%–96%）**。"
        },
        {
          cue: "3/3 · 毫米级精细插装（Pack earphone）：同构本体预训练决定接触上限",
          text: "切到第三步看右图最右侧的 Pack earphone：要把小耳塞严丝合缝塞进充电槽，π0 和 π0.5 即便有任务场引导也分别只有 0% 和 7% 成功率；唯有在同款 ARX X5 本体与控制器上做过大规模预训练的 **XR1**，在任务场加持下从 Base 的 20%（3/15）大幅跃升至 **73%（11/15，进度 83%）**。\n结合上一页的 Agent 实验，这就完整证明了论文的核心论断：**高层任务推理与底层接触运动技能严格互补、缺一不可**。"
        }
      ],
      notes: "解读 Fig. 6 (Sec. 4.5)：固定 Agent 与编译场，对比 ACT、π0、π0.5、XR1 四种策略骨干：(1) ACT 在两项任务上均为 0/15，说明任务场只引导预接触接近，不能替代局部接触技能；(2) Count fruit 上 Base 策略卡在 ≤13% SR (57%–62% 进度)，COMPASS 在 π0 达 47% (7/15)，在 π0.5 与 XR1 均达 80% (12/15)；(3) Pack earphone 需毫米级插装，仅同本体预训练的 XR1 在 COMPASS 下达到 73% (11/15)。"
    },
    {
      id: "14-interface-ablation",
      file: "slides/14-interface-ablation.html",
      section: "4.6 Interface Ablation",
      title: "Same High-Level Plan, Three Guidance Interfaces",
      claim: "Passing the exact same compiled plan, instance bindings, and stage transitions via language prompts (0/30), pre-grasp waypoints (14/30), or compiled task fields (24/30) proves continuous action-space steering is essential.",
      stepNotes: [
        {
          cue: "1/3 · 控制变量实验：同一份高层计划，三种下发接口 (COMPASS-language: 0/30)",
          text: "最后一个实验问题 Q4：既然 Agent 已经把目标序列、3D 实例绑定、配额账本甚至阶段切换判据 E_k 全都算清楚了，我们为什么非要用“势场”不可？直接把这份计划翻译成动态语言子目标喂给 VLA 不行吗？\n看黄色柱子 **COMPASS-language**（在支持物体名称提示词的 Pack box 和 Count fruit 上评测）：每当 E_k 检测到装好一个物体，我们就按策略训练时的完全相同模板更新 prompt，只列出还剩哪些物体要装。结果在两项任务共 30 场试验中成功率为 **0/30**，进度（15.1% 和 63.8%）和完全没有 Agent 的 Base 策略几乎一模一样——纯文本提示根本拦不住底层动作轨迹向旁边的干扰物漂移！"
        },
        {
          cue: "2/3 · 单次路点交接 (COMPASS-waypoint: 14/30)：放手之后失去约束",
          text: "切到浅蓝柱子 **COMPASS-waypoint**：同样共享全部编译阶段和切换判据 E_k，每个阶段先用运动规划器把夹爪精准送到目标上方 2.5 cm 处，然后放手交给策略。\n在目标分散、只需选对物体的 Pack box 上它能拿到 10/15；但在桌面上堆满同类果蔬的 Count fruit 上只有 **4/15**——因为一旦在 2.5 cm 处交出控制权，不受约束的策略依然会顺手抓起紧挨着的、其实已经装满配额的水果。"
        },
        {
          cue: "3/3 · 编译任务场 (COMPASS: 24/30)：全程闭环护航 + 接触区自由",
          text: "切到深蓝柱子 **COMPASS 任务场**：在两项任务上双双达到 **12/15**（总计 24/30，进度 83.3% 与 95.2%）。这组严格控制变量的对比清楚表明：只有动作空间上持续生效的闭环势场（配合动态更新的非目标排斥区 N_z 与接触区 W_k），才能真正把高层计划稳稳落地为物理执行。"
        }
      ],
      notes: "解读 Fig. 7 与附录 Sec. 9.4 / Table 6 (Sec. 4.6)：三者共享完全相同的编译目标序列、实例绑定与阶段切换检测 E_k：(1) COMPASS-language 在每次阶段切换时按训练模板动态删减已完成物体，但在 Pack box 与 Count fruit 上均为 0/15（进度 15.1% 与 63.8%，与 Base 16.3% / 61.5% 持平）；(2) COMPASS-waypoint 达 10/15 与 4/15（交权后仍会误抓邻近已满额类别）；(3) COMPASS 任务场达 12/15 与 12/15。"
    },
    {
      id: "15-conclusion",
      file: "slides/15-conclusion.html",
      section: "5. Conclusion & Beyond",
      title: "Takeaways, Limitations, and Toward Dynamic Agentic Fields",
      claim: "Summary of COMPASS contributions and limitations, our open-source Robot Policy Suite (RPS) unifying 10 policy backbones, and ongoing COMPASS 2 extensions to coding-agent memory and dynamic scenes.",
      stepNotes: [
        {
          cue: "1/3 · 论文总结与诚实的局限性分析 (Sec. 5)",
          text: "最后做个总结与展望。在 COMPASS 这篇论文中，我们展示了**编译任务场**是连接大模型智能体推理与冻结灵巧策略的一条高效路径：零微调、零控制环内大模型查询，在 585 次双臂真机试验中将四项任务平均成功率从 6.7% 提升到 76.7%。\n同时论文 Sec. 5 也坦诚指出了三点边界：(1) 从初始图像单次编译假设场景基本静态，若执行中物体被大幅碰移，需要触发重编译；(2) 单目深度与分割误差可能偏移目标与排斥包位置；(3) 势场不创造新的底层接触技能，仍要求策略在 W_k 内具备基本的抓取与插装能力。"
        },
        {
          cue: "2/3 · 开源真机基础设施：Robot Policy Suite (RPS)",
          text: "为了支撑这次大规模跨策略真机评测，我们也把底层训练与真机部署基础设施 **Robot Policy Suite (RPS)** 完整开源了出来：用一套统一的 `rps prepare → train → serve` 流程打通了 Diffusion Policy、ACT、OpenVLA-OFT、π0/π0.5、GR00T、Xiaomi Robotics 1 等 10 种主流策略，机器人控制端只需一个零 PyTorch 依赖的轻量 ZMQ SDK 即可接入不同本体。"
        },
        {
          cue: "3/3 · 正在推进的下一步：从 COMPASS 走向 COMPASS 2",
          text: "而针对刚才提到的静态编译与复杂长程记忆边界，我们近期正在推进 **COMPASS 2**：一方面引入 **Coding Agent**，针对包含遮挡交换、视频参考与工具使用的 16 类长程记忆任务（如 RoboMME-Plus），自动合成几何优先感知、显式记忆账本与在线前提校验程序来驾驭冻结的 π0.5；另一方面将静态场拓展到支持运动目标的动态随动任务场与按需门控在线重编译——只在几何或视觉前提被打破时才按需唤醒大模型推理。\n以上就是今天的全部汇报，论文、代码与 RPS 套件均已开源在项目主页，欢迎各位老师同学批评指正！"
        }
      ],
      notes: "收尾总结三部分：(1) COMPASS 核心贡献（6.7%→76.7%，0 在线 VLM 查询，585 次真机试验）与 Sec. 5 三项局限性（大幅场景扰动需重编译、单目几何误差、依赖策略局部接触能力）；(2) 开源部署套件 Robot Policy Suite (RPS)：统一支持 10 种主流视觉运动/VLA 策略与无 PyTorch 依赖的 ZMQ 真机控制端；(3) 最新演进 COMPASS 2：结合 Coding Agent 拓展复杂视频/遮挡长程记忆任务（RoboMME-Plus）以及门控按需在线重编译与动态场景。"
    }
  ]
};
