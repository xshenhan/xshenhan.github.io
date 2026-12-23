/* Canonical slide manifest for COMPASS (11 Visual-First Conference Slides + Step-by-Step Chinese Speaker Notes) */
window.DECK_MANIFEST = {
  title: "COMPASS — Bridging Agentic Reasoning and Dexterous Policies via Compiled Task Fields",
  slides: [
    {
      id: "01-cover",
      file: "slides/01-cover.html",
      section: "Title",
      title: "COMPASS: Compiled Task Fields",
      claim: "Bridging agentic reasoning and frozen 30 Hz dexterous policies via offline-compiled task fields, with zero online VLM queries.",
      stepNotes: [
        {
          cue: "开场破题 · COMPASS 概览",
          text: "大家好，我是上海交通大学与小米机器人的韩潇申。今天分享我们的工作 COMPASS：如何在不微调策略权重、控制闭环里 0 次在线大模型查询的前提下，把前沿 VLM 的推理与工作记忆注入到冻结的 30 Hz 双臂灵巧策略中。"
        }
      ],
      notes: "开场介绍 COMPASS：通过离线一次性编译的任务场，桥接前沿 VLM 推理与冻结 30 Hz 双臂视觉运动策略（0 在线 VLM 查询，585 次真机试验）。"
    },
    {
      id: "02-problem",
      file: "slides/02-problem.html",
      section: "1. Introduction",
      title: "One Task Needs Agentic Reasoning and Contact-Rich Control",
      claim: "Even one everyday task—custom gift-box packing—splits into agentic reasoning and 30 Hz contact-rich control.",
      stepNotes: [
        {
          cue: "1/3 · 先看左半段 A：前沿 VLM 擅长 Agentic Reasoning，却进不了接触环",
          text: "看左上角同一个日常任务的前后两步——定制礼盒打包：左边 A 步要在满桌干扰物里挑对目标并记住配额（Agentic Reasoning）；右边 B 步要双手精细对准合盖（Contact-Rich Control）。前沿 VLM 擅长 A 步推理记账，但 ~25 秒/次延迟和粗糙 3D 精度让它做不了 30 Hz 精细接触。"
        },
        {
          cue: "2/3 · 再看右半段 B：视觉运动策略擅长 30 Hz 接触，却缺推理与记忆",
          text: "反过来，冻结的视觉运动策略（π0.5 / XR1）擅长 B 步的 30 Hz 接触，但缺少 A 步的干扰物接地与跨阶段遮挡记忆，整体成功率停在 6.7%。"
        },
        {
          cue: "3/3 · 核心问题：如何无损合一？",
          text: "这引出了我们的核心问题：如何把 VLM 的高层推理与工作记忆注入 30 Hz 控制环，同时完整保留冻结策略的精细接触能力？"
        }
      ],
      notes: "以定制礼盒打包拆出 A 步挑件（Agentic Reasoning）与 B 步双手合盖（Contact-Rich Control），直观展现 VLM 与冻结策略的能力割裂。"
    },
    {
      id: "03-real-highlights",
      file: "slides/03-real-highlights.html",
      section: "2. Highlights",
      title: "Real-World Bimanual Highlights",
      claim: "COMPASS steers frozen bimanual policies across four everyday real-world tasks requiring open-ended order, distractor robustness, occluded memory, and spatial puzzle planning.",
      stepNotes: [
        {
          cue: "1/2 · 真机四项日常任务直出效果（0 在线 VLM）",
          text: "先直接看 COMPASS 在双臂真机上能做到什么：一套完全相同的框架、全程 0 次在线 VLM 查询，同时驾驭四项日常任务——按自由口语顺序装箱（Pack Box）、在同色干扰物里双手配对插装耳机（Pack Earphone）、往深纸袋里盲装精确配额果蔬（Count Fruit），以及从混杂干扰块里拼完拼图（Jigsaw Puzzle）。"
        },
        {
          cue: "2/2 · 一键切到 Base Policy 对比（同一冻结策略）",
          text: "按一步切到同一个冻结的 Base 策略：大家能立刻看到，底层的抓取和插装手感其实都在，但没有任务场引导时，它会直接抓错干扰物、塞错耳机盒、数错袋中水果，或抓起异套拼图块。"
        }
      ],
      notes: "展示 COMPASS 在 4 项双臂真机日常任务上的视频表现（不放成功率数字，先建立直观能力印象），并支持一键切换 Base Policy 对比。"
    },
    {
      id: "04-sim-videos",
      file: "slides/04-sim-videos.html",
      section: "2. Highlights",
      title: "Simulation Highlights: 4 Hard RoboMME-Plus Tasks",
      claim: "Four hard memory tasks from RoboMME-Plus—StopCube, VideoUnmaskSwap, VideoPlaceOrder, and RouteStick—solved by steering frozen pi0.5.",
      stepNotes: [
        {
          cue: "RoboMME-Plus 四个高难长程记忆任务实拍",
          text: "不止静态真机，我们还在最新的高难长程记忆基准 RoboMME-Plus 上验证了同样的思路。看这四个来自不同记忆维度的难题（红框是给机器人看的演示视频，无框是机器人凭记忆执行）：\n左上 StopCube：盯着来回移动的方块，精准在第 N 次经过靶心时拍按钮停住（80%）；\n右上 VideoUnmaskSwap：盖上杯子并来回交换位置后，按指定顺序揭开对应方块（74%）；\n左下 VideoPlaceOrder：看完多步演示后，准确回忆并放到第 k 个目标位置（80%）；\n右下 RouteStick：记住绕桩曲线路径并用细杆复现（62%）。"
        }
      ],
      notes: "展示 RoboMME-Plus 四大记忆维度的 4 个高难任务视频（StopCube 80%、VideoUnmaskSwap 74%、VideoPlaceOrder 80%、RouteStick 62%），全部驱动同一个冻结 π0.5。"
    },
    {
      id: "05-sim-highlights",
      file: "slides/05-sim-highlights.html",
      section: "2. Highlights",
      title: "#1 Across Three Public Simulation Benchmarks",
      claim: "Steering the identical frozen pi0.5 policy achieves 1st place on RoboFollow (92.7%), Tied 1st on RoboMME (99.6%), and 1st on RoboMME-Plus (65.5%).",
      stepNotes: [
        {
          cue: "三大公开仿真榜单全部第一",
          text: "把结果放到三大公开榜单上看，结论非常直观：同样驱动冻结的 π0.5、零权重微调——\n在指令跟随基准 RoboFollow 拿下第 1（92.7%，比最强微调 VLA 高 45.4 个百分点，0 在线 VLM）；\n在 RoboMME 16 项记忆任务并列第 1（99.6%，797/800，评测期 $0 API 成本）；\n在动态高难版 RoboMME-Plus 上，加入按需重编译的 COMPASS2-High* 拿下第 1（65.5%，领先第二名 ATTEST 6.8 个百分点，比最强 VLA 高 61.2 个百分点）。"
        }
      ],
      notes: "用三张简洁柱状图总结三大公开仿真榜首表现：RoboFollow 92.7% (#1)、RoboMME 99.6% (Tied #1)、RoboMME-Plus 65.5% (#1)。"
    },
    {
      id: "06-method-idea",
      file: "slides/06-method-idea.html",
      section: "3. Method",
      title: "Method (1/2): Compile Once, Steer at 30 Hz",
      claim: "Decouple offline one-shot VLM task-field compilation from 30 Hz closed-loop policy steering, keeping fine contact untouched inside the target zone.",
      stepNotes: [
        {
          cue: "1/4 · Phase 1：动手前编译一次任务场",
          text: "怎么做到又快又准、还不改策略权重？核心思路只有一句话：**把慢思考和快控制解耦**。\n在机械臂动起来之前，VLM 看一眼初始画面和指令，调用分割、深度与标定，把“该抓哪几个、避开哪几个干扰物、按什么顺序、装几个”一次性编译成一张 3D 任务场地图。"
        },
        {
          cue: "2/4 · Phase 2：30 Hz 闭环实时护航（0 在线 VLM）",
          text: "开始执行后，VLM 彻底退出环路。轻量级 CPU 任务场以 30 Hz 检查策略提议的每一段动作：方向对、不撞干扰物就直接放行；一旦往干扰物跑偏就顺着势场轻轻绕回正轨，同时用物理证据更新记忆账本。"
        },
        {
          cue: "3/4 · Near Target：进入目标区彻底放手",
          text: "最关键的一步：一旦机械臂到达目标附近的接触区，势场立刻关停放手！所有毫米级的抓取、插耳塞、咬合拼图全部交还给冻结策略自己完成，绝不干扰它的接触手感。"
        },
        {
          cue: "4/4 · 整体闭环串联",
          text: "这样既保留了 VLM 的高层规划和工作记忆，又零延迟完整保留了 30 Hz 策略的灵巧度。"
        }
      ],
      notes: "纯直觉讲清 COMPASS 两阶段思路（不讲公式）：(1) 执行前 VLM 一次编译 3D 任务场；(2) 30 Hz CPU 闭环逐块校验纠偏与更新记忆，0 在线 VLM；(3) 进入目标接触区彻底放权给冻结策略。"
    },
    {
      id: "07-method-field",
      file: "slides/07-method-field.html",
      section: "3. Method",
      title: "Method (2/2): Interactive Task Field Intuition",
      claim: "Live 2D puzzle task field illustrating keep, detour, hands-off contact zone, and memory reshaping without formulas.",
      stepNotes: [
        {
          cue: "1/4 · 顺着山谷走 → 原样放行（绿线）",
          text: "我们用这个实时可交互的 2D 拼图任务场直观感受一下。蓝色低谷是当前要抓的目标拼图，暖色凸起是旁边干扰块上的排斥山丘。当策略朝目标走且不碰山丘，直接绿线放行。"
        },
        {
          cue: "2/4 · 扑向干扰块 → 自动绕行拉回（红虚线 → 蓝线）",
          text: "一旦策略被旁边的熊猫/狮子干扰块吸走，撞上暖色排斥山丘就会被拦下，任务场顺着坡度自动绕开干扰块，把夹爪稳稳引回目标方向。"
        },
        {
          cue: "3/4 · 走进蓝色虚线目标区 → 策略接管精细接触",
          text: "一进蓝色虚线圆，势场修正立刻停在边界，把 6 自由度完全交给冻结策略去抓把手和拼装。现场也可以切左上角 Field off，看没势场时策略立刻抓错干扰块。"
        },
        {
          cue: "4/4 · 记忆直接重塑地图（COMPASS2 扩展到动态场景）",
          text: "每完成一件物体，记忆账本自动把已完成项翻成新的排斥山丘——无记忆的策略再也不会重复抓。而在 RoboMME-Plus 这类动态/遮挡场景里，COMPASS2 只需在前提失效时按需重编一次场即可。"
        }
      ],
      notes: "用可交互 2D 拼图势场直观演示 4 条零数学规则：放行、绕行排斥、目标区放权、记忆动态改图。"
    },
    {
      id: "08-real-results",
      file: "slides/08-real-results.html",
      section: "4. Experiments",
      title: "Real-Robot Benchmark Results & Efficiency",
      claim: "COMPASS lifts real-robot mean success from 6.7% to 76.7% across 4 tasks with negligible runtime overhead and 78%–87% policy chunks untouched.",
      stepNotes: [
        {
          cue: "1/3 · 真机四任务详细成功率（6.7% → 76.7%）",
          text: "回到完整定量评测。在四项真机任务、每项 15 个固定随机布局上：Base 策略仅 6.7%，纯规划 VoxPoser 和每步在线查大模型的 Online VLM 全部 0/60，单次路点交接 COMPASS-waypoint 仅 28.3%（17/60）；COMPASS 在全部四项任务上稳定达到 11/15 到 12/15，平均成功率 76.7%。"
        },
        {
          cue: "2/3 · 子目标进度（33.4% → 84.5%）",
          text: "看子目标进度更清楚：Base 策略其实能完成 33.4% 的局部动作（装水果甚至到 61.5%），证明它不是不会抓，而是缺推理和记忆；COMPASS 把平均进度拉升到了 84.5%（装水果 95.2%）。"
        },
        {
          cue: "3/3 · 运行速度与控制权共享：0 延迟、接触段 0 干预",
          text: "切到第三页签看效率：装水果单子目标耗时 17.7 秒，与原策略 18.3 秒几乎完全一致（比在线 VLM 快近百倍）。更关键的是右侧控制权统计——87% 的策略动作块原封不动执行，5,030 个插耳机接触动作块被势场修改的次数是 0；离线 SAM+深度+建场工具也只需 3–7 秒。"
        }
      ],
      notes: "展示真机 4 任务主实验详细成功率（12/15, 11/15, 12/15, 11/15）、子目标进度（84.5%）、执行速度（17.7s vs 18.3s）及控制权共享（87% 未改，0/5030 接触块修改）。"
    },
    {
      id: "09-real-ablations",
      file: "slides/09-real-ablations.html",
      section: "4. Experiments",
      title: "Real-Robot Ablations: Interface, Policy, and VLM",
      claim: "Controlled real-robot ablations prove continuous task fields outperform language/waypoint interfaces and show strict complementarity between VLM reasoning and policy motor skills.",
      stepNotes: [
        {
          cue: "1/3 · 接口消融：同一份计划，任务场 24/30 vs 语言 0/30 vs 路点 14/30",
          text: "先做严格控制变量的接口消融：把完全相同的编译计划和阶段切换，分别通过动态语言提示（0/30）、2.5cm 单次路点交接（14/30）和闭环任务场（24/30）喂给同一个策略。纯文本挡不住动作漂移，路点交权后仍会误抓邻近已满额物体，唯有连续任务场能稳稳落地。"
        },
        {
          cue: "2/3 · 策略骨干消融：任务场不能替代接触技能",
          text: "固定编译好的任务场，更换 ACT、π0、π0.5、XR1 四种策略：ACT 因为抓插技能不足，有完美任务场仍是 0%；而随着策略变强，任务场把装水果释放到 80%（π0.5/XR1），把高难度插耳机释放到 73%（XR1）。"
        },
        {
          cue: "3/3 · VLM 模型消融：成本低 12×–80×，开源模型零成本可用",
          text: "反过来固定 XR1 策略横评 6 种 VLM：空间推理越强，场的质量越高（GPT-6-Astra 11/15，GPT-6.1-Sol 10/15 仅 $0.23/场，比在线模式便宜 80 倍）；本地自部署开源 Qwen3.8-27B 在零 API 成本下也能拿到 7/15。"
        }
      ],
      notes: "汇总真机三大消融：(1) 接口消融（语言 0/30 vs 路点 14/30 vs 任务场 24/30）；(2) 策略缩放（ACT/π0/π0.5/XR1 互补性）；(3) 6 种 VLM 模型缩放与成本对比（开源 Qwen3.8-27B 达 7/15）。"
    },
    {
      id: "10-sim-results",
      file: "slides/10-sim-results.html",
      section: "4. Experiments",
      title: "Full Simulation Results: RoboFollow, RoboMME & Plus",
      claim: "Detailed leaderboard comparisons, interface ablations, and difficulty/suite breakdowns across RoboFollow, RoboMME, and RoboMME-Plus.",
      stepNotes: [
        {
          cue: "1/3 · RoboFollow 完整结果（92.7% 第 1 + 五臂消融）",
          text: "详细看三大仿真基准。首先是 RoboFollow（276 个保留布局）：自适应工作空间任务场拿到 92.7% Avg CR（Pooled SR 93.8%），大幅领先全部 9 个微调 VLA/WAM 基线；右侧五臂消融也完美复现了真机结论——任务场比语言子目标高 23.3 个百分点、比路点高 28.1 个百分点，在最难的 L2/L3 级别保持 91%–94%。"
        },
        {
          cue: "2/3 · RoboMME 完整榜单（797/800 并列第 1，零测试成本）",
          text: "第二个基准 RoboMME（800 场官方测试）：仅凭 25 条演示、0 仿真交互的 Demo-Only 版本就将冻结 π0.5 从 17.9% 推到 93.6%；调优后的 COMPASS-High 达到 99.6%（16 个任务里 14 个满分 100%），并列榜首且评测期 0 在线 VLM、$0 API 成本。"
        },
        {
          cue: "3/3 · RoboMME-Plus 完整榜单（524/800 第 1，动态按需重编译）",
          text: "第三个是动态高难版 RoboMME-Plus（Hybrid R=10，零策略微调）：COMPASS2-High* 以平均每场仅约 1.1 次按需重编译拿下 65.5% 榜首（Easy 88.1%、Medium 75.4%、Hard 50.5%），领先第二名 ATTEST 6.8 个百分点，比最强 VLA 高 61.2 个百分点。"
        }
      ],
      notes: "完整展开三大仿真实验细节：(1) RoboFollow vs 9 VLA/WAM 及五臂消融与 L0–L3；(2) RoboMME 榜单与四大记忆套件；(3) RoboMME-Plus 榜单、四大套件与 Easy/Med/Hard 拆解。"
    },
    {
      id: "11-conclusion",
      file: "slides/11-conclusion.html",
      section: "5. Conclusion",
      title: "Takeaways & Open-Source Ecosystem",
      claim: "Compiled task fields unite slow reasoning and 30 Hz dexterity; code, Robot Policy Suite (RPS), and COMPASS 2 benchmarks are open-sourced.",
      stepNotes: [
        {
          cue: "总结与开源生态",
          text: "最后用三句话收尾：第一，选对中间接口至关重要，连续动作空间任务场远胜纯语言和单次路点；第二，高层推理与底层接触技能严格互补，缺一不可；第三，我们正在把静态编译拓展到动态按需重编译的 COMPASS 2。\nCOMPASS 全部代码以及支持 10 种主流策略统一真机部署的 Robot Policy Suite (RPS) 均已开源，欢迎大家试用交流，谢谢！"
        }
      ],
      notes: "收尾总结三大核心结论与开源生态（COMPASS、Robot Policy Suite 10 策略统一部署套件、COMPASS 2 动态扩展）。"
    }
  ]
};
