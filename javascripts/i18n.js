(function () {
  "use strict";

  var STORAGE_KEY = "xshan-site-language";
  var DEFAULT_LANGUAGE = "en";
  var CHINESE_LANGUAGE = "zh-CN";

  var chinese = {
    "nav.primary": "主导航",
    "nav.home": "首页",
    "nav.news": "动态",
    "nav.education": "教育经历",
    "nav.experience": "经历",
    "nav.publications": "论文",
    "common.cv": "简历",
    "profile.role": "博士生<br><a href=\"https://apex.sjtu.edu.cn/\">Apex 实验室</a>，<a href=\"https://en.sjtu.edu.cn/\">上海交通大学</a>",
    "profile.links": "个人资料链接",
    "profile.scholar": "Google 学术",
    "profile.photo": "Xiaoshen Han 的个人照片",
    "profile.biographyHeading": "个人简介",
    "profile.biography": "我目前在<a href=\"https://apex.sjtu.edu.cn/\">上海交通大学 Apex 实验室</a>攻读博士一年级，导师为<a href=\"http://wnzhang.net/\">张伟楠教授</a>。目前，我在<a href=\"https://robotics.xiaomi.com/\">小米机器人</a>参与研究实习。此前，我就读于上海交通大学 IEEE 试点班，并先后在<a href=\"https://kempnerinstitute.harvard.edu/\">哈佛大学Kempner研究所</a>、<a href=\"https://seed.bytedance.com/en/\">字节跳动 Seed</a> Robotics 以及<a href=\"https://www.shlab.org.cn/\">上海人工智能实验室</a>开展研究。我的研究兴趣包括机器人学、机器人操作、模仿学习、动作表征和仿真到现实。欢迎通过电子邮件联系。",
    "date.2026-12": "2026年12月",
    "date.2026-07": "2026年7月",
    "date.2026-06": "2026年6月",
    "date.2026-04": "2026年4月",
    "date.2026-01": "2026年1月",
    "news.compass": "发布 <a href=\"https://compass-field.github.io/\">COMPASS</a>，通过编译任务场连接智能体推理与灵巧视觉运动策略。",
    "news.u1": "发布 <a href=\"https://robotics.xiaomi.com/xiaomi-robotics-u1.html\">Xiaomi-Robotics-U1</a>，面向具身智能的可控多视角生成与编辑模型。",
    "news.oatFinalist": "<a href=\"https://ordered-action-tokenization.github.io/\">OAT</a> 入围 RSS 2026 <strong>最佳论文奖/杰出论文奖</strong>。",
    "news.bspline": "我们提出 <a href=\"https://b-spline-policy.github.io/\">B-spline Policy</a>，一种用于加速机器人操作策略的连续动作表征。",
    "news.icra": "参加 <a href=\"https://2026.ieee-icra.org/\">ICRA 2026</a>！",
    "news.oat": "<a href=\"https://ordered-action-tokenization.github.io/\">OAT: Ordered Action Tokenization</a> 被 RSS 2026 接收。",
    "news.re3sim": "<a href=\"https://re3sim.github.io/\">RE<sup>3</sup>SIM</a> 被 ICRA 2026 接收，<a href=\"https://manipulation-as-in-simulation.github.io/\">Manipulation as in Simulation</a> 被 ICLR 2026 接收。",
    "org.sjtu": "<a href=\"https://en.sjtu.edu.cn/\">上海交通大学</a>",
    "org.kempner": "<a href=\"https://kempnerinstitute.harvard.edu/\">哈佛大学肯普纳研究所</a>",
    "org.xiaomi": "<a href=\"https://robotics.xiaomi.com/\">小米机器人</a>",
    "org.seed": "<a href=\"https://seed.bytedance.com/en/\">字节跳动 Seed 机器人团队</a>",
    "org.openRobotLab": "<a href=\"https://github.com/InternRobotics\">上海人工智能实验室 OpenRobotLab</a>",
    "org.apex": "<a href=\"https://apex.sjtu.edu.cn/\">上海交通大学 Apex 数据与知识管理实验室</a>",
    "location.shanghai": "中国上海",
    "location.cambridge": "美国剑桥",
    "location.beijing": "中国北京",
    "education.bsRole": "计算机科学学士，IEEE 试点班",
    "education.score": "平均成绩：93.15/100；排名 8/98。",
    "education.grades": "43 门课程中有 32 门获 A/A+。",
    "education.phdRole": "Apex 数据与知识管理实验室博士生",
    "role.undergraduateResearchAssistant": "本科生研究助理",
    "role.researchIntern": "研究实习生（人才计划）",
    "role.undergraduateResearchIntern": "本科生研究实习生",
    "advisor.yilunDu": "导师：<a href=\"https://yilundu.github.io/\">Yilun Du 教授</a>。",
    "advisor.weinanZhang": "导师：<a href=\"http://wnzhang.net/\">张伟楠教授</a>。",
    "advisor.minghuanLiu": "导师：<a href=\"https://minghuanliu.com/\">Minghuan Liu 博士</a>。",
    "advisor.jiangmiaoPang": "导师：<a href=\"https://oceanpang.github.io/\">Jiangmiao Pang 博士</a>。",
    "focus.fastManipulation": "研究方向：高速机器人操作与动作表征。",
    "focus.robotics": "研究方向：机器人学、机器人操作与模仿学习。",
    "focus.manipulation": "研究方向：机器人操作。",
    "focus.simToReal": "研究方向：仿真到现实与机器人操作。",
    "focus.realToSimToReal": "研究方向：现实到仿真再到现实与机器人操作。",
    "focus.offlineRl": "研究方向：离线强化学习与用于强化学习的扩散模型。",
    "date.bs": "<time datetime=\"2022-09\">2022年9月</time> – <time datetime=\"2026-06\">2026年6月</time>",
    "date.kempner": "<time datetime=\"2025-07\">2025年7月</time> – <time datetime=\"2026-03\">2026年3月</time>",
    "date.phd": "<time datetime=\"2026-09\">2026年9月</time> – 至今",
    "date.xiaomi": "<time datetime=\"2026-03\">2026年3月</time> – 至今",
    "date.seed": "<time datetime=\"2025-03\">2025年3月</time> – <time datetime=\"2025-07\">2025年7月</time>",
    "date.openRobotLab": "<time datetime=\"2024-07\">2024年7月</time> – <time datetime=\"2025-01\">2025年1月</time>",
    "date.apex": "<time datetime=\"2023-07\">2023年7月</time> – 至今",
    "research.heading": "科研成果（精选）",
    "research.fullList": "全部论文列表",
    "research.equalContribution": "* 表示共同贡献",
    "research.techReport": "技术报告",
    "research.paper": "论文",
    "research.project": "项目主页",
    "research.code": "代码",
    "research.video": "视频",
    "research.models": "模型",
    "research.openCompass": "打开 COMPASS 项目主页",
    "research.openU1": "打开 Xiaomi-Robotics-U1 项目主页",
    "research.openBspline": "打开 B-spline Policy 项目主页",
    "research.openOat": "打开 OAT 项目主页",
    "research.openManipulation": "打开 Manipulation as in Simulation 项目主页",
    "research.openRe3sim": "打开 RE3SIM 项目主页",
    "service.heading": "学术服务",
    "service.conferenceHeading": "会议审稿",
    "service.icra2027": "IEEE 机器人与自动化国际会议（ICRA 2027）",
    "service.journalHeading": "期刊审稿",
    "service.ral": "IEEE 机器人与自动化快报（RA-L）",
    "teaching.heading": "助教经历",
    "teaching.course": "CS1602：计算导论",
    "footer.hosted": "本网站托管于 GitHub Pages。",
    "footer.visitorAria": "全球访客统计",
    "footer.visitors": "全球访客"
  };

  var pageCopy = {
    en: {
      title: document.title,
      description: getMetaContent("description"),
      keywords: getMetaContent("keywords")
    },
    "zh-CN": {
      title: "Xiaoshen Han｜个人主页",
      description: "Xiaoshen Han，上海交通大学计算机科学专业学生，研究方向包括机器人学习、机器人操作与仿真到现实。",
      keywords: "Xiaoshen Han, 上海交通大学, 机器人学习, 机器人操作, 仿真到现实"
    }
  };

  var contentElements = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var ariaElements = Array.prototype.slice.call(document.querySelectorAll("[data-i18n-aria]"));
  var altElements = Array.prototype.slice.call(document.querySelectorAll("[data-i18n-alt]"));
  var languageSwitch = document.querySelector(".language-switch");

  contentElements.forEach(function (element) {
    element.dataset.i18nEnglish = element.innerHTML;
  });

  ariaElements.forEach(function (element) {
    element.dataset.i18nEnglishAria = element.getAttribute("aria-label") || "";
  });

  altElements.forEach(function (element) {
    element.dataset.i18nEnglishAlt = element.getAttribute("alt") || "";
  });

  function getMetaContent(name) {
    var element = document.querySelector("meta[name=\"" + name + "\"]");
    return element ? element.getAttribute("content") || "" : "";
  }

  function setMetaContent(name, value) {
    var element = document.querySelector("meta[name=\"" + name + "\"]");
    if (element) {
      element.setAttribute("content", value);
    }
  }

  function readStoredLanguage() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  function storeLanguage(language) {
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch (error) {
      // The language switch still works when storage is unavailable.
    }
  }

  function languageFromUrl() {
    var value = new URL(window.location.href).searchParams.get("lang");
    if (value === "zh" || value === CHINESE_LANGUAGE) {
      return CHINESE_LANGUAGE;
    }
    if (value === "en") {
      return DEFAULT_LANGUAGE;
    }
    return null;
  }

  function updateUrl(language) {
    var url = new URL(window.location.href);
    if (language === CHINESE_LANGUAGE) {
      url.searchParams.set("lang", "zh");
    } else {
      url.searchParams.delete("lang");
    }
    window.history.replaceState(null, "", url.toString());
  }

  function translatedValue(key, englishValue, language) {
    if (language === CHINESE_LANGUAGE && Object.prototype.hasOwnProperty.call(chinese, key)) {
      return chinese[key];
    }
    return englishValue;
  }

  function applyLanguage(language, options) {
    var selectedLanguage = language === CHINESE_LANGUAGE ? CHINESE_LANGUAGE : DEFAULT_LANGUAGE;
    var isChinese = selectedLanguage === CHINESE_LANGUAGE;
    var copy = pageCopy[selectedLanguage];

    document.documentElement.lang = selectedLanguage;
    document.documentElement.dataset.language = selectedLanguage;
    document.title = copy.title;
    setMetaContent("description", copy.description);
    setMetaContent("keywords", copy.keywords);

    contentElements.forEach(function (element) {
      element.innerHTML = translatedValue(
        element.dataset.i18n,
        element.dataset.i18nEnglish,
        selectedLanguage
      );
    });

    ariaElements.forEach(function (element) {
      element.setAttribute(
        "aria-label",
        translatedValue(
          element.dataset.i18nAria,
          element.dataset.i18nEnglishAria,
          selectedLanguage
        )
      );
    });

    altElements.forEach(function (element) {
      element.setAttribute(
        "alt",
        translatedValue(
          element.dataset.i18nAlt,
          element.dataset.i18nEnglishAlt,
          selectedLanguage
        )
      );
    });

    if (languageSwitch) {
      languageSwitch.textContent = isChinese ? "EN" : "中文";
      languageSwitch.setAttribute("aria-label", isChinese ? "切换至英文" : "Switch to Chinese");
      languageSwitch.setAttribute("title", isChinese ? "切换至英文" : "Switch to Chinese");
      languageSwitch.setAttribute("aria-pressed", isChinese ? "true" : "false");
    }

    if (options && options.persist) {
      storeLanguage(selectedLanguage);
    }
    if (options && options.updateUrl) {
      updateUrl(selectedLanguage);
    }
  }

  var initialLanguage = languageFromUrl() || readStoredLanguage() || DEFAULT_LANGUAGE;
  applyLanguage(initialLanguage);

  if (languageSwitch) {
    languageSwitch.addEventListener("click", function () {
      var nextLanguage = document.documentElement.lang === CHINESE_LANGUAGE
        ? DEFAULT_LANGUAGE
        : CHINESE_LANGUAGE;
      applyLanguage(nextLanguage, { persist: true, updateUrl: true });
    });
  }

  window.addEventListener("storage", function (event) {
    if (event.key === STORAGE_KEY && (event.newValue === DEFAULT_LANGUAGE || event.newValue === CHINESE_LANGUAGE)) {
      applyLanguage(event.newValue);
    }
  });
}());
