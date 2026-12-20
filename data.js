/**
 * SUPER · 个人品牌与置顶项目数据配置中心（防泄密精简版）
 * ---------------------------------------------------------
 * 提示：修改下方 PROFILE 对象中的姓名、头衔、联系方式，
 * 即可快速完成全站个人品牌信息的个性化更新。
 */

window.SITE_DATA = {
  profile: {
    brandName: "SUPER",
    brandSub: "AI · 全生命周期数字化实验室",
    displayName: "SUPER · 独立 AI 产品架构师",
    roleTitle: "全生命周期 AI 数字化解决方案构建者",
    tagline: "以 AI 重构「一老一小」与大健康的温度和效率",
    heroLead:
      "聚焦智慧托育、中医生活化食育、极简医疗导诊与高端艺术康养四大赛道。提供从产品顶层设计、全端研发到商业落地的闭环交付，用克制而有温度的 AI 赋能实体机构升级。",
    location: "中国 · 北京 / 面向全国机构与企业合作",
    email: "jingold2512@gmail.com",
    availability: "开放 2026 机构数字化定制与 AI 产品共创合作",
    stats: [
      { value: 5, suffix: "大", label: "核心精品工程" },
      { value: 4, suffix: "条", label: "全生命周期赛道" },
      { value: 12, suffix: "+", label: "可运行终端/方案" },
      { value: 100, suffix: "%", label: "合规与隐私守护" },
    ],
  },

  lifecycleStages: [
    {
      id: "stage-child",
      index: "01",
      ageTag: "0–12 岁 · 幼有所育",
      title: "智慧食育与托育数字化",
      accent: "#52B788",
      summary:
        "覆盖幼托与课后成长场景，融合生活化食育理念、智能照护协同与门店智显大屏，助力机构建立高端信任感与可复制增长。",
      highlight: "多端协同 · 门店智显 · 安心共育",
    },
    {
      id: "stage-med",
      index: "02",
      ageTag: "全龄段 · 病有所医",
      title: "极简 AI 导诊与就医直达",
      accent: "#E07A5F",
      summary:
        "直击“一老一小”挂号痛点，打造极简交互、智能分诊与安全守护并重的家庭就医入口，大幅降低就医决策成本。",
      highlight: "极速分诊 · 急危守护 · 适老关怀",
    },
    {
      id: "stage-senior",
      index: "03",
      ageTag: "银发季 · 老有所养",
      title: "高端艺术智慧康养 OS",
      accent: "#D8B574",
      summary:
        "面向高端艺术养老与高净值长者，融合无感智能照护、艺术生活美学与严苛隐私体系，重塑有尊严的现代康养体验。",
      highlight: "语音速记 · 无感守护 · 隐私隔离",
    },
    {
      id: "stage-infra",
      index: "04",
      ageTag: "研发底座 · 效能引擎",
      title: "AI 工程化与效能套件",
      accent: "#9B8AFB",
      summary:
        "深度本地化改造与实时效能观测工具链，沉淀可复用的 AI 协同研发底座，支撑商业产品高质高效交付。",
      highlight: "中文适配 · 效能观测 · 稳定守护",
    },
  ],

  projects: [
    {
      id: "smart-daycare-saas",
      number: "01",
      category: "daycare",
      categoryLabel: "智慧托育 SaaS",
      pinnedName: "托育数字化",
      title: "智托云 AI · 通用托育 SaaS 平台",
      subtitle: "千园千面 · 多端实时协同 · 连锁托育数字化标准方案",
      accent: "#5B9BD5",
      featured: true,
      logoText: "智",
      deliverables: ["多端交互系统", "Android 客户端", "门店智显大屏", "商业与合规方案"],
      metrics: [
        { k: "终端形态", v: "多端协同" },
        { k: "智能引擎", v: "全流程 AI" },
        { k: "适用场景", v: "单店 / 连锁" },
      ],
      overview:
        "面向 0–6 岁托育与课后晚托机构的标准化 SaaS 数字化平台。打通家长安心可视化、园长提效管理与门店科技形象展示，开箱即用、支持品牌定制。",
      briefHighlights: [
        "智能语义预警：关键接送与照护变更自动高亮置顶并联动门店大屏，守护安全底线。",
        "AI 减负提效：自动辅助生成温情成长反馈与照护待办，显著降低一线教职工重复劳动。",
        "商业闭环完整：配套轻资产定价模型与标准合作体系，助力机构快速实现数字化变现。",
      ],
      valuePromise: "面向连锁托育品牌与区域标杆园所，支持私有化定制与快速落地部署。",
      mockUI: {
        header: "智托云 AI · 门店中枢预览",
        badge: "多端联动",
        rows: [
          { label: "接送安全智能预警", status: "实时置顶联动", tone: "alert" },
          { label: "在园照护与食安公示", status: "全流程可视化", tone: "ok" },
          { label: "家校成长日报", status: "AI 温情润色", tone: "info" },
        ],
      },
    },
    {
      id: "qingya-food-edu",
      number: "02",
      category: "daycare",
      categoryLabel: "中医生活化食育",
      pinnedName: "中医托育",
      title: "青芽食育 · 智慧成长平台",
      subtitle: "懂身体，更懂成长 · 云端三端互通 × 线下沉浸智显大屏",
      accent: "#52B788",
      featured: false,
      logoImg: "./assets/qingya-logo.png",
      deliverables: ["微信小程序", "Android App", "门店智显大屏", "品牌招商体系"],
      metrics: [
        { k: "系统架构", v: "云端三端互通" },
        { k: "合规定位", v: "非医疗生活食育" },
        { k: "商业闭环", v: "服务 + 居家复购" },
      ],
      overview:
        "AI 驱动的新一代生活化食育托育与家校共育平台。将节气食养文化、透明化食安管理与门店数字化大屏融合，让机构专业度“进门可见”。",
      briefHighlights: [
        "门店智显大屏：宏观展示节气食育、食安监测与科技启蒙内容，全程脱敏且极具高级感。",
        "严守非医疗红线：专注生活化食育与起居观察，兼顾专业温度与业务合规安全。",
        "自然复购闭环：打通园内照护与居家食育好物追踪，持续提升家长信任与单客价值。",
      ],
      valuePromise: "已完成从小程序、App 到门店大屏及招商路演的全案实战验证。",
      mockUI: {
        header: "青芽食育 · 门店智显预览",
        badge: "三端实时",
        rows: [
          { label: "节气食育能量舱", status: "当日温润推荐", tone: "ok" },
          { label: "居家食育透明追踪", status: "智能余量提醒", tone: "warn" },
          { label: "名校科技启蒙专栏", status: "定期互动预告", tone: "info" },
        ],
      },
    },
    {
      id: "zhiyitong-ai-triage",
      number: "03",
      category: "health",
      categoryLabel: "智慧医疗导诊",
      pinnedName: "医院挂号系统",
      title: "智医通 · 极简 AI 导诊与就医直达",
      subtitle: "面向“一老一小”家庭的极速智能分诊与便捷挂号入口",
      accent: "#E07A5F",
      featured: false,
      logoText: "医",
      deliverables: ["极简交互原型", "AI 导诊引擎", "产品与商业报告", "路演展示体系"],
      metrics: [
        { k: "分诊体验", v: "极速智能推荐" },
        { k: "操作路径", v: "极简 3 步直达" },
        { k: "适老关怀", v: "大字 + 语音" },
      ],
      overview:
        "聚焦家庭高频就医刚需，解决“不知挂哪科、不知哪家有号、老人孩子挂号难”三大痛点，以极简交互缩短从症状描述到精准就医的路径。",
      briefHighlights: [
        "多模态极速分诊：支持语音与图文自然描述，快速给出清晰的科室与就医方向建议。",
        "安全红线守护：内置高危急症主动拦截与急救引导机制，严守医疗信息服务合规边界。",
        "一老一小适老设计：支持多家庭成员档案与一键关怀模式，子女远程代办同样省心。",
      ],
      valuePromise: "适合区域医疗生态、互联网医院及健康服务机构进行联合定制落地。",
      mockUI: {
        header: "智医通 · 极简导诊预览",
        badge: "适老极简",
        rows: [
          { label: "AI 智能科室推荐", status: "精准匹配科室", tone: "ok" },
          { label: "附近可约号源筛选", status: "距离与余号优选", tone: "info" },
          { label: "急危重症安全拦截", status: "急救通道就绪", tone: "alert" },
        ],
      },
    },
    {
      id: "atelier-care-os",
      number: "04",
      category: "health",
      categoryLabel: "高端艺术康养",
      pinnedName: "智慧养老院",
      title: "雅集 · 艺术康养数字管家",
      subtitle: "专为高端艺术康养机构与高净值长者打造的 AI 照护 OS",
      accent: "#D8B574",
      featured: false,
      logoImg: "./assets/atelier-icon.svg",
      deliverables: ["跨端 Web App", "Android 客户端", "项目进驻方案", "隐私合规演示"],
      metrics: [
        { k: "语音照护", v: "一键多维拆解" },
        { k: "隐私保护", v: "角色权限隔离" },
        { k: "环境守护", v: "智能物联联动" },
      ],
      overview:
        "告别冰冷的传统病房式管理，将严谨的慢病/健康照护与高雅的艺术生活美学融为一体，服务驻院艺术家与高净值银发群体。",
      briefHighlights: [
        "AI 语音照护速记：一句话自动整理为标准化照护摘要、膳食协同建议与优雅家属日报。",
        "无感环境守护：联动居住与艺术创作空间的环境监测设备，异常即时预警与运维闭环。",
        "高定隐私合规：支持本地隐私优先与多角色权限脱敏隔离，充分尊重高净值客户隐私。",
      ],
      valuePromise: "专为高端康养社区、CCRC 养老机构提供差异化数字化体验升级。",
      mockUI: {
        header: "雅集康养 OS · 照护中枢",
        badge: "隐私守护",
        rows: [
          { label: "AI 语音速记联动", status: "摘要 + 膳食 + 日报", tone: "ok" },
          { label: "空间环境无感监测", status: "空气与睡眠平稳", tone: "info" },
          { label: "多端权限脱敏隔离", status: "合规策略运行中", tone: "warn" },
        ],
      },
    },
    {
      id: "antigravity-i18n-suite",
      number: "05",
      category: "tooling",
      categoryLabel: "AI 研发效能工程",
      pinnedName: "AI 效率套件",
      title: "AI 研发中文化与效能驾驶舱",
      subtitle: "面向中文团队的深度本地化适配与实时效能观测工具链",
      accent: "#9B8AFB",
      featured: false,
      logoImg: "./assets/ag-logo.png",
      deliverables: ["全链路中文适配", "实时效能驾驶舱", "自动化守护机制"],
      metrics: [
        { k: "部署体验", v: "轻量化直装" },
        { k: "核心价值", v: "汉化 + 可观测" },
        { k: "运行保障", v: "稳定自动守护" },
      ],
      overview:
        "工欲善其事，必先利其器。通过深度中文适配与上下文效能可视化面板，打造高可控的 AI 辅助研发环境，直接赋能全栈商业产品快速交付。",
      briefHighlights: [
        "全链路中文体验：消除语言摩擦，让团队更专注于业务架构与产品创意本身。",
        "效能透明可控：实时掌握 AI 协作上下文与资源占用状态，科学控本提效。",
        "稳定持久运行：支持一键部署与无损维护，为持续高频产品迭代提供坚实底座。",
      ],
      valuePromise: "赋能团队建立高效、可控、标准化的 AI 原生产品研发工作流。",
      mockUI: {
        header: "AI Cockpit · 效能驾驶舱",
        badge: "中文已激活",
        rows: [
          { label: "会话上下文健康度", status: "实时可视化监控", tone: "ok" },
          { label: "全界面本地化引擎", status: "流畅中文体验", tone: "info" },
          { label: "工作流稳定守护", status: "无损运行中", tone: "warn" },
        ],
      },
    },
  ],

  aiCapabilities: [
    {
      id: "cap-radar",
      tag: "CAPABILITY 01",
      title: "智能语义预警与多端联动",
      desc: "从日常自然语言沟通中实时识别高优先级事件，自动触发管理端提醒与线下大屏联动，彻底消除人工漏看与沟通断点。",
      appliedIn: ["智托云 AI 托育", "青芽食育平台"],
      outcomes: [
        "关键意图毫秒级识别与高亮提醒",
        "线上手机端与线下大屏状态实时闭环",
        "大幅降低高并发高峰期的人为疏漏风险",
      ],
    },
    {
      id: "cap-voice",
      tag: "CAPABILITY 02",
      title: "多模态交互与语音一键成稿",
      desc: "支持语音、文字与图文自然输入，把碎片化口述一键转化为标准化业务台账、跨部门联动建议与高情商客户汇报。",
      appliedIn: ["雅集康养 OS", "智医通 AI 导诊"],
      outcomes: [
        "解放一线人员 60%+ 的重复录入时间",
        "输出结构化摘要与高温度客户沟通文案",
        "兼顾长者与家长的极简无障碍操作体验",
      ],
    },
    {
      id: "cap-privacy",
      tag: "CAPABILITY 03",
      title: "隐私优先与角色权限脱敏",
      desc: "面向大健康与高净值服务场景构建严密数据防线：敏感信息自动脱敏，不同岗位按需可见，公共大屏零个人隐私暴露。",
      appliedIn: ["雅集康养 OS", "智托云 AI", "青芽食育"],
      outcomes: [
        "多角色权限物理隔离，业务与财务互不越权",
        "高敏感场景支持隐私脱敏与本地优先策略",
        "线下展示既显科技专业度又严守合规底线",
      ],
    },
    {
      id: "cap-safety",
      tag: "CAPABILITY 04",
      title: "行业合规与安全红线守护",
      desc: "将垂直行业法律法规与生命安全红线内嵌于产品底层，确保 AI 赋能始终运行在安全、稳健、可信赖的商业边界之内。",
      appliedIn: ["智医通 AI 导诊", "青芽食育", "智托云 AI"],
      outcomes: [
        "医疗导诊高危场景主动拦截与急救强引导",
        "食育领域严格锁定非医疗生活化边界",
        "防误发保护与操作留痕，降低机构运营风险",
      ],
    },
  ],

  deliveryMatrix: [
    {
      step: "01",
      title: "战略洞察与产品定义",
      items: ["垂直行业痛点拆解", "核心产品架构规划", "差异化体验设计"],
    },
    {
      step: "02",
      title: "全端研发与 AI 落地",
      items: ["微信小程序 / H5 网页", "Android 客户端打包", "门店智显大屏定制"],
    },
    {
      step: "03",
      title: "商业闭环与合规护航",
      items: ["轻资产定价与盈利模型", "标准商业合作框架", "隐私与行业红线设计"],
    },
    {
      step: "04",
      title: "品牌包装与高管路演",
      items: ["招商/立项高定 PPT", "品牌视觉与物料规范", "实机演示与传播支持"],
    },
  ],
};
