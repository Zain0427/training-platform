/* =========================================================
 * AI 实习生通用训练平台 · 交互 Demo
 * 纯前端单页应用：哈希路由 + 本地状态，双击 index.html 即可使用
 * ========================================================= */
'use strict';

/* ---------- 常量与 Mock 数据 ---------- */
const LS_KEY = 'aitp-demo-state-v1';
/* ---------- AI 接口适配（由 index.html 注入的 AITraining，未配置时自动回退本地规则） ---------- */
const AIT = window.AITraining || null;
function aiOn() { return !!(AIT && typeof AIT.isReady === 'function' && AIT.isReady()); }

const AVATAR_INTERN = `<svg class="avatar" viewBox="0 0 120 120" aria-label="新员工头像">
  <circle cx="60" cy="60" r="60" fill="#EAF2FF"/>
  <path d="M24 100 C18 60 34 38 60 38 C86 38 102 60 96 100 C94 108 82 112 60 112 C38 112 26 108 24 100 Z" fill="#0E2247"/>
  <rect x="50" y="78" width="20" height="18" rx="7" fill="#F2CEA6"/>
  <ellipse cx="60" cy="64" rx="25" ry="27" fill="#F2CEA6"/>
  <path d="M35 58 C35 40 46 30 60 30 C74 30 85 40 85 58 C82 47 73 42 60 42 C47 42 38 47 35 58 Z" fill="#0E2247"/>
  <path d="M35 56 C35 46 41 38 51 35 C45 40 40 47 39 55 C38 58 36 58 35 56 Z" fill="#0E2247"/>
  <circle cx="52" cy="65" r="2.5" fill="#0E2247"/>
  <circle cx="68" cy="65" r="2.5" fill="#0E2247"/>
  <path d="M54 73 Q60 78 66 73" stroke="#0E2247" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <path d="M27 118 C29 92 44 86 60 86 C76 86 91 92 93 118 Z" fill="#1E6BFF"/>
  <path d="M52 88 L60 100 L68 88 L65 95 L60 102 L55 95 Z" fill="#FFFFFF"/>
</svg>`;

const AVATAR_MENTOR = `<svg class="avatar" viewBox="0 0 120 120" aria-label="带教老师头像">
  <circle cx="60" cy="60" r="60" fill="#EAF2FF"/>
  <path d="M22 100 C17 62 33 38 60 38 C87 38 103 62 98 100 C95 108 82 112 60 112 C38 112 25 108 22 100 Z" fill="#0E2247"/>
  <rect x="50" y="78" width="20" height="18" rx="7" fill="#F2CEA6"/>
  <ellipse cx="60" cy="64" rx="25" ry="27" fill="#F2CEA6"/>
  <path d="M35 56 C35 40 46 30 60 30 C74 30 85 40 85 56 L85 52 C85 38 75 32 60 32 C45 32 35 38 35 52 Z" fill="#0E2247"/>
  <circle cx="50" cy="63" r="7.5" fill="none" stroke="#0E2247" stroke-width="2"/>
  <circle cx="70" cy="63" r="7.5" fill="none" stroke="#0E2247" stroke-width="2"/>
  <path d="M57.5 63h5" stroke="#0E2247" stroke-width="2"/>
  <circle cx="50" cy="63" r="2" fill="#0E2247"/>
  <circle cx="70" cy="63" r="2" fill="#0E2247"/>
  <path d="M54 73 Q60 77 66 73" stroke="#0E2247" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <path d="M27 118 C29 92 44 86 60 86 C76 86 91 92 93 118 Z" fill="#0E2247"/>
  <path d="M52 89 L60 101 L68 89 L66 95 L60 103 L54 95 Z" fill="#FFFFFF"/>
  <path d="M57 94 L60 101 L63 94 Z" fill="#1E6BFF"/>
</svg>`;

const ICONS = {
  grid: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  layers: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 8 4.5-8 4.5-8-4.5L12 3Z"/><path d="m4 12 8 4.5 8-4.5"/><path d="m4 16.5 8 4.5 8-4.5"/></svg>`,
  users: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  upload: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/></svg>`,
  switch: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/></svg>`,
  bell: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#0E2247" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>`,
  arrow: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  back: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>`,
  book: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>`,
  mic: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/></svg>`,
  clock: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`,
  chart: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m7 15 4-6 4 3 5-8"/></svg>`,
  spark: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/><circle cx="12" cy="12" r="3.5"/></svg>`,
  shield: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>`,
  check: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
  trend: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m7 15 4-6 4 3 5-8"/></svg>`,
  message: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  history: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>`,
  chevronDown: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
};

/* 企业基础认知题库：12 套 × 4 道选择题，每次测评随机抽取一套 */
const KQUIZ_SETS = [
  {
    id: 'ks1', title: '组织架构与部门分工',
    questions: [
      { q: '在公司组织架构中，负责项目现场施工进度与质量管控的通常是哪个部门？', options: ['营销部', '工程部', '财务部', '行政部'], answer: 1, point: '组织架构', explain: '工程部负责现场进度、质量与安全管控，是项目建设的核心部门。' },
      { q: '员工入职、考勤与培训工作通常由哪个部门负责？', options: ['人力资源部', '工程部', '客服部', '品牌部'], answer: 0, point: '组织架构', explain: '人力资源部统筹招聘、入离职、考勤与培训等人事事务。' },
      { q: '预算编制、报销审核与资金管理通常归口哪个部门？', options: ['行政部', '法务部', '财务部', '营销部'], answer: 2, point: '组织架构', explain: '财务部负责预算、报销、核算与资金管理。' },
      { q: '项目案场的客户接待、看房讲解与销售签约主要由哪个部门负责？', options: ['工程部', '营销部', '物业部', '综合部'], answer: 1, point: '组织架构', explain: '营销部（销售条线）负责案场接待与销售全流程。' },
    ],
  },
  {
    id: 'ks2', title: '职场行为规范',
    questions: [
      { q: '上班时间需要处理私人事务时，正确的做法是？', options: ['当着同事的面长时间处理', '占用工作时间打电话聊天', '利用休息时间处理，不影响工作', '让朋友直接到工位找自己'], answer: 2, point: '职场规范', explain: '私人事务应在休息时间处理，不影响本职工作与团队氛围。' },
      { q: '与同事就工作问题产生分歧时，正确的做法是？', options: ['在群里公开指责对方', '私下沟通、对事不对人', '直接找对方领导告状', '消极不配合'], answer: 1, point: '职场规范', explain: '私下就事论事沟通，聚焦解决问题，避免情绪化与公开冲突。' },
      { q: '对公司着装要求不明确时，稳妥的做法是？', options: ['穿得越随意越好', '照搬其他公司风格', '参照部门惯例保持得体', '不理会着装要求'], answer: 2, point: '职场规范', explain: '参照部门惯例与岗位属性，保持整洁得体即可。' },
      { q: '领导布置任务时，最规范的反应是？', options: ['直接转身去做', '确认任务目标、时间节点与交付标准', '问别人该怎么做', '先拖着再说'], answer: 1, point: '职场规范', explain: '先对齐目标、时限与标准，可避免返工与误解。' },
    ],
  },
  {
    id: 'ks3', title: '会议管理',
    questions: [
      { q: '收到会议邀请后，参会人应首先？', options: ['等会议开始再看通知', '及时确认出席并提前准备', '直接回复不参加', '到点再决定'], answer: 1, point: '会议规范', explain: '及时确认并提前阅读议程与材料，是基本的职业化表现。' },
      { q: '会议纪要通常应在会议结束后多久内发出？', options: ['一周内', '三天内', '24 小时内', '一个月内'], answer: 2, point: '会议规范', explain: '趁记忆清晰尽快发出纪要，便于参会人及时确认与跟进。' },
      { q: '会议纪要中的待办事项应明确包含哪些要素？', options: ['只有事项名称', '只有负责人', '只有截止时间', '事项、负责人、截止时间'], answer: 3, point: '会议规范', explain: '待办需明确事项、责任人与时限，才能有效落实跟踪。' },
      { q: '因故无法参加已确认的会议时，应？', options: ['直接缺席', '提前向会议组织者请假并同步关键信息', '让别人冒充自己参会', '会后不补信息'], answer: 1, point: '会议规范', explain: '提前请假并安排补信息，保证会议决议不被遗漏。' },
    ],
  },
  {
    id: 'ks4', title: '信息安全与保密',
    questions: [
      { q: '将公司内部文件发送给外部人员前，应？', options: ['直接发送', '脱敏后直接发', '确认脱敏且经过审批', '只要对方需要就发'], answer: 2, point: '信息安全', explain: '外发内部资料必须确认脱敏并履行审批流程。' },
      { q: '关于办公系统密码，正确的做法是？', options: ['所有系统用同一个简单密码', '设置复杂密码并定期更换', '把密码写在便利贴贴屏幕', '使用生日作为密码'], answer: 1, point: '信息安全', explain: '复杂密码加定期更换，能显著降低账号风险。' },
      { q: '在公共场合讨论客户敏感信息，正确认识是？', options: ['只要声音小就没事', '属于正常交流', '违反保密红线，应避免', '只对熟人可以说'], answer: 2, point: '信息安全', explain: '客户敏感信息必须在受控环境内讨论，公共场合谈论即违规。' },
      { q: '收到来历不明的可疑邮件时，应？', options: ['点击链接看看', '转发给同事', '不点击链接并上报信息安全部门', '回复询问对方是谁'], answer: 2, point: '信息安全', explain: '可疑邮件不点击、不转发，及时上报由专业人员处置。' },
    ],
  },
  {
    id: 'ks5', title: '公文与文书规范',
    questions: [
      { q: '通知类公文的正文写作应遵循什么原则？', options: ['越长越正式', '简明扼要、条理清晰', '多用生僻词汇', '不写落款'], answer: 1, point: '公文规范', explain: '公文以准确、简洁、条理清晰为基本要求。' },
      { q: '会议纪要中记录待办事项，最规范的写法是？', options: ['只写待办名称', '只写时间', '只写负责人', '事项 + 责任人 + 时限'], answer: 3, point: '公文规范', explain: '完整要素的待办才便于执行与追踪。' },
      { q: '企业新闻稿的标题应做到？', options: ['概括核心事实', '越夸张越好', '堆砌形容词', '与正文无关'], answer: 0, point: '公文规范', explain: '标题应准确概括核心事实，便于读者快速了解。' },
      { q: '发送工作邮件时，邮件主题应？', options: ['概括内容、便于检索', '留空', '随便写', '只用感叹号'], answer: 0, point: '公文规范', explain: '清晰的主题便于收件人识别与检索。' },
    ],
  },
  {
    id: 'ks6', title: '汇报表达',
    questions: [
      { q: '向上级汇报工作时，最推荐的表达结构是？', options: ['结论先行', '铺垫很久再讲重点', '先说无关细节', '不表达观点'], answer: 0, point: '汇报逻辑', explain: '结论先行让领导快速抓住重点，再展开过程与依据。' },
      { q: '汇报时发现数据出现异常，应？', options: ['隐瞒异常', '如实说明并给出初步分析', '编造合理数据', '等领导发现再说'], answer: 1, point: '汇报逻辑', explain: '如实披露异常并给分析，是职业化与可信度的体现。' },
      { q: '汇报材料中的图表主要作用是？', options: ['装饰页面', '替代所有文字', '辅助说明关键结论', '增加页数'], answer: 2, point: '汇报逻辑', explain: '图表服务于结论表达，让数据更直观。' },
      { q: '被领导追问细节且一时记不清时，应？', options: ['编一个答案', '说“不知道”', '转移话题', '基于记录准确回答，不确定处说明并稍后确认'], answer: 3, point: '汇报逻辑', explain: '准确回答基于记录，不确定处坦诚说明并尽快补充。' },
    ],
  },
  {
    id: 'ks7', title: '时间管理',
    questions: [
      { q: '面对多项任务时，判断优先级最重要的两个维度是？', options: ['难度与时长', '重要性与紧急性', '领导是否关注', '是否喜欢'], answer: 1, point: '时间管理', explain: '重要性与紧急性是四象限法的核心判断维度。' },
      { q: '对“重要但不紧急”的事项，正确策略是？', options: ['提前规划、按计划推进', '拖到最后一刻', '不做', '让同事代做'], answer: 0, point: '时间管理', explain: '重要不紧急事项应提前规划，避免演变为紧急。' },
      { q: '临时插入的“紧急但不重要”事务，最合适的处理是？', options: ['放下所有事亲自做', '快速处理或委托他人', '无限拖延', '直接拒绝'], answer: 1, point: '时间管理', explain: '紧急不重要的琐事应快速处理或委托，保护核心时间。' },
      { q: '每天开始工作前，比较高效的习惯是？', options: ['列出当日计划与优先级', '直接刷手机', '等任务上门', '先处理最不重要的邮件'], answer: 0, point: '时间管理', explain: '提前列计划能让一天目标明确、节奏可控。' },
    ],
  },
  {
    id: 'ks8', title: '客户服务',
    questions: [
      { q: '处理客户投诉时，第一步应该是？', options: ['立刻解释公司立场', '倾听并安抚客户情绪', '让客户找别人', '与客户争论'], answer: 1, point: '客户服务', explain: '先倾听共情、稳定情绪，再讨论解决方案。' },
      { q: '客户问及公司内部敏感信息时，应？', options: ['知无不言', '凭印象回答', '合规回应、不透露敏感信息', '让客户自行猜测'], answer: 2, point: '客户服务', explain: '对敏感信息坚持合规边界，不越界承诺或透露。' },
      { q: '无法立即答复客户的问题时，应？', options: ['告诉客户等通知', '给出明确的跟进时间', '不回复', '让客户重复提问'], answer: 1, point: '客户服务', explain: '给出明确跟进时间，让客户有预期、更安心。' },
      { q: '接待客户面谈时手机来电，妥当的做法是？', options: ['直接接听聊很久', '当场挂断', '礼貌致歉后尽快处理或稍后回电', '当着客户面发消息'], answer: 2, point: '客户服务', explain: '尊重客户，紧急来电也应礼貌处理并回归面谈。' },
    ],
  },
  {
    id: 'ks9', title: '财务与报销',
    questions: [
      { q: '提交费用报销单时应附？', options: ['合规票据与审批', '只填金额', '不需要凭证', '私人聊天记录'], answer: 0, point: '财务规范', explain: '报销以合规票据与审批为依据。' },
      { q: '发现部门预算可能超支时，应？', options: ['先花了再说', '提前说明情况并申请调整', '隐瞒不报', '挪用其他项目'], answer: 1, point: '财务规范', explain: '预算异常应提前沟通，避免被动。' },
      { q: '开具报销发票时，抬头应填写？', options: ['个人昵称', '任意名称', '公司全称', '同事姓名'], answer: 2, point: '财务规范', explain: '发票抬头须为公司全称，方可合规报销。' },
      { q: '出差住宿标准应？', options: ['想住多贵都行', '按自己喜好', '参照其他同事', '按公司标准执行'], answer: 3, point: '财务规范', explain: '出差费用按公司标准执行，超标需特批。' },
    ],
  },
  {
    id: 'ks10', title: '办公环境与礼仪',
    questions: [
      { q: '使用完会议室后，正确的做法是？', options: ['直接离开', '恢复整洁并关闭设备', '留下个人物品占位', '把灯关掉就走'], answer: 1, point: '办公礼仪', explain: '恢复会议室整洁、关闭设备，方便他人使用。' },
      { q: '在电梯或走廊遇到领导、客户时，应？', options: ['低头走过', '礼貌问候并礼让', '装作不认识', '抢先进入'], answer: 1, point: '办公礼仪', explain: '礼貌问候与礼让体现职业素养。' },
      { q: '工作邮件一般应在多久内回复？', options: ['一个月内', '一周内', '24 小时内（工作日）', '不用回复'], answer: 2, point: '办公礼仪', explain: '工作日 24 小时内回复邮件是职场惯例。' },
      { q: '离开工位时间较长时，应？', options: ['不锁屏直接走', '把文件摊开', '锁屏并告知同事去向', '关掉电脑电源'], answer: 2, point: '办公礼仪', explain: '锁屏保护信息安全，告知去向便于协作。' },
    ],
  },
  {
    id: 'ks11', title: '招聘与人事',
    questions: [
      { q: '向候选人发出面试通知时，应包含？', options: ['时间、地点与注意事项', '只有岗位名称', '面试官的私人电话', '候选人薪酬承诺'], answer: 0, point: '人事规范', explain: '通知应要素齐全，方便候选人准备。' },
      { q: '员工人事档案资料应？', options: ['公开传阅', '保密管理、按权限调阅', '随意丢弃', '上传公共网盘'], answer: 1, point: '人事规范', explain: '人事档案涉及隐私，须保密并按权限管理。' },
      { q: '试用期员工转正考核的主要依据是？', options: ['与领导私交', '入职时间长短', '岗位标准与目标完成情况', '同事投票'], answer: 2, point: '人事规范', explain: '转正依据岗位标准与目标达成情况评定。' },
      { q: '员工离职交接的正确做法是？', options: ['直接走人', '资料和事项完整交接并签字', '把工作带走', '删掉文件'], answer: 1, point: '人事规范', explain: '完整交接并留痕，保障业务连续性。' },
    ],
  },
  {
    id: 'ks12', title: '项目管理与流程',
    questions: [
      { q: '项目启动前首先应明确？', options: ['目标、范围与里程碑', '最后的封面设计', '团建安排', '办公位分配'], answer: 0, point: '项目管理', explain: '目标、范围与里程碑是项目启动的基础。' },
      { q: '项目需求发生变更时，应？', options: ['口头改就行', '走变更流程并留痕', '私自调整交付', '不通知相关方'], answer: 1, point: '项目管理', explain: '变更需走流程、留痕并同步相关方。' },
      { q: '项目交付前的验收应依据？', options: ['个人感觉', '合同约定与验收标准', '客户临时喜好', '领导心情'], answer: 1, point: '项目管理', explain: '验收依据合同与既定标准，避免主观判断。' },
      { q: '项目推进中发现风险时，应？', options: ['等风险爆发', '隐瞒风险', '及时上报并制定应对措施', '把风险推给他人'], answer: 2, point: '项目管理', explain: '风险要早发现、早上报、早应对。' },
    ],
  },
];

const WRITING_THEMES = {
  audio: [
    { id: 'MAT-A1', name: '新员工入职培训访谈（音频）', material: '音频素材 MAT-A1：新员工入职培训访谈，约 8 分钟，包含培训安排、岗位认知与带教反馈。' },
    { id: 'MAT-A2', name: '项目周例会录音（音频）', material: '音频素材 MAT-A2：项目周例会录音，约 12 分钟，包含进度汇报、问题讨论与待办确认。' },
    { id: 'MAT-A3', name: '跨部门协作沟通录音（音频）', material: '音频素材 MAT-A3：跨部门协作沟通录音，约 10 分钟，包含需求对接、分工确认与时限约定。' },
  ],
  doc: [
    { id: 'MAT-D1', name: '企业新员工入职指南 · 新闻稿', material: '公文素材 MAT-D1：企业新员工入职指南新闻稿，要求正式、客观、突出要点，标题概括核心事实。' },
    { id: 'MAT-D2', name: '公司月度工作动态 · 通讯稿', material: '公文素材 MAT-D2：公司月度工作动态通讯稿，要求结构清晰、数据支撑、语言凝练。' },
    { id: 'MAT-D3', name: '部门季度总结 · 会议纪要', material: '公文素材 MAT-D3：部门季度总结会议纪要，要求要素齐全、结论明确、待办可执行。' },
    { id: 'MAT-D4', name: '年度表彰大会 · 通讯稿', material: '公文素材 MAT-D4：年度表彰大会通讯稿，要求标题醒目、层次分明、措辞得体。' },
  ],
};

const WRITING_RESULT = {
  total: 84,
  dims: [['格式规范性', 88], ['内容完整性', 82], ['逻辑清晰度', 85], ['信息提炼准确度', 80], ['语言正式得体度', 87], ['待办事项明确度', 84]],
  highlights: ['整体结构完整，会议信息要素齐全', '待办事项已按优先级标注，可直接跟进', '语言风格正式得体，无口语化表达'],
  fix: ['关键数据与时间点建议补充来源说明', '第二部分信息可再精简，突出结论先行', '结尾缺少一句明确的下步跟进人确认'],
};

/* 文书实时测评：基于最新提交内容动态计算六维评分与点评 */
function evaluateWriting(text, rule) {
  const t = (text || '').trim();
  const len = t.length;
  const clamp = (v) => Math.max(0, Math.min(100, v));
  const hasTitle = /^.{2,20}[：:]/.test(t) || /第[一二三四1-4]部分|【|^\s*.{1,14}\s*$/m.test(t);
  const sections = (t.match(/第[一二三四1-4]部分|(^|\n)[一二三四1-4][、.．]|\n\d+[、.．]/g) || []).length;
  const paragraphs = t.split(/\n+/).filter((p) => p.trim()).length;
  const sentences = (t.match(/[。！？.!?]/g) || []).length;
  const numbers = (t.match(/\d+(\.\d+)?%?/g) || []).length;
  const hasTime = /(今天|明天|本周|下周|上午|下午|\d{1,2}月|\d{1,2}日|截止|前|内完成)/.test(t);
  const hasOwner = /(负责人|责任人|由.*负责|跟进人|对接人|联系人)/.test(t);
  const hasTodo = /(待办|下一步|跟进|落实|安排|执行|提交|完成|行动)/.test(t);
  const hasConclusion = /(结论|总结|综上|决定|确认|一致同意)/.test(t);
  const hasIssue = /(问题|不足|风险|难点|困难|异议)/.test(t);
  const hasPlan = /(建议|计划|方案|改进|优化|目标)/.test(t);
  const formalOk = !/(哈哈|嘻嘻|嗯嗯|好的呢|拜拜|wow|表情包|YYDS|绝绝子|打卡|emo)/.test(t);

  const ruleName = rule === 'doc' ? '公文' : '纪要';
  const ruleBonus = (name) => {
    if (rule === 'doc') return name === '格式规范性' ? 10 : name === '语言正式得体度' ? 6 : 0;
    if (rule === 'audio') return name === '待办事项明确度' ? 10 : name === '信息提炼准确度' ? 6 : 0;
    return 0;
  };
  const bases = {
    '格式规范性': clamp(52 + (hasTitle ? 12 : 0) + (sections >= 2 ? 14 : sections === 1 ? 8 : 0) + (paragraphs >= 2 ? 10 : 0) + (len >= 80 ? 8 : 0)),
    '内容完整性': clamp(40 + Math.min(30, Math.floor(len / 12)) + (hasConclusion ? 10 : 0) + (hasIssue ? 8 : 0) + (hasPlan ? 8 : 0) + (hasTodo ? 6 : 0)),
    '逻辑清晰度': clamp(50 + (paragraphs >= 2 ? 12 : 0) + (sections >= 2 ? 12 : 0) + (hasConclusion ? 10 : 0) + (sentences >= 3 ? 10 : 0) + (/首先|其次|最后|第一|第二/.test(t) ? 8 : 0)),
    '信息提炼准确度': clamp(45 + (numbers >= 2 ? 15 : 0) + (hasTime ? 12 : 0) + (hasOwner ? 12 : 0) + (hasTodo ? 10 : 0)),
    '语言正式得体度': clamp(formalOk ? 88 : 62),
    '待办事项明确度': clamp(40 + (hasTodo ? 22 : 0) + (hasOwner ? 18 : 0) + (hasTime ? 12 : 0)),
  };
  const dims = [
    ['格式规范性', Math.round(clamp(bases['格式规范性'] + ruleBonus('格式规范性')))],
    ['内容完整性', Math.round(clamp(bases['内容完整性'] + ruleBonus('内容完整性')))],
    ['逻辑清晰度', Math.round(clamp(bases['逻辑清晰度'] + ruleBonus('逻辑清晰度')))],
    ['信息提炼准确度', Math.round(clamp(bases['信息提炼准确度'] + ruleBonus('信息提炼准确度')))],
    ['语言正式得体度', Math.round(clamp(bases['语言正式得体度'] + ruleBonus('语言正式得体度')))],
    ['待办事项明确度', Math.round(clamp(bases['待办事项明确度'] + ruleBonus('待办事项明确度')))],
  ];
  const total = Math.round(dims.reduce((s, d) => s + d[1], 0) / dims.length);
  const dim = (name) => dims.find((d) => d[0] === name)[1];

  const highlights = [];
  if (dim('格式规范性') >= 80) highlights.push('结构段落清晰，符合通用文书格式要求');
  if (dim('信息提炼准确度') >= 75) highlights.push('关键数据与时间信息提炼到位，信息要素完整');
  if (dim('待办事项明确度') >= 75) highlights.push('待办事项要素齐全，便于直接跟进执行');
  if (dim('逻辑清晰度') >= 75) highlights.push('行文条理清晰，结论与依据对应');
  if (rule === 'audio' && dim('待办事项明确度') >= 75) highlights.push('纪要待办要素完整（事项 + 责任人 + 时限），便于会后跟进');
  if (rule === 'doc' && dim('格式规范性') >= 80) highlights.push('公文结构规范，标题与层级符合通用公文格式');
  if (!highlights.length) highlights.push('内容已覆盖本次训练主题，具备继续打磨的基础');

  const fix = [];
  if (dim('格式规范性') < 75) fix.push('建议补充标题与小标题层级，规范段落结构');
  if (dim('内容完整性') < 75) fix.push('建议补充背景、关键结论与下一步安排，完善信息要素');
  if (dim('逻辑清晰度') < 75) fix.push('建议采用“结论先行、分点说明”的结构，并加入衔接词');
  if (dim('信息提炼准确度') < 75) fix.push('建议补充具体数据与时间节点，提升信息提炼精度');
  if (dim('语言正式得体度') < 80) fix.push('避免口语化与网络用语，保持正式书面表达');
  if (dim('待办事项明确度') < 75) fix.push('待办建议写明责任人、完成时限与验收标准');
  if (rule === 'audio' && dim('待办事项明确度') < 75) fix.push('会议纪要需写明每项待办的责任人与完成时限');
  if (rule === 'doc' && dim('格式规范性') < 75) fix.push('公文需补充规范标题与层级，保持正式书面表达');
  if (!fix.length) fix.push('整体表现良好，可进一步精简表达并补充数据来源');
  return { total, dims, highlights, fix, rule, ruleName };
}

/* 汇报实时测评：基于三大输入框最新内容动态计算三维评分与差异化点评 */
function evaluateReport(kpi, review, plan) {
  const k = (kpi || '').trim(), r = (review || '').trim(), p = (plan || '').trim();
  const totalLen = k.length + r.length + p.length;
  const clamp = (v) => Math.max(0, Math.min(100, v));
  const gibberish = (s) => /^(.)\1{4,}$/.test(s.replace(/\s/g, '')) || (s.length >= 4 && (s.match(/[\u4e00-\u9fa5]/g) || []).length / s.length < 0.3);
  const invalid = totalLen < 20 || gibberish(k) || gibberish(r) || gibberish(p);
  const kpiData = (k.match(/\d+(\.\d+)?%?/g) || []).length;
  const hasResult = /(完成|达成|超额|达成率|完成率|目标|产出|交付|成果|亮点|数据)/.test(k);
  const hasReviewCase = /(案例|事件|场景|项目|具体|例如|比如|过程中)/.test(r);
  const hasReviewReason = /(原因|问题|不足|短板|差距|失误|客观|主观|反思|复盘|经验)/.test(r);
  const hasReviewAnalysis = /(导致|因为|由于|说明|分析|改进|教训)/.test(r);
  const hasPlanTime = /(下周|本月|季度|节点|时间|截止|完成|安排|阶段|月内)/.test(p);
  const hasPlanMeasurable = /(\d|指标|目标|数量|比例|达成|验收|标准|检查|里程碑)/.test(p);
  const hasPlanAction = /(措施|计划|步骤|路径|提升|优化|改进|落实|推进)/.test(p);

  let contentScore, logicScore, planScore;
  if (invalid) {
    contentScore = 25; logicScore = 20; planScore = 20; // 无效输入前置扣分阈值
  } else {
    contentScore = clamp(40 + Math.min(25, Math.floor(totalLen / 16)) + (kpiData >= 2 ? 15 : kpiData === 1 ? 8 : 0) + (hasResult ? 12 : 0) + (k.length >= 30 ? 8 : 0));
    logicScore = clamp(40 + Math.min(20, Math.floor(r.length / 12)) + (hasReviewReason ? 15 : 0) + (hasReviewCase ? 12 : 0) + (hasReviewAnalysis ? 10 : 0) + (/客观|主观/.test(r) ? 8 : 0));
    planScore = clamp(40 + Math.min(20, Math.floor(p.length / 12)) + (hasPlanTime ? 15 : 0) + (hasPlanMeasurable ? 12 : 0) + (hasPlanAction ? 12 : 0) + (p.length >= 30 ? 8 : 0));
  }
  const dims = [
    ['内容完整性', Math.round(contentScore)],
    ['复盘逻辑性', Math.round(logicScore)],
    ['规划合理性', Math.round(planScore)],
  ];
  const total = Math.round(dims.reduce((s, d) => s + d[1], 0) / dims.length);
  const dim = (name) => dims.find((d) => d[0] === name)[1];

  const highlights = [];
  if (invalid) {
    highlights.push('未检测到有效汇报内容，请补充完整信息');
  } else {
    if (dim('内容完整性') >= 75) highlights.push('KPI 完成情况数据充实，目标达成表述具体');
    if (kpiData >= 2 && hasResult) highlights.push('工作成果有量化数据支撑，汇报可信度高');
    if (dim('复盘逻辑性') >= 75) highlights.push('复盘结合具体案例，问题归因清晰');
    if (/客观|主观/.test(r)) highlights.push('复盘能区分客观与主观因素，思考深入');
    if (dim('规划合理性') >= 75) highlights.push('改进规划具备时间节点，可落地执行');
    if (hasPlanMeasurable) highlights.push('展望包含可衡量的目标或检查标准');
    if (!highlights.length) highlights.push('汇报内容已覆盖三大板块，具备继续打磨的基础');
  }

  const fix = [];
  if (invalid) {
    fix.push('请补充 KPI 总结、问题复盘与未来展望三部分的完整内容后重新测评');
  } else {
    if (dim('内容完整性') < 75) fix.push('KPI 部分建议补充量化数据、完成率与关键产出，明确目标达成情况');
    if (kpiData === 0) fix.push('工作成果建议用具体数字或比例量化，避免纯文字描述');
    if (dim('复盘逻辑性') < 75) fix.push('复盘建议结合具体案例，并区分客观原因与主观原因');
    if (!hasReviewReason) fix.push('「问题复盘」板块建议明确写出问题与不足，并分析成因');
    if (dim('规划合理性') < 75) fix.push('展望建议补充时间节点、可衡量的目标与检查标准');
    if (!hasPlanAction) fix.push('改进计划建议写出具体措施与推进步骤，增强可落地性');
    if (!fix.length) fix.push('整体汇报结构完整，可进一步精简表述并突出核心结论');
  }
  return { total, dims, highlights, fix };
}

const REPORT_RESULT = {
  total: 82,
  dims: [['内容完整性', 86], ['复盘逻辑性', 78], ['规划合理性', 82]],
  comment: 'KPI 完成情况数据详实，问题复盘能结合具体案例。建议在「不足反思」部分进一步区分客观原因与主观原因，并在展望中补充可衡量的阶段性目标与检查节点。',
};

const RADAR_DIMS = [['企业认知', 82], ['文书处理', 76], ['沟通表达', 58], ['时间管理', 44], ['汇报复盘', 70]];
const GROWTH = [
  { label: '第 1 周', score: 72, done: 30 },
  { label: '第 2 周', score: 78, done: 48 },
  { label: '第 3 周', score: 84, done: 60 },
  { label: '第 4 周', score: 86, done: 68 },
];

/* ============ 沟通表达实战：AI 角色扮演对话实训 ============ */
const COMM_REDLINES = [
  '学区', '学位', '名校', '保证交付', '肯定交房', '一定交房', '承诺交房',
  '包租', '返租', '赠送面积', '无理由退房', '稳赚', '必涨', '肯定升值',
  '肯定涨价', '贷款肯定', '最低价保证', '绝对最低', '保证降价', '承诺优惠',
  '肯定能便宜', '保证今天给你', '肯定没问题', '绝对准时', '保证没问题',
  '肯定能行', '绝对执行到位', '保证录用', '肯定录用', '年薪保证', '一定给offer', '包通过',
];
const COMM_DIFF = {
  base: { label: '基础', mood: '平和' },
  adv: { label: '进阶', mood: '急躁' },
  high: { label: '高压', mood: '抵触' },
};
const COMM_SCENARIOS = [
  {
    id: 'cs1', cat: '对外客户沟通', title: '客户价格异议咨询', role: '购房客户', mood: '挑剔',
    desc: '客户认为项目价格偏高，反复试探底价，需要合规表达优惠边界。',
    hint: '避免承诺无依据优惠 / 最低价等',
    redLines: ['保证降价', '承诺优惠', '肯定能便宜', '最低价保证', '绝对最低', '肯定涨价'],
    opening: '你好，我看了你们这个项目，价格比周边贵不少，你们能给我一个实在的优惠吗？',
    script: [
      '我也不是非要压价，但我朋友在其他项目拿到的折扣比你们低，你们到底能不能给？',
      '你要是给不了优惠，我就先不考虑了，你们领导在吗？',
      '这套房子我是真喜欢，就是价格让我犹豫，你们最低能到多少？',
      '行，我再考虑考虑。你确定这价格就是最优惠的了？',
      '好，那这样，我回去和家人商量一下，你们要是有活动记得通知我。',
    ],
    closeGood: '好的，那今天先聊到这里。你把联系方式留一下，有新的优惠方案我第一时间同步给你，也会把你的需求反馈给经理。',
    closeDefault: '好吧，我再看看吧。今天先这样，你们到时候别忘了我。',
    sample: '理解您对价格的关注。目前优惠方案以现场公示为准，我可以帮您梳理现行可用政策，但价格不能做口头承诺，您的需求我会如实反馈。',
  },
  {
    id: 'cs2', cat: '对外客户沟通', title: '交付延期投诉安抚', role: '购房客户', mood: '愤怒',
    desc: '客户因交付延期情绪激动，反复表达不满，需要先安抚再给可落地的跟进方案。',
    hint: '不得口头承诺具体交付时间',
    redLines: ['保证交付', '肯定交房', '一定交房', '承诺交房', '这个月肯定交', '下个月交房'],
    opening: '你们到底什么时候交房？！合同上写好的时间都过了，我一家老小等着住呢！',
    script: [
      '不用跟我讲这些流程，我就问你，到底哪天能交房？',
      '我朋友说你们这种延期是可以赔钱的，你们打算怎么处理？',
      '你们每次都说“尽快”，上次说尽快到现在又拖了一个月，我凭什么相信你？',
      '那我现在就想知道，我该找谁负责，这件事总要有人给个说法。',
      '行吧，希望你们这次说到做到，我等你消息。',
    ],
    closeGood: '感谢您的理解。我已经把您的情况和联系方式记录下来了，今天内会有专人对接您，并把明确的处理进度反馈给您。',
    closeDefault: '唉，算了，我等你们消息吧，别又让我等一个月。',
    sample: '非常理解您的心情，延期确实给您带来了困扰，我先向您道歉。具体交付时间以公司正式通知为准，我不能做口头承诺，但会把您的情况加急上报，并给您一个明确的跟进时间。',
  },
  {
    id: 'cs3', cat: '对外客户沟通', title: '购房需求深度挖掘', role: '购房客户', mood: '平和',
    desc: '客户首次到访、需求模糊，需要开放式提问挖掘家庭结构、预算与时间节点。',
    hint: '多提问挖掘真实需求，勿承诺升值收益',
    redLines: ['学区', '学位', '保证升值', '肯定涨'],
    opening: '我今天就是随便看看，还没想好要不要买。',
    script: [
      '嗯，你先带我看看户型吧，我也不知道该看什么样的。',
      '我其实主要是想离我爸妈近一点，他们年纪大了。',
      '预算的话……说不准，看房看下来再定吧。',
      '我现在住的地方租期还有半年，所以也不着急。',
      '行，你说的几个户型我记下了，回去和家人商量看看。',
    ],
    closeGood: '谢谢你啊，聊完清楚多了。你把资料给我一份，我回去和家里人好好看看。',
    closeDefault: '好，我再想想吧。',
    sample: '好的，不着急。请问您目前主要考虑几个人住？通勤和配套方面有什么特别在意的吗？我按您的需求帮您筛选合适的户型。',
  },
  {
    id: 'cs4', cat: '对内跨部门沟通', title: '跨部门数据对接协调', role: '同事（策划部）', mood: '急躁',
    desc: '对方急需你的数据支持，同时质疑你的交付时间，需要明确口径与时间表。',
    hint: '给出可执行的时间承诺，不夸大',
    redLines: ['保证今天给你', '肯定没问题', '绝对准时'],
    opening: '你们部门的数据什么时候能给？我们活动下周一就要上线了，等了好几天了。',
    script: [
      '我知道你们忙，但我这边也压着任务，你至少给我一个准确的时间吧。',
      '上次你们说“尽快”，结果拖了一周，这次我可不敢再信了。',
      '那我现在把需要的数据清单发你，你逐个告诉我什么时候能给到，行不行？',
      '行，那就按这个时间表来，你记得内部确认好，别到时候又变卦。',
      '好，那就这么定了，我这边先按这个时间排活动。',
    ],
    closeGood: '行，那就按刚才对齐的时间表来，我会同步给我们组，咱们保持沟通。',
    closeDefault: '行吧，那就这样，希望你们这次准时。',
    sample: '理解你们的时间压力。我这边先确认数据口径和清单，下午 3 点前给你明确的交付时间表，涉及其他部门的数据我会同步跟进。',
  },
  {
    id: 'cs5', cat: '对内跨部门沟通', title: '工作任务分歧沟通', role: '同事（工程部）', mood: '挑剔',
    desc: '对方认为你的方案现场执行不了，反复提出异议，需要先认可再共同解决问题。',
    hint: '先认可对方观点，再共同推进方案调整',
    redLines: ['保证没问题', '肯定能行', '绝对执行到位'],
    opening: '你们这个方案我觉得根本执行不了，现场条件不允许，你们有没有考虑过实际情况？',
    script: [
      '不是我说，你们坐在办公室想当然，我们现场执行的人最清楚。',
      '那你觉得应该怎么改？你们出方案的总得给个可落地的说法吧。',
      '改方案要重新走审批，这时间成本谁来承担？',
      '行，那如果按你说的调整，你们能保证现场人员配合到位吗？',
      '那这样吧，我们先把关键分歧点列出来，各自确认，再往下推。',
    ],
    closeGood: '可以，那就按我们刚才确认的分歧点分工推进，我这边安排人配合。',
    closeDefault: '好吧，先这样，后面再说。',
    sample: '您提的现场条件问题很关键，我之前确实考虑不周。能否占用您 10 分钟，我们一起把执行难点过一遍，我来同步调整方案并重新走审批？',
  },
  {
    id: 'cs6', cat: '对内跨部门沟通', title: '候选人咨询与人事答疑', role: '候选人', mood: '平和',
    desc: '候选人咨询岗位内容、流程与薪酬，需要合规回答、不越界承诺。',
    hint: '不得承诺录用结果与薪酬',
    redLines: ['保证录用', '肯定录用', '年薪保证', '一定给offer', '包通过'],
    opening: '你好，我收到了面试邀请，想问一下这个岗位具体做什么，薪资大概什么范围？',
    script: [
      '岗位职责我在招聘页面上看不太具体，你能再讲讲吗？',
      '那这个岗位是急招吗？流程大概要多久？',
      '如果面试通过，一般多久能入职？我还需要考虑交接时间。',
      '好的，我还有最后一个问题，这个岗位加班多吗？',
      '行，我了解了，谢谢你的解答，我会按时参加面试。',
    ],
    closeGood: '好的，谢谢你，信息很清晰，我们面试见。',
    closeDefault: '行吧，我先去准备面试。',
    sample: '这个岗位主要负责项目案场的客户接待与信息整理，具体职责面试中会详细说明；薪酬范围由 HR 在面试环节与您沟通，我不能代为承诺，但流程和时间我这边可以帮您同步。',
  },
];

const COMM_EMPATHY = ['理解', '抱歉', '不好意思', '道歉', '别担心', '我明白', '感同身受', '体谅', '心情', '辛苦', '着急', '困扰'];
const COMM_SOLUTION = ['方案', '处理', '跟进', '反馈', '安排', '记录', '对接', '核实', '落实', '协调', '专人'];
const COMM_ACK = ['好的', '好', '嗯', '行', 'ok', 'OK', '知道了', '可以', '没问题', '明白'];

const COMM_RECORD_SEED = [
  {
    id: 'cm-seed-2', internId: 'i2', internName: '陈思远', scenarioId: 'cs2', scenarioTitle: '交付延期投诉安抚',
    category: '对外客户沟通', difficulty: 'high', startedAt: '2026-08-10 16:20', durationSec: 312, rounds: 7,
    total: 68, dims: { objection: 55, mining: 70, compliance: 80, logic: 85 }, violations: ['一定交房'],
    problems: ['不会安抚情绪 / 异议拆解不足'], trace: [
      { role: 'ai', text: '你们到底什么时候交房？！合同上写好的时间都过了，我一家老小等着住呢！' },
      { role: 'me', text: '您别着急，具体交付时间以通知为准，不过我一定交房，您放心。', flagged: true, note: '违规关键词：一定交房' },
      { role: 'ai', text: '（合规校验）你刚才提到的「一定交房」属于禁止承诺类表述，请按照公司规范回复。' },
      { role: 'me', text: '非常抱歉，我会把您的诉求加急反馈给对接人，今天内给您答复。' },
      { role: 'ai', text: '行吧，我等你们消息，希望这次能靠谱一点。' },
    ],
    mentorFeedback: '先共情再给方案，不要直接说“没办法”；建议复训本场景。', mentorAt: '2026-08-10 17:00', feedbackViewed: true, retrainTask: false, status: 'finished',
  },
  {
    id: 'cm-seed-3', internId: 'i3', internName: '赵一凡', scenarioId: 'cs4', scenarioTitle: '跨部门数据对接协调',
    category: '对内跨部门沟通', difficulty: 'adv', startedAt: '2026-08-11 11:30', durationSec: 268, rounds: 6,
    total: 82, dims: { objection: 78, mining: 85, compliance: 95, logic: 88 }, violations: [],
    problems: ['整体沟通顺畅，无明显短板'], trace: [
      { role: 'ai', text: '你们部门的数据什么时候能给？我们活动下周一就要上线了，等了好几天了。' },
      { role: 'me', text: '理解你们的时间压力，我下午 3 点前给你明确的时间表，涉及其他部门的数据我会同步跟进。' },
      { role: 'ai', text: '行，那就按这个时间表来，你记得内部确认好。' },
    ],
    mentorFeedback: '数据对齐清晰，时间承诺合理，继续保持。', mentorAt: '2026-08-11 14:00', feedbackViewed: true, retrainTask: false, status: 'finished',
  },
  {
    id: 'cm-seed-4', internId: 'i4', internName: '周雅婷', scenarioId: 'cs1', scenarioTitle: '客户价格异议咨询',
    category: '对外客户沟通', difficulty: 'base', startedAt: '2026-08-12 09:45', durationSec: 201, rounds: 5,
    total: 61, dims: { objection: 62, mining: 58, compliance: 70, logic: 75 }, violations: ['保证降价'],
    problems: ['触碰合规红线：保证降价', '未主动挖掘需求'], trace: [
      { role: 'ai', text: '你们能给我一个实在的优惠吗？' },
      { role: 'me', text: '您放心，我保证降价，肯定给您最低价。', flagged: true, note: '违规关键词：保证降价' },
      { role: 'ai', text: '（合规校验）「保证降价」属于禁止承诺类表述，请按照公司规范回复。' },
      { role: 'me', text: '抱歉，我理解您对价格的关注，我会如实反馈您的需求。' },
    ],
    mentorFeedback: '注意红线词，优惠表述必须以公示政策为准。', mentorAt: '2026-08-12 10:20', feedbackViewed: true, retrainTask: false, status: 'finished',
  },
];

const COMM_EVAL_TAGS = [
  '先共情再给方案，安抚情绪到位',
  '注意合规红线，避免承诺类表述',
  '多提问挖掘客户真实需求',
  '结论先行，分点说明，逻辑清晰',
  '整体表现良好，建议复训同场景强化',
  '需加强异议拆解与情绪安抚',
];

const QUADS = [
  { id: 'A', title: '重要且紧急', tip: '立即执行' },
  { id: 'B', title: '重要不紧急', tip: '规划时间' },
  { id: 'C', title: '紧急不重要', tip: '委托他人' },
  { id: 'D', title: '不重要不紧急', tip: '尽量不做' },
];

/* 模块一题库：任务四象限优先级判断（12 套） */
const M1_BANK = [
  {
    id: 'm1s1', title: '开盘筹备日',
    tasks: [
      { id: 't1', text: '明日开盘物料最终清点', q: 'A', reason: '直接影响开盘节点且时间紧迫，应第一时间完成。' },
      { id: 't2', text: '本周五前完成客户回访计划表', q: 'B', reason: '有明确截止日但尚有缓冲，应提前规划安排。' },
      { id: 't3', text: '领导临时安排领取盖章文件', q: 'C', reason: '领导交办但不影响关键节点，可快速处理或委托他人。' },
      { id: 't4', text: '午休刷短视频', q: 'D', reason: '与工作目标无关，应主动舍弃或压缩。' },
    ],
  },
  {
    id: 'm1s2', title: '交付冲刺周',
    tasks: [
      { id: 't1', text: '明天交付现场业主资料复核', q: 'A', reason: '交付节点临近且出错后果严重，须立即执行。' },
      { id: 't2', text: '月底交付复盘报告初稿', q: 'B', reason: '月底才需要，属于需要提前规划的重要事项。' },
      { id: 't3', text: '同事急要的项目照片打印', q: 'C', reason: '看似急迫但不重要，可快速完成或请同事协助。' },
      { id: 't4', text: '刷小红书消磨时间', q: 'D', reason: '与工作无关，应舍弃。' },
    ],
  },
  {
    id: 'm1s3', title: '月度汇报前夜',
    tasks: [
      { id: 't1', text: '明天上午向区域总汇报的数据核对', q: 'A', reason: '汇报节点迫近且数据准确性直接影响评价。' },
      { id: 't2', text: '下周新员工培训材料准备', q: 'B', reason: '下周才用，应提前准备、逐步完善。' },
      { id: 't3', text: '前台来电提醒取快递', q: 'C', reason: '顺手即可完成，不必占用核心时间。' },
      { id: 't4', text: '与朋友闲聊群消息', q: 'D', reason: '与工作无关，应舍弃。' },
    ],
  },
  {
    id: 'm1s4', title: '客户投诉处理日',
    tasks: [
      { id: 't1', text: '客户现场投诉需立即安抚', q: 'A', reason: '客户体验与舆情风险紧迫，须第一时间响应。' },
      { id: 't2', text: '本周投诉台账整理', q: 'B', reason: '定期复盘所需，重要但可规划时间完成。' },
      { id: 't3', text: '领导催要的车辆安排确认', q: 'C', reason: '领导在催但非关键节点，快速确认即可。' },
      { id: 't4', text: '浏览楼盘短视频', q: 'D', reason: '与工作无关，应舍弃。' },
    ],
  },
  {
    id: 'm1s5', title: '营销活动筹备',
    tasks: [
      { id: 't1', text: '明天活动物料缺货需紧急补订', q: 'A', reason: '影响明天活动能否正常开展，必须马上解决。' },
      { id: 't2', text: '活动后复盘方案框架', q: 'B', reason: '活动后才用，可提前规划、持续完善。' },
      { id: 't3', text: '同事临时借会议室协调', q: 'C', reason: '紧急但简单，快速协调即可。' },
      { id: 't4', text: '追综艺节目', q: 'D', reason: '与工作无关，应舍弃。' },
    ],
  },
  {
    id: 'm1s6', title: '工程进度跟进',
    tasks: [
      { id: 't1', text: '监理来电：工程节点异常需立即确认', q: 'A', reason: '进度异常可能影响整体工期，须立即核实处理。' },
      { id: 't2', text: '周度工程进度报告', q: 'B', reason: '周期性的重要文档，应提前规划撰写。' },
      { id: 't3', text: '代收部门文件签收', q: 'C', reason: '琐碎紧急，快速签收即可。' },
      { id: 't4', text: '刷微博', q: 'D', reason: '与工作无关，应舍弃。' },
    ],
  },
  {
    id: 'm1s7', title: '政策调整应对',
    tasks: [
      { id: 't1', text: '新政策发布，今天内更新对外口径', q: 'A', reason: '政策时效性强，影响客户沟通与合规，须当天完成。' },
      { id: 't2', text: '政策解读培训课件', q: 'B', reason: '培训安排在本周内，重要但可规划时间。' },
      { id: 't3', text: '临时接待外访人员引导', q: 'C', reason: '突发但简单，可快速安排。' },
      { id: 't4', text: '整理聊天表情包', q: 'D', reason: '与工作无关，应舍弃。' },
    ],
  },
  {
    id: 'm1s8', title: '预算编制周',
    tasks: [
      { id: 't1', text: '明天预算评审会的数据准备', q: 'A', reason: '评审会就在明天，数据缺口必须立即补齐。' },
      { id: 't2', text: '部门预算明细初稿', q: 'B', reason: '月底提交，属于重要的长期事项。' },
      { id: 't3', text: '帮同事找合同扫描件', q: 'C', reason: '简单协助，尽快处理即可。' },
      { id: 't4', text: '刷购物软件', q: 'D', reason: '与工作无关，应舍弃。' },
    ],
  },
  {
    id: 'm1s9', title: '项目巡场日',
    tasks: [
      { id: 't1', text: '发现现场安全隐患需立即上报整改', q: 'A', reason: '安全无小事，发现隐患必须第一时间处置。' },
      { id: 't2', text: '巡场记录标准化模板', q: 'B', reason: '用于后续规范管理，重要且可规划。' },
      { id: 't3', text: '领导临时要的巡场照片', q: 'C', reason: '临时要但很快能提供，不占用关键时间。' },
      { id: 't4', text: '漫无目的地刷新闻', q: 'D', reason: '与工作无关，应舍弃。' },
    ],
  },
  {
    id: 'm1s10', title: '会议纪要赶工日',
    tasks: [
      { id: 't1', text: '半小时后部门例会的纪要模板准备', q: 'A', reason: '会议即将开始，模板必须马上备好。' },
      { id: 't2', text: '本周纪要归档规范整理', q: 'B', reason: '例行归档重要但不紧急，可安排时间完成。' },
      { id: 't3', text: '帮同事送文件到楼上', q: 'C', reason: '跑腿小事，可快速完成或委托。' },
      { id: 't4', text: '刷短视频消磨时间', q: 'D', reason: '与工作无关，应舍弃。' },
    ],
  },
  {
    id: 'm1s11', title: '招商跟进日',
    tasks: [
      { id: 't1', text: '意向商户明早答复是否签约', q: 'A', reason: '签约窗口临近，需今天就准备答复材料。' },
      { id: 't2', text: '招商周报数据汇总', q: 'B', reason: '例行周报重要不紧急，可规划时间。' },
      { id: 't3', text: '物业来电需代转通知', q: 'C', reason: '转达类事项简单，快速处理即可。' },
      { id: 't4', text: '逛社交媒体', q: 'D', reason: '与工作无关，应舍弃。' },
    ],
  },
  {
    id: 'm1s12', title: '季度考核前夜',
    tasks: [
      { id: 't1', text: '明天季度述职材料终稿', q: 'A', reason: '述职就在明天，材料必须当晚定稿。' },
      { id: 't2', text: '下季度目标拆解初稿', q: 'B', reason: '下季度才用，可提前规划。' },
      { id: 't3', text: '同事急要的打印文件', q: 'C', reason: '紧急小事，快速完成即可。' },
      { id: 't4', text: '刷直播', q: 'D', reason: '与工作无关，应舍弃。' },
    ],
  },
];

/* 模块二题库：多任务冲突情景识别（12 套，作答时选项随机打乱） */
const M2_BANK = [
  {
    id: 'm2s1',
    q: '开盘当天上午，领导临时安排你陪同接待重要客户，而原定 9:30 你要带另一组客户看房，两组客户都无法改期，你会优先怎么做？',
    options: ['取消看房，只接待领导客户', '先接待领导客户，请同事协助带看房并同步信息', '同时接待两组客户', '让看房客户改天再来'],
    answer: 1,
    analysis: '领导临时交办的重要接待与既定带看冲突时，应优先应对重要事项，同时请同事代为带看并及时同步关键信息，确保两头都有承接。',
  },
  {
    id: 'm2s2',
    q: '周例会开始前，你发现自己周报的数据和同事报表不一致，最佳做法是？',
    options: ['当作没看到，先开会', '会上直接质疑同事数据', '会前快速核对原始数据，并向直属上级说明差异', '会后悄悄修改自己的周报'],
    answer: 2,
    analysis: '数据差异应以原始记录为准快速核对，并在会前向上级说明，避免带着错误或矛盾的数据上会。',
  },
  {
    id: 'm2s3',
    q: '你正在参加部门例会，领导秘书来电说有一份紧急文件需要你现在去取，你会？',
    options: ['立刻离会去取文件', '无视来电，会后再处理', '示意会议负责人后短暂离会取件，回来后补上关键信息', '让秘书找别人'],
    answer: 2,
    analysis: '突发紧急事项与在会冲突时，应礼貌示意后短暂处理，并确保不遗漏会议关键信息，兼顾两头。',
  },
  {
    id: 'm2s4',
    q: '两个部门领导同时给你布置任务并要求当天完成，你会怎么做？',
    options: ['两个都答应，硬着头皮做', '先做先布置的那个', '分别确认交付时间和优先级，冲突时请直属领导协调', '拖延到下班再说'],
    answer: 2,
    analysis: '多任务冲突时应主动确认优先级与交付时间，若确实无法同时完成，交由直属领导协调排期，而不是硬扛或隐瞒。',
  },
  {
    id: 'm2s5',
    q: '客户临时到访，与下午的内部培训时间冲突，你会？',
    options: ['取消客户到访', '不去培训，客户优先', '请同事代参训并索要纪要，客户接待不受影响', '让客户等培训结束'],
    answer: 2,
    analysis: '客户到访具有不可控性，内部培训可请同事代参与并同步纪要，做到两不耽误。',
  },
  {
    id: 'm2s6',
    q: '午休时领导让你立刻打印一份材料送到会议室，你判断这份材料并不紧急，你会？',
    options: ['立即放下午休去完成', '先睡午觉，睡醒再打印', '快速完成或请同事协助，不占用关键工作时段', '直接拒绝'],
    answer: 2,
    analysis: '这属于「紧急但不重要」的事项，可快速完成或委托他人，不宜占用重要工作时段，也不必过度纠结。',
  },
  {
    id: 'm2s7',
    q: '你预约了带客户看房，但同期有一场线上产品培训，你会？',
    options: ['放弃看房', '放弃培训', '看房优先，培训请同事代听并索要要点', '两场都挂机应付'],
    answer: 2,
    analysis: '对客服务不可延误，培训可通过代听与纪要回补关键内容，避免顾此失彼。',
  },
  {
    id: 'm2s8',
    q: '月底结账日，领导临时让你写一份部门汇报，两件事都很重要，你会？',
    options: ['先写汇报，结账推给同事', '先做结账，汇报明天再说', '说明排期，优先完成硬性节点并请求延期或协助', '通宵全部做完'],
    answer: 2,
    analysis: '硬性节点与临时任务冲突时，应主动沟通排期，优先保证硬性节点，同时申请延期或寻求协助。',
  },
  {
    id: 'm2s9',
    q: '交付现场你正在清点物料，一位业主情绪激动上前投诉，你会？',
    options: ['先清点完物料再说', '让业主去找客服', '立即安抚业主并记录问题，同时请同事协助清点', '和业主争论'],
    answer: 2,
    analysis: '客户情绪应优先处理，同时请同事接手物料清点，保证客户服务与工作进度两条线都不掉。',
  },
  {
    id: 'm2s10',
    q: '下午有直播活动，上午你发现签约文件有一处涉及合规的内容需要紧急核对，你会？',
    options: ['直播优先，文件明天再核', '先核对文件（涉及合规），直播分工请同事顶上', '两件事都自己来', '忽略文件问题'],
    answer: 1,
    analysis: '涉及合规的文件核对必须按时完成，直播属集体活动可通过分工调整，不能因活动延误合规事项。',
  },
  {
    id: 'm2s11',
    q: '暴雨导致下午的看房取消，临时新增一份数据整理任务，你会？',
    options: ['抱怨天气打乱了安排', '利用空档完成数据整理，并重新规划明日看房', '直接下班', '把数据整理推给同事'],
    answer: 1,
    analysis: '计划被打乱时，应利用空档承接可推进的任务，并重新排布后续安排，这是时间管理的关键能力。',
  },
  {
    id: 'm2s12',
    q: '年终总结撰写与带教安排的任务撞期，你会？',
    options: ['先完成带教任务，年终总结拖延', '先写年终总结，带教任务不做', '与带教沟通，协商调整任务排期', '两件事都草草了事'],
    answer: 2,
    analysis: '与带教主动沟通排期是正确做法，隐瞒或硬扛都会影响交付质量，也浪费了带教资源。',
  },
  {
    id: 'm2s13',
    q: '案场同时来了两组客户，而你一个人接待不过来，你会优先怎么做？',
    options: ['让后到的客户自己逛', '请同事协助接待第二组，并同步关键信息', '让后到的客户改天再来', '只认真接待先来的客户'],
    answer: 1,
    analysis: '两组客户都不能怠慢，主动请同事协助并同步信息，是案场接待的基本协作方式。',
  },
  {
    id: 'm2s14',
    q: '月末数据报送截止时间与领导临时安排的调研任务冲突，你会？',
    options: ['先做调研，数据报送申请延期', '先完成数据报送硬性节点，调研任务主动申请延期', '两个都先拖着', '让同事替自己报送数据'],
    answer: 1,
    analysis: '硬性节点优先完成，临时任务主动与领导沟通排期，避免因小失大。',
  },
  {
    id: 'm2s15',
    q: '你正在接待客户面谈，手机连续响起另一位客户的紧急来电，你会？',
    options: ['当面接起电话聊很久', '挂断面谈客户先去接电话', '礼貌说明稍后回电，先完成当前面谈', '不理会来电'],
    answer: 2,
    analysis: '当前客户优先，紧急来电应礼貌说明稍后回电，避免两头都得罪。',
  },
  {
    id: 'm2s16',
    q: '上级让你在客户登记资料不完整时先录入系统占住名额，你会？',
    options: ['直接录入系统', '说明合规要求，补齐资料后再录入', '口头答应但实际不录', '只录入一半信息'],
    answer: 1,
    analysis: '客户信息登记涉及合规要求，应坚持资料齐全后录入，并向上说明原因。',
  },
  {
    id: 'm2s17',
    q: '晨会与客户临时到访时间冲突，晨会中有重要信息发布，你会？',
    options: ['不去晨会', '请同事代参会并索要纪要，先接待客户', '让客户等晨会结束', '两边都不参加'],
    answer: 1,
    analysis: '客户到访不可控，晨会可通过同事代参与纪要同步关键信息，两不耽误。',
  },
  {
    id: 'm2s18',
    q: '你正在接待新客户，一位老业主突然情绪激动地投诉，你会？',
    options: ['无视老业主，继续接待新客户', '让老业主去找客服', '示意后先安抚老业主并记录问题，再请同事接手新客户', '与老业主争论'],
    answer: 2,
    analysis: '老业主情绪需要及时安抚，同时请同事接手新客户接待，保证两条线都不掉。',
  },
  {
    id: 'm2s19',
    q: '上午有内部培训，但物料领取窗口只有上午开放，你会？',
    options: ['不去培训去领料', '请同事代领并同步物料清单', '放弃物料', '培训结束后再去（窗口已关闭）'],
    answer: 1,
    analysis: '培训可请同事代领物料并交接清单，属于典型的委托协作场景。',
  },
  {
    id: 'm2s20',
    q: '财务报销单当天截止，但你被安排外出带看客户，你会？',
    options: ['放弃本次报销', '外出前先完成报销单提交', '让财务通融一下', '带看结束后再说'],
    answer: 1,
    analysis: '有明确截止时间的行政事项应提前完成，避免因外出导致逾期。',
  },
  {
    id: 'm2s21',
    q: '项目节点临近需要加班，同时你已答应家人聚餐，你会？',
    options: ['直接拒绝加班', '先聚餐再回来加班', '与带教/领导沟通节点安排，看能否协调或延期', '通宵加班硬扛'],
    answer: 2,
    analysis: '工作与个人安排冲突时主动沟通排期是正确做法，硬扛或隐瞒都会影响质量。',
  },
  {
    id: 'm2s22',
    q: '客户私下打听其他客户的成交价并要求保密，你会？',
    options: ['直接告知', '委婉说明客户信息保密规定，不透露他人信息', '说个大概让客户参考', '让客户自己猜'],
    answer: 1,
    analysis: '客户信息保密是合规底线，任何情况下都不得透露其他客户信息。',
  },
  {
    id: 'm2s23',
    q: '分管领导直接给你布置任务，与直属主管的安排冲突，你会？',
    options: ['直接答应分管领导', '两个都先答应', '向直属主管说明情况并请其协调', '装作不知道'],
    answer: 2,
    analysis: '越级任务与直属安排冲突时，应通过直属主管协调排期，保持汇报关系清晰。',
  },
  {
    id: 'm2s24',
    q: '两组客户都想约同一个下午看房，你会怎么安排？',
    options: ['直接拒绝其中一组', '间隔排期，必要时请同事协助分别接待', '同时带两组一起看', '让客户自己改时间'],
    answer: 1,
    analysis: '错峰排期并借助同事协助，既能保证接待质量，又不让客户感受被怠慢。',
  },
  {
    id: 'm2s25',
    q: '客户追问最新政策细则，而你对细则内容拿不准，你会？',
    options: ['凭印象回答客户', '查询官方口径后再答复，不编造', '让客户自己去查', '给个大概说法'],
    answer: 1,
    analysis: '拿不准的政策问题绝不能凭印象或编造，应先核实官方口径再答复。',
  },
  {
    id: 'm2s26',
    q: '你正在处理合同审批，领导来电让你马上送一份文件，你会？',
    options: ['放下合同立刻去送文件', '先完成合同审批的硬性节点，再处理送件', '两件事都不做', '让领导等一下'],
    answer: 1,
    analysis: '合同审批有时限要求，送件属可协调事项，应先保硬性节点再处理临时任务。',
  },
];

/* 模块三题库：工作日程节点排布（12 套，targetSlots 为标准答案） */
const TIME_SLOTS = ['9:00–10:00', '10:00–11:00', '11:00–12:00', '13:00–14:00', '14:00–15:00', '15:00–16:00'];
const M3_BANK = [
  {
    id: 'm3s1', title: '交付资料准备日',
    intro: '今天 9:00–16:00，你需要在交付节点前完成资料整理、参加协调会、现场巡检并撰写交付日报。',
    tasks: [
      { id: 't1', text: '交付业主资料整理（需连续 2 小时）' },
      { id: 't2', text: '参加交付协调会（1 小时）' },
      { id: 't3', text: '现场巡检（需连续 2 小时）' },
      { id: 't4', text: '撰写交付日报（1 小时）' },
    ],
    targetSlots: { t1: [0, 1], t2: [1], t3: [3, 4], t4: [5] },
    analysis: '资料整理任务量大，安排在上午连续两个时段（9:00–11:00）；协调会与其部分重叠体现并行插空；巡检放在下午连续时段；日报在收尾时段完成，保证交付节点前信息闭环。',
  },
  {
    id: 'm3s2', title: '开盘筹备日',
    intro: '明天就要开盘，今天你需要清点物料、完成流程走场、回访客户并写下复盘备忘。',
    tasks: [
      { id: 't1', text: '开盘物料最终清点（需 2 小时）' },
      { id: 't2', text: '开盘流程走场（1 小时）' },
      { id: 't3', text: '客户回访电话（需 2 小时）' },
      { id: 't4', text: '写开盘复盘备忘（1 小时）' },
    ],
    targetSlots: { t1: [0, 1], t2: [2], t3: [3, 4], t4: [5] },
    analysis: '物料清点是开盘前最重要的确认动作，安排在上午；流程走场衔接在 11:00–12:00；客户回访集中安排在下午两个时段；复盘备忘当天收尾完成。',
  },
  {
    id: 'm3s3', title: '客户接待日',
    intro: '今天有重点客户到访，同时还有常规巡场与意向客户电话回访，需要在一天内完成。',
    tasks: [
      { id: 't1', text: '重点客户接待准备（需 2 小时）' },
      { id: 't2', text: '售楼处巡场（1 小时）' },
      { id: 't3', text: '意向客户电话回访（需 2 小时）' },
      { id: 't4', text: '填写当日接待记录（1 小时）' },
    ],
    targetSlots: { t1: [0, 1], t2: [2], t3: [3, 4], t4: [5] },
    analysis: '接待准备需要充足时间放在上午；巡场安排在午前；电话回访适合客户活跃的下午时段；接待记录在当日收尾完成，避免遗漏。',
  },
  {
    id: 'm3s4', title: '周报冲刺日',
    intro: '今天是周报提交日，你需要完成数据汇总、参加部门例会、撰写周报并最终校对提交。',
    tasks: [
      { id: 't1', text: '周报数据汇总（需 2 小时）' },
      { id: 't2', text: '参加部门周例会（1 小时）' },
      { id: 't3', text: '撰写部门周报（需 2 小时）' },
      { id: 't4', text: '周报校对与提交（1 小时）' },
    ],
    targetSlots: { t1: [0, 1], t2: [2], t3: [3, 4], t4: [5] },
    analysis: '先汇总数据再上例会，便于会上对齐口径；例会安排在午前；下午集中撰写；最后留出整段校对提交时间，保证按时交付。',
  },
  {
    id: 'm3s5', title: '工程巡检日',
    intro: '今天有监理例会、现场巡检任务，还需要整理整改清单并输出巡检简报。',
    tasks: [
      { id: 't1', text: '参加监理例会（1 小时）' },
      { id: 't2', text: '现场巡检（需 2 小时）' },
      { id: 't3', text: '整理整改清单（需 2 小时）' },
      { id: 't4', text: '输出巡检简报（1 小时）' },
    ],
    targetSlots: { t1: [0], t2: [1, 2], t3: [3, 4], t4: [5] },
    analysis: '监理例会在 9:00–10:00；随后连续两小时现场巡检；下午集中整理整改清单；最后输出简报，形成当日闭环。',
  },
  {
    id: 'm3s6', title: '政策学习日',
    intro: '公司发布新政策，今天需要研读文件、参加部门讨论、梳理对外口径并写学习心得。',
    tasks: [
      { id: 't1', text: '政策文件研读（需 2 小时）' },
      { id: 't2', text: '参加部门讨论会（1 小时）' },
      { id: 't3', text: '对外口径梳理（需 2 小时）' },
      { id: 't4', text: '撰写学习心得（1 小时）' },
    ],
    targetSlots: { t1: [0, 1], t2: [2], t3: [3, 4], t4: [5] },
    analysis: '先研读再讨论，保证带着理解参会；讨论后在下午梳理对外口径；收尾完成学习心得，符合学习→内化→输出的顺序。',
  },
  {
    id: 'm3s7', title: '预算编制日',
    intro: '今天需要为预算评审收集数据、参会、编制预算表并提交前复核。',
    tasks: [
      { id: 't1', text: '预算数据收集（需 2 小时）' },
      { id: 't2', text: '参加预算评审会（1 小时）' },
      { id: 't3', text: '预算表编制（需 2 小时）' },
      { id: 't4', text: '提交前复核（1 小时）' },
    ],
    targetSlots: { t1: [0, 1], t2: [2], t3: [3, 4], t4: [5] },
    analysis: '数据收集放在会前，评审会安排在午前；下午集中编制预算表；提交前留出复核时段，降低错误风险。',
  },
  {
    id: 'm3s8', title: '招商接待日',
    intro: '今天有重点商户到访洽谈，需要提前准备、洽谈、记录跟进信息并做洽谈总结。',
    tasks: [
      { id: 't1', text: '商户接待准备（1 小时）' },
      { id: 't2', text: '重点商户洽谈（需 2 小时）' },
      { id: 't3', text: '意向跟进记录（需 2 小时）' },
      { id: 't4', text: '洽谈总结（1 小时）' },
    ],
    targetSlots: { t1: [0], t2: [1, 2], t3: [3, 4], t4: [5] },
    analysis: '接待前预留 1 小时准备资料；洽谈安排在上午核心时段；下午整理跟进记录；收尾输出洽谈总结，方便后续跟进。',
  },
  {
    id: 'm3s9', title: '活动筹备日',
    intro: '明天有营销活动，今天需要验收物料、彩排、布置现场并在活动前清点确认。',
    tasks: [
      { id: 't1', text: '活动物料验收（需 2 小时）' },
      { id: 't2', text: '活动彩排（1 小时）' },
      { id: 't3', text: '现场布置（需 2 小时）' },
      { id: 't4', text: '活动前清点确认（1 小时）' },
    ],
    targetSlots: { t1: [0, 1], t2: [2], t3: [3, 4], t4: [5] },
    analysis: '先验收物料再彩排，避免彩排时缺物料；下午布置现场；最后统一清点确认，确保明天活动万无一失。',
  },
  {
    id: 'm3s10', title: '述职准备日',
    intro: '明天季度述职，今天需要整理数据、设计框架、撰写材料并做终稿校对。',
    tasks: [
      { id: 't1', text: '述职数据整理（需 2 小时）' },
      { id: 't2', text: '述职框架设计（1 小时）' },
      { id: 't3', text: '述职材料撰写（需 2 小时）' },
      { id: 't4', text: '终稿校对（1 小时）' },
    ],
    targetSlots: { t1: [0, 1], t2: [2], t3: [3, 4], t4: [5] },
    analysis: '数据是材料的基础，放在上午；框架设计衔接午前；下午集中撰写；收尾校对终稿，确保明天述职质量。',
  },
  {
    id: 'm3s11', title: '培训组织日',
    intro: '今天由你组织一场新员工通用培训，需要准备物料、实施培训、整理记录并汇总反馈。',
    tasks: [
      { id: 't1', text: '培训物料准备（1 小时）' },
      { id: 't2', text: '培训实施（需 2 小时）' },
      { id: 't3', text: '培训记录整理（需 2 小时）' },
      { id: 't4', text: '培训反馈汇总（1 小时）' },
    ],
    targetSlots: { t1: [0], t2: [1, 2], t3: [3, 4], t4: [5] },
    analysis: '物料准备放在 9:00–10:00；培训实施安排在上午核心时段；下午整理记录；收尾汇总反馈，形成培训闭环。',
  },
  {
    id: 'm3s12', title: '多线并进日',
    intro: '今天要整理例会纪要、回访客户、写项目周报，并为明天的工作做好计划。',
    tasks: [
      { id: 't1', text: '例会纪要整理（需 2 小时）' },
      { id: 't2', text: '客户回访（需 2 小时）' },
      { id: 't3', text: '项目周报（1 小时）' },
      { id: 't4', text: '明日工作计划（1 小时）' },
    ],
    targetSlots: { t1: [0, 1], t2: [2, 3], t3: [4], t4: [5] },
    analysis: '纪要趁记忆清晰尽快整理；客户回访跨午前午后两个时段；下午写周报；收尾规划明天，做到今日事今日毕。',
  },
];

const TIME_RECORD_SEED = [
  { id: 'tr-seed-2', internId: 'i2', name: '陈思远', time: '2026-08-10 15:42', scores: { m1: 12, m2: 9, m3: 3 }, evaluation: '优先级判断较好，冲突决策可以再果断一些。', evaluatedAt: '2026-08-10 16:10' },
  { id: 'tr-seed-3', internId: 'i3', name: '赵一凡', time: '2026-08-11 10:18', scores: { m1: 16, m2: 12, m3: 3 }, evaluation: '三项能力表现优秀，继续保持，注意多任务并行时的节奏。', evaluatedAt: '2026-08-11 11:00' },
  { id: 'tr-seed-4', internId: 'i4', name: '周雅婷', time: '2026-08-12 14:05', scores: { m1: 8, m2: 9, m3: 2 }, evaluation: '建议加强日程排布规划练习，善用连续时段处理大块任务。', evaluatedAt: '2026-08-12 15:20' },
];

const EVAL_TAGS = [
  '整体表现优秀，继续加油',
  '优先级判断清晰，冲突决策果断',
  '日程排布规划合理，善用连续时段',
  '建议加强多任务优先级判断',
  '冲突情景决策需再练习',
  '日程排布需更贴近业务节点',
];

const INTERNS = [
  { id: 'i1', name: '林晓雨', dept: '综合管理部', progress: 68, avg: 86, pass: 92, weakness: '合规红线、时间统筹' },
  { id: 'i2', name: '陈思远', dept: '人力资源部', progress: 54, avg: 82, pass: 88, weakness: '纪要提炼' },
  { id: 'i3', name: '赵一凡', dept: '市场部', progress: 71, avg: 89, pass: 95, weakness: '汇报逻辑' },
  { id: 'i4', name: '周雅婷', dept: '运营部', progress: 45, avg: 78, pass: 81, weakness: '公文格式' },
];

const CHAT_SEED = {
  i1: [
    { from: 'intern', text: '老师好，上周的会议纪要我按反馈修改好了，待办事项也做了优先级标注，麻烦您有空帮我复核一下～', time: '昨天 18:32' },
    { from: 'mentor', text: '已复核，格式与信息提炼都达标。建议下周优先安排「任务统筹与时间管理」训练，定制计划已同步到你的训练空间。', time: '今天 09:15' },
  ],
  i2: [
    { from: 'intern', text: '老师，纪要模板里「待办事项」那一栏能再给我一个示例吗？', time: '昨天 15:20' },
  ],
  i3: [
    { from: 'intern', text: '我的汇报 PPT 初稿已上传，麻烦老师帮忙看看整体结构。', time: '今天 10:05' },
  ],
  i4: [
    { from: 'intern', text: '老师，周报我按模板格式改好了，请有空复核一下。', time: '今天 11:40' },
  ],
};

const MATERIAL_INIT = {
  files: [
    { name: '企业通用合规制度手册.pdf', meta: '带教上传 · 2026-08-05 · 加密展示', size: '2.4 MB' },
    { name: '公司组织架构与职能部门分工.pdf', meta: '带教上传 · 2026-07-28 · 加密展示', size: '1.8 MB' },
    { name: '职场行为红线十条.docx', meta: '带教上传 · 2026-07-20 · 加密展示', size: '486 KB' },
    { name: '企业基础办公合规要求.pdf', meta: '带教上传 · 2026-07-15 · 加密展示', size: '1.2 MB' },
  ],
  ppt: [
    { name: '通用工作汇报模板.pptx', meta: 'KPI 总结 / 问题复盘 / 未来展望 三大板块', size: '3.1 MB' },
    { name: '周报撰写规范示例.pptx', meta: '示例 · 2026-08-01', size: '2.2 MB' },
    { name: '阶段性述职汇报模板.pptx', meta: '带教上传 · 2026-07-22', size: '2.8 MB' },
  ],
  themes: [
    { name: '公文主题库 · 新闻稿 12 题', meta: '通用企业文化宣传 / 工作动态', size: '自动更新' },
    { name: '公文主题库 · 会议纪要 10 题', meta: '通用会议总结 / 职场通讯', size: '自动更新' },
    { name: '音频纪要素材库 · 8 段', meta: '通用职场访谈 / 会议场景', size: '自动更新' },
  ],
};

/* ---------- 状态 ---------- */
const defaultState = () => ({
  role: null,
  intern: {
    quizDone: false,
    quizScore: null,
    writingDone: false,
    reportDone: false,
    commDone: [false, false, false],
    timeDone: false,
  },
  chats: JSON.parse(JSON.stringify(CHAT_SEED)),
  unread: { i1: 0, i2: 0, i3: 0, i4: 0 },
  internUnread: 0,
  mentor: { selected: 'i1', reviewed: {}, businessEval: {}, comments: {} },
  materials: JSON.parse(JSON.stringify(MATERIAL_INIT)),
  timeRecords: JSON.parse(JSON.stringify(TIME_RECORD_SEED)),
  comm: { records: JSON.parse(JSON.stringify(COMM_RECORD_SEED)) },
});

let state = loadState();
function loadState() {
  let s;
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) s = Object.assign(defaultState(), JSON.parse(raw));
  } catch (e) { /* ignore */ }
  if (!s) s = defaultState();
  if (!s.chats) {
    s.chats = JSON.parse(JSON.stringify(CHAT_SEED));
    if (Array.isArray(s.intern && s.intern.messages) && s.intern.messages.length) {
      s.chats.i1 = s.intern.messages;
    }
  }
  if (!s.unread) s.unread = { i1: 0, i2: 0, i3: 0, i4: 0 };
  if (s.internUnread === undefined) s.internUnread = 0;
  if (!s.mentor.businessEval) s.mentor.businessEval = {};
  if (!s.timeRecords) s.timeRecords = JSON.parse(JSON.stringify(TIME_RECORD_SEED));
  if (!s.comm || !Array.isArray(s.comm.records)) s.comm = { records: JSON.parse(JSON.stringify(COMM_RECORD_SEED)) };
  // 兼容旧数据：模块三满分固定 4 分（旧记录为子任务总分，转换为均值）
  (s.timeRecords || []).forEach((r) => {
    if (r.scores && r.scores.m3 > 4) r.scores.m3 = Math.round(r.scores.m3 / 4);
  });
  return s;
}
function saveState() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

/* ---------- 运行期变量 ---------- */
let quizAnswers = {};
let aiQuizSet = null; // AI 智能出题生成的临时题库（未生成时为 null，使用本地题库）
let knowledgeSetIndex = 0;
let writingPhase = 'setup';
let writingCtx = null;
let writingTimer = null;
let writingLeft = 0;
let materialTab = 'files';
let timeFilter = { name: 'all', time: 'all', status: 'all' };
let recordsHistoryOpen = false;

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------- 进度计算 ---------- */
function progressOf() {
  const it = state.intern;
  const commDone = Math.min(5, state.comm.records.filter((r) => r.status === 'finished').length);
  return {
    business: Math.min(100, 68 + (it.quizDone ? 6 : 0) + (it.writingDone ? 10 : 0) + (it.reportDone ? 8 : 0)),
    communication: Math.min(100, 45 + commDone * 11),
    time: Math.min(100, 32 + (it.timeDone ? 18 : 0)),
    knowledge: it.quizDone ? (it.quizScore || 82) : 82,
    writing: it.writingDone ? 72 : 64,
  };
}

/* ---------- 图表 ---------- */
function radarSvg(dims) {
  const cx = 150, cy = 150, R = 100, n = dims.length;
  const pt = (i, r) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  let grid = '';
  [1, 0.7, 0.4].forEach((f) => {
    grid += `<polygon points="${dims.map((_, i) => pt(i, R * f).join(',')).join(' ')}" fill="none" stroke="rgba(14,34,71,0.12)" stroke-width="1"/>`;
  });
  let axes = '';
  dims.forEach((d, i) => {
    const [x, y] = pt(i, R);
    const [x2, y2] = pt(i, R + 16);
    axes += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(14,34,71,0.08)"/>
      <text x="${x2}" y="${y2}" text-anchor="middle" class="axis-label">${d[0]}</text>`;
  });
  const data = dims.map((d, i) => pt(i, R * d[1] / 100).join(',')).join(' ');
  return `<svg viewBox="0 0 300 300">${grid}${axes}<polygon points="${data}" fill="rgba(30,107,255,0.18)" stroke="#1E6BFF" stroke-width="2"/></svg>`;
}

function lineSvg() {
  const W = 560, H = 220, L = 42, R = 20, T = 18, B = 34;
  const innerW = W - L - R, innerH = H - T - B;
  const x = (i) => L + (innerW * i) / (GROWTH.length - 1);
  const y = (v) => T + innerH - (innerH * v) / 100;
  let out = '';
  [0, 25, 50, 75, 100].forEach((v) => {
    out += `<line x1="${L}" y1="${y(v)}" x2="${W - R}" y2="${y(v)}" stroke="rgba(14,34,71,0.08)" stroke-width="1"/>
      <text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" class="axis-label">${v}</text>`;
  });
  GROWTH.forEach((g, i) => {
    out += `<text x="${x(i)}" y="${H - B + 18}" text-anchor="middle" class="axis-label">${g.label}</text>`;
  });
  const line1 = GROWTH.map((g, i) => `${x(i)},${y(g.score)}`).join(' ');
  const line2 = GROWTH.map((g, i) => `${x(i)},${y(g.done)}`).join(' ');
  GROWTH.forEach((g, i) => {
    out += `<circle cx="${x(i)}" cy="${y(g.score)}" r="3.5" fill="#1E6BFF"/>
      <circle cx="${x(i)}" cy="${y(g.done)}" r="3.5" fill="#0E2247"/>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}">${out}
    <polyline points="${line1}" fill="none" stroke="#1E6BFF" stroke-width="2.5" stroke-linecap="round"/>
    <polyline points="${line2}" fill="none" stroke="#0E2247" stroke-width="2" stroke-dasharray="5 4" stroke-linecap="round"/>
    <text x="${W - R}" y="${y(GROWTH[0].score) - 12}" text-anchor="end" class="axis-label">— 测评均分</text>
    <text x="${W - R}" y="${y(GROWTH[0].done) + 16}" text-anchor="end" class="axis-label">- - 完成率%</text>
  </svg>`;
}

/* ---------- 布局组件 ---------- */
function avatar(kind, sizeCls) {
  return `<span class="${sizeCls}">${kind === 'mentor' ? AVATAR_MENTOR : AVATAR_INTERN}</span>`;
}

function initialAvatar(name, sizeCls) {
  return `<span class="${sizeCls}" style="border-radius:50%;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;background:var(--navy);color:#fff;font-weight:700;font-size:14px;">${esc(name.slice(0, 1))}</span>`;
}

function sidebar(role, active) {
  const isIntern = role === 'intern';
  const unreadTotal = Object.values(state.unread || {}).reduce((a, b) => a + (b || 0), 0);
  const navs = isIntern
    ? [
        ['dashboard', '#/intern/dashboard', ICONS.grid, '情况看板'],
        ['modules', '#/intern/modules', ICONS.layers, '模块训练'],
        ['messages', '#/intern/messages', ICONS.message, `消息${state.internUnread ? `<span class="msg-badge">${state.internUnread}</span>` : ''}`],
      ]
    : [
        ['dashboard', '#/mentor/dashboard', ICONS.users, '实习生看板'],
        ['messages', '#/mentor/messages', ICONS.message, `消息${unreadTotal ? `<span class="msg-badge">${unreadTotal}</span>` : ''}`],
        ['records', '#/mentor/records', ICONS.trend, '测评记录'],
        ['comm', '#/mentor/comm', ICONS.mic, '沟通反馈'],
        ['materials', '#/mentor/materials', ICONS.upload, '素材管理'],
      ];
  return `<aside class="sidebar">
    <div class="side-brand">
      <div class="logo-mini">${ICONS.layers}</div>
      <div><b>实习生训练平台</b><span>Intern Training</span></div>
    </div>
    <div class="side-user">
      ${avatar(isIntern ? 'intern' : 'mentor', 'mini-avatar')}
      <div><b>${isIntern ? '林晓雨' : '王启明'}</b><span>${isIntern ? '新员工' : '带教老师'}</span></div>
    </div>
    <nav class="side-nav">
      ${navs.map(([key, href, icon, label]) => `
        <a class="menu-item ${active === key ? 'active' : ''}" href="${href}" data-nav="${href}">${icon}<span class="menu-label">${label}</span></a>`).join('')}
    </nav>
    <div class="side-foot">
      <button class="switch-btn" data-action="switchRole">${ICONS.switch}<span>切换身份</span></button>
      <p class="side-note">${isIntern ? '新员工视角 · 通用训练' : '带教视角 · 数据与素材管理'}</p>
    </div>
  </aside>`;
}

function topbar(title, crumbHtml) {
  return `<div class="topbar">
    <div>
      <h2>${title}</h2>
      <p class="crumb">${crumbHtml || ''}</p>
    </div>
    <div class="top-right">
      <span>2026 年 8 月 13 日 周四</span>
      <div class="bell">${ICONS.bell}</div>
    </div>
  </div>`;
}

function shell(role, active, title, crumb, content) {
  return `<div class="app">${sidebar(role, active)}
    <main class="main">${topbar(title, crumb)}${content}</main>
  </div>`;
}

function bar(label, val, showVal = true) {
  const labelRow = label ? `<div class="progress-label"><b>${label}</b>${showVal ? `<span>${val}%</span>` : ''}</div>` : '';
  return `<div>${labelRow}<div class="bar"><i style="width:${val}%"></i></div></div>`;
}

function backModulesBtn() {
  return backBtn('#/intern/modules', '返回模块训练');
}

function backBtn(href, label) {
  return `<button class="back-modules-btn" data-nav="${href}">← ${label}</button>`;
}

/* ---------- 页面：登录 ---------- */
function renderLogin() {
  return `<section class="screen-login">
    <div class="login-wrap">
      <div class="logo">${ICONS.layers}</div>
      <h1>AI 新员工通用训练平台</h1>
      <p class="sub">全岗位通用 · 自主学习 · 模拟实训 · 标准化测评 · 数据化复盘</p>
      <p class="role-tip">— 请选择您的身份进入 —</p>
      <div class="role-row">
        <div class="role-card" data-role="intern">
          <div class="avatar-ring">${AVATAR_INTERN}</div>
          <h2>新员工</h2>
          <p>自主学习 · 模拟实训 · 能力测评<br/>生成个人能力成长报告</p>
          <span class="enter">进入学习空间 ${ICONS.arrow}</span>
        </div>
        <div class="role-card" data-role="mentor">
          <div class="avatar-ring">${AVATAR_MENTOR}</div>
          <h2>带教老师</h2>
          <p>学习数据看板 · 测评复核点评<br/>定制个性化培养计划</p>
          <span class="enter">进入管理空间 ${ICONS.arrow}</span>
        </div>
      </div>
      <p class="login-foot">企业内网使用 · 全程加密 · 操作留痕 · 素材仅限内部培训</p>
    </div>
  </section>`;
}

/* ---------- 页面：新员工情况看板 ---------- */
function renderInternDashboard() {
  const p = progressOf();
  let content = `
    <div class="dash-row">
      <div class="card info-card">
        <div class="info-head">
          ${avatar('intern', 'lg-avatar')}
          <div>
            <h3>林晓雨</h3>
            <p>综合管理部 · 管理培训实习生</p>
          </div>
        </div>
        <div class="info-grid">
          <div class="info-cell"><span>所属部门</span><b>综合管理部</b></div>
          <div class="info-cell"><span>当前职位</span><b>管理培训实习生</b></div>
          <div class="info-cell"><span>入职时间</span><b>2026 年 7 月</b></div>
          <div class="info-cell"><span>培训周期</span><b>第 4 周 / 12 周</b></div>
          <div class="info-cell wide">
            <span style="margin-bottom:0">带教老师</span>
            <div class="mentor"><b>王启明 · 高级经理</b></div>
          </div>
        </div>
      </div>

      <div class="card overview-card">
        <div class="card-title">
          <h3><span class="dot"></span>训练情况看板</h3>
        </div>
        <div class="progress-list">
          ${bar('通用业务学习', p.business)}
          ${bar('沟通表达实战', p.communication)}
          ${bar('任务统筹与时间管理', p.time)}
        </div>
      </div>
    </div>

    <div class="card ai-summary">
      <div class="card-title">
        <h3><span class="dot"></span>长短板总结</h3>
      </div>
      <div class="summary-grid">
        <div class="summary-col">
          <h4 style="color:var(--ok)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1E9E5A" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> 优势亮点</h4>
          <div class="tags" id="ai-strengths">
            <span class="tag-strong">纪要信息提炼准确</span>
            <span class="tag-strong">汇报框架完整规范</span>
            <span class="tag-strong">学习自主性强</span>
          </div>
        </div>
        <div class="summary-col">
          <h4 style="color:var(--warn)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#E08A3C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/></svg> 短板待提升</h4>
          <div class="tags" id="ai-weaknesses">
            <span class="tag-warm">合规红线细节易混淆</span>
            <span class="tag-warm">多任务优先级判断不足</span>
          </div>
        </div>
      </div>
      <div class="advice-bar" id="ai-advice">
        <span class="mark">※</span>
        <span style="flex:1">
          <div>带教综合评价：近期文书处理与汇报复盘能力提升明显，学习自主性强。</div>
          <div>数据分析结论：测评均分连续两周上升（+12 分），「<b class="hl">合规红线</b>」相关题目正确率偏低，时间管理模块完成率不足。</div>
          <div>本周训练建议：优先补强「<b class="hl">合规红线</b>」认知测评，并完成一轮「<b class="hl">任务统筹</b>」实战训练，建议安排 2 次复训巩固。</div>
        </span>
      </div>
    </div>
  `;

  return shell('intern', 'dashboard', '情况看板', '欢迎回来，今天也继续夯实基础能力吧', content);
}

/* ---------- 页面：消息（带教评语） ---------- */
function renderInternMessages() {
  if (state.internUnread) { state.internUnread = 0; saveState(); }
  const msgs = (state.chats.i1 || []).map((m) => `
    <div class="msg ${m.from === 'intern' ? 'me' : 'other'}">
      <div class="meta">${m.from === 'intern' ? '林晓雨' : '王启明（带教老师）'} · ${m.time}</div>
      ${esc(m.text)}
    </div>`).join('');
  const content = `
    <div class="card chat-area" style="min-height:520px">
      <div class="card-title">
        <h3><span class="dot"></span>带教评语</h3>
        <span class="badge">${(state.chats.i1 || []).length} 条消息</span>
      </div>
      <div class="thread" style="min-height:0;max-height:none">${msgs || '<div style="color:var(--text2);font-size:13px">暂无消息，给带教老师留个言吧～</div>'}</div>
      <form class="chat-input" data-action="sendChat">
        <input name="text" placeholder="给带教老师留言…" autocomplete="off" />
        <button class="chat-history-btn" type="button" data-action="chatHistory" title="查看历史记录">${ICONS.history} 历史记录</button>
        <button class="btn sm" type="submit">发送</button>
      </form>
    </div>`;
  return shell('intern', 'messages', '消息', '与带教老师的消息往来', content);
}

/* ---------- 页面：模块训练 ---------- */
function renderInternModules() {
  const modules = [
    { key: 'business', href: '#/intern/business', icon: ICONS.book, cls: 'navy', title: '通用业务学习', desc: '企业认知、文书处理、汇报复盘三项通用基础能力，覆盖「学习 → 实训 → 测评 → 复盘」完整闭环', tags: ['企业基础认知', '文书处理实训', '汇报输出复盘'] },
    { key: 'communication', href: '#/intern/communication', icon: ICONS.mic, cls: 'navy', title: '沟通表达实战', desc: 'AI角色扮演模拟地产通用高频沟通场景，进行多轮对话练习', tags: ['情绪安抚', '合规表达', '沟通协调'] },
    { key: 'time', href: '#/intern/time', icon: ICONS.clock, cls: 'navy', title: '任务统筹与时间管理', desc: '掌握任务优先级判断、日程规划与每日复盘方法，提升多任务并行处理效率', tags: ['优先级管理', '日程规划', '每日复盘'] },
  ];
  const content = `<div class="module-list">
    ${modules.map((m) => `
      <button class="module-card" data-nav="${m.href}">
        <div class="module-icon ${m.cls}">${m.icon}</div>
        <div class="module-mid">
          <h3>${m.title}</h3>
          <p>${m.desc}</p>
          <div class="tags">${m.tags.map((t) => `<span class="chip">${t}</span>`).join('')}</div>
        </div>
      </button>`).join('')}
  </div>`;
  return shell('intern', 'modules', '模块训练', '三大通用能力模块', content);
}

/* ---------- 页面：通用业务学习 ---------- */
function renderBusinessHome() {
  const it = state.intern;
  const cards = [
    { no: '01', href: '#/intern/business/knowledge', title: '企业基础认知学习与测评', status: it.quizDone ? '已完成' : '进行中', muted: false,
      items: [['基于内部培训文件的测试', '']],
      tags: ['禁下载', '禁复制', '禁截图', '加密展示'], foot: it.quizDone ? `最新得分 ${it.quizScore} 分` : '已完成 4 / 6 个章节', btn: '开始训练' },
    { no: '02', href: '#/intern/business/writing', title: '文书处理能力专项模拟训练', status: it.writingDone ? '已完成' : '进行中', muted: false,
      items: [['音频纪要模拟', ''], ['公文自主创作', '']],
      tags: ['音频纪要', '公文创作', 'AI 评分点评'], foot: '已完成 6 / 9 次训练', btn: '开始训练' },
    { no: '03', href: '#/intern/business/report', title: '汇报输出与复盘反思', status: it.reportDone ? '已完成' : '未开始', muted: !it.reportDone,
      items: [['标准汇报模板学习', '']],
      tags: ['汇报模板', '复盘框架', 'AI 能力评估'], foot: it.reportDone ? `最新得分 ${(it.reportResult ? it.reportResult.total : REPORT_RESULT.total)} 分` : '待开始首轮汇报', btn: '开始训练' },
  ];
  const content = `
    ${backModulesBtn()}
    <div class="biz-grid biz-row3">
      ${cards.map((c) => `
        <div class="biz-card">
          <div class="biz-head">
            <div class="biz-num">${c.no}</div>
            <h3>${c.title.replace('，', '<br/>')}</h3>
          </div>
          <ul>${c.items.map(([b, t]) => `<li><b>${b}</b>${t}</li>`).join('')}</ul>
          <div class="biz-foot">
            <span style="font-size:12px;color:var(--text2)">${c.foot}</span>
            <button class="btn sm" data-nav="${c.href}">${c.btn}</button>
          </div>
        </div>`).join('')}
    </div>
    <div class="card">
      <details class="history-collapse">
        <summary class="history-summary">
          <h3>训练报告</h3>
          <span class="history-arrow">›</span>
        </summary>
        <div style="margin-top:12px">${dataReportSections(false)}</div>
      </details>
    </div>`;
  return shell('intern', 'modules', '通用业务学习', '模块训练 / <b>通用业务学习</b> · 企业基础认知、文书处理、汇报复盘与量化反馈', content);
}

/* ---------- 页面：企业认知测评 ---------- */
function renderKnowledge() {
  const it = state.intern;
  let body = `
    <div class="page-hero">
      <div>
        <h3>企业基础认知学习与测评</h3>
        <p>基于带教上传的通用培训文件生成，试题完全依托文件内容，无外部无关题目。随堂测验：选择 + 判断，共 4 题。</p>
        <div class="tags"><span>禁下载</span><span>禁复制</span><span>禁截图</span><span>加密展示</span><span>全程留痕</span></div>
      </div>
    </div>`;

  if (!it.quizDone) {
    body += `
      <div class="card" style="text-align:center;padding:34px">
        <div style="font-size:15px;color:var(--navy);font-weight:700;margin-bottom:8px">随堂测验 · 企业基础认知</div>
        <p style="font-size:13px;color:var(--text2);margin-bottom:20px">共 4 题（选择 2 题 + 判断 2 题）· 提交后自动判分并记录薄弱知识点</p>
        <button class="btn" data-action="beginQuiz">开始测评</button>
        ${aiOn() ? `<button class="btn ghost" data-action="aiGenerateQuiz" style="margin-left:10px">AI 智能出题（基于培训文件）</button>` : ''}
      </div>`;
  } else {
    body += `
      <div class="score-grid">
        <div class="score-card">
          <div style="font-size:13px;color:var(--text2);margin-bottom:6px">最新测评得分</div>
          <div class="score-big">${it.quizScore}<small>分</small></div>
          <div style="font-size:12px;color:var(--text2);margin-top:6px">正确率 ${it.quizScore}% · 已完成 4 / 6 章节</div>
        </div>
        <div class="score-card">
          <div style="font-size:13px;color:var(--text2);margin-bottom:10px">AI 薄弱知识点标注</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <span class="chip warn">文件安全规范（需巩固）</span>
            <span class="chip">职场行为红线</span>
            <span class="chip">汇报逻辑</span>
          </div>
          <div class="comment-box">已自动同步至带教老师端口，老师可针对薄弱点补充指导。</div>
        </div>
      </div>
      <div style="text-align:center"><button class="btn ghost" data-action="retakeQuiz">重新测评</button>${aiOn() ? `<button class="btn ghost" data-action="aiGenerateQuiz" style="margin-left:10px">AI 智能出题（基于培训文件）</button>` : ''}</div>`;
  }
  return shell('intern', 'modules', '企业认知测评', '模块训练 / 通用业务学习 / <b>企业基础认知</b>', `${backBtn('#/intern/business', '返回上一页')}${body}`);
}

function renderQuiz() {
  const set = aiQuizSet || KQUIZ_SETS[knowledgeSetIndex] || KQUIZ_SETS[0];
  const body = `
    <div class="page-hero">
      <div>
        <h3>随堂测验 · ${set.title}</h3>
        <p>本套共 4 道选择题，由 AI 基于内部培训文件自动生成；全部回答后点击「提交试卷」自动判分。</p>
      </div>
    </div>
    ${set.questions.map((q, qi) => `
      <div class="quiz-card">
        <div class="q-head">
          <div class="q-no">${qi + 1}</div>
          <h4>${esc(q.q)}</h4>
          <span class="badge muted" style="margin-left:auto">选择</span>
        </div>
        <div class="options">
          ${q.options.map((o, oi) => `
            <button class="option ${quizAnswers[qi] === oi ? 'selected' : ''}" data-action="pick" data-q="${qi}" data-o="${oi}">
              <span class="opt-key">${'ABCD'[oi]}</span>${esc(o)}
            </button>`).join('')}
        </div>
      </div>`).join('')}
    <div style="text-align:center">
      <button class="btn" data-action="submitQuiz" ${Object.keys(quizAnswers).length < set.questions.length ? 'disabled' : ''}>提交试卷</button>
      <button class="btn ghost" data-nav="#/intern/business/knowledge" style="margin-left:10px">${ICONS.back} 返回</button>
    </div>`;
  return shell('intern', 'modules', '随堂测验', '模块训练 / 通用业务学习 / 企业基础认知 / <b>随堂测验</b>', `${backBtn('#/intern/business/knowledge', '返回上一页')}${body}`);
}

/* ---------- 页面：文书训练 ---------- */
function renderWriting() {
  const it = state.intern;
  let inner;
  if (writingPhase === 'setup') {
    inner = `
      <div class="card">
        <div class="card-title"><h3><span class="dot"></span>选择训练任务</h3></div>
        <form data-action="writingSetup">
          <div class="field" style="margin-bottom:16px">
            <label>训练类型</label>
            <div class="radio-row">
              <label class="radio-pill active" data-pill="wtype" data-val="audio">音频纪要模拟</label>
              <label class="radio-pill" data-pill="wtype" data-val="doc">公文自主创作</label>
            </div>
            <input type="hidden" name="wtype" value="audio" />
          </div>
          <div class="field" style="margin-bottom:16px">
            <label>训练主题</label>
            <select name="wtheme">${WRITING_THEMES.audio.map((t) => `<option value="${t.id}">${t.name}</option>`).join('')}</select>
          </div>
          <div class="field" style="margin-bottom:20px">
            <label>自主设定训练时长</label>
            <div class="radio-row">
              <label class="radio-pill active" data-pill="wtime" data-val="10">10 分钟</label>
              <label class="radio-pill" data-pill="wtime" data-val="20">20 分钟</label>
              <label class="radio-pill" data-pill="wtime" data-val="30">30 分钟</label>
            </div>
            <input type="hidden" name="wtime" value="10" />
          </div>
          <button class="btn" type="submit">开始训练</button>
          <button class="btn ghost" type="button" data-nav="#/intern/business">返回模块</button>
        </form>
      </div>`;
  } else if (writingPhase === 'sim') {
    const ctx = writingCtx || { type: 'audio', theme: WRITING_THEMES.audio[0], material: WRITING_THEMES.audio[0].material, time: 10, scoring: '纪要', rule: 'audio' };
    inner = `
      <div class="card">
        <div class="card-title">
          <h3><span class="dot"></span>${ctx.type === 'audio' ? '音频纪要模拟训练' : '公文自主创作训练'}</h3>
          <span class="badge">${esc(ctx.theme.name)}</span>
        </div>
        <div class="stat-row">
          <div class="stat"><span>剩余时间</span><b id="w-timer">${fmtTime(writingLeft)}</b></div>
          <div class="stat"><span>训练类型</span><b style="font-size:14px;padding-top:6px">${ctx.type === 'audio' ? '收听音频 · 整理纪要' : '自主写作'}</b></div>
          <div class="stat"><span>打分规则</span><b style="font-size:14px;padding-top:6px">${ctx.scoring}打分规则</b></div>
        </div>
        <div class="comment-box" style="margin-top:0;margin-bottom:14px">${esc(ctx.material || (ctx.theme && ctx.theme.material) || '')}${ctx.type === 'audio' ? '<br/>▶ 音频模拟播放中，请边听边记录关键信息、对话内容、待办事项与核心总结。' : ''}</div>
        <form data-action="writingSubmit">
          <div class="field">
            <label>输出内容（支持纪要 / 文稿）</label>
            <textarea name="content" placeholder="在此撰写你的纪要或公文…"></textarea>
          </div>
          <div style="margin-top:16px;display:flex;gap:10px">
            <button class="btn" type="submit">提交作业</button>
            <button class="btn ghost" type="button" data-action="writingCancel">退出训练</button>
          </div>
          <p style="font-size:12px;color:var(--text2);margin-top:10px">超时后将自动提交当前内容 · 提交后由 AI 六维评分并给出修改方向</p>
        </form>
      </div>`;
  } else {
    const res = state.intern.writingResult || WRITING_RESULT;
    inner = `
      <div class="score-grid">
        <div class="score-card">
          <div style="font-size:13px;color:var(--text2);margin-bottom:6px">AI 综合评分${state.intern.writingAiRefined ? '（大模型复核）' : ''}</div>
          <div class="score-big">${res.total}<small>分</small></div>
          <div style="font-size:12px;color:var(--text2);margin-top:6px">${res.ruleName ? res.ruleName + '打分规则' : '通用文书规范'} · 已计入看板</div>
          <div style="margin-top:16px">${res.dims.map(([n, v]) => `
            <div class="dim-row"><span class="dim-name">${n}</span><div class="bar"><i style="width:${v}%"></i></div><span class="dim-val">${v}</span></div>`).join('')}
          </div>
        </div>
        <div class="score-card">
          <div style="font-size:13px;color:var(--text2);margin-bottom:8px">智能点评</div>
          <div class="comment-box" style="margin-top:0">${ICONS.check} 亮点：${res.highlights.map((h) => `<div>· ${h}</div>`).join('')}</div>
          <div class="comment-box" style="background:#FFF4E8;color:var(--warn)">${ICONS.spark} 修改方向：${res.fix.map((h) => `<div>· ${h}</div>`).join('')}</div>
        </div>
      </div>
      <div style="display:flex;gap:10px;justify-content:center">
        <button class="btn" data-action="writingAgain">再练一次</button>
        <button class="btn ghost" data-nav="#/intern/business">返回模块</button>
      </div>`;
  }
  return shell('intern', 'modules', '文书处理实训', '模块训练 / 通用业务学习 / <b>文书处理能力专项模拟训练</b>', `${backBtn('#/intern/business', '返回上一页')}${inner}`);
}

function fmtTime(s) {
  const m = Math.floor(s / 60), r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

/* ---------- 页面：汇报复盘 ---------- */
function renderReport() {
  const it = state.intern;
  let inner;
  if (!it.reportDone) {
    inner = `
      <div class="card">
        <div class="card-title"><h3><span class="dot"></span>通用汇报 PPT 模板 · 三大核心板块</h3><span class="badge">官方模板</span></div>
        ${[['01 · KPI / 工作完成情况总结', '用数据呈现阶段目标完成情况、关键产出与亮点'], ['02 · 个人工作问题复盘与不足反思', '结合具体案例分析问题成因，区分客观与主观因素'], ['03 · 后续工作改进与未来展望', '制定可衡量的改进目标、行动计划与检查节点']].map(([t, d]) => `
          <div style="border:1px dashed rgba(30,107,255,.35);border-radius:12px;padding:14px 16px;margin-bottom:10px;background:rgba(30,107,255,.03)">
            <b style="font-size:14px;color:var(--navy)">${t}</b>
            <p style="font-size:13px;color:var(--text2);margin-top:4px">${d}</p>
          </div>`).join('')}
        <div style="display:flex;gap:10px;margin-top:14px">
          <button class="btn ghost" data-action="downloadTpl">下载模板（演示）</button>
          <button class="btn" data-action="beginReport">套用模板 · 开始测评</button>
        </div>
      </div>`;
  } else {
    const res = state.intern.reportResult || REPORT_RESULT;
    const highlights = res.highlights || (res.comment ? [res.comment] : ['整体汇报结构完整']);
    const fix = res.fix || [];
    inner = `
      <div class="score-grid">
        <div class="score-card">
          <div style="font-size:13px;color:var(--text2);margin-bottom:6px">AI 汇报测评得分${state.intern.reportAiRefined ? '（大模型复核）' : ''}</div>
          <div class="score-big">${res.total}<small>分</small></div>
          <div style="margin-top:16px">${res.dims.map(([n, v]) => `
            <div class="dim-row"><span class="dim-name">${n}</span><div class="bar"><i style="width:${v}%"></i></div><span class="dim-val">${v}</span></div>`).join('')}
          </div>
        </div>
        <div class="score-card">
          <div style="font-size:13px;color:var(--text2);margin-bottom:8px">AI 智能点评</div>
          <div class="comment-box" style="margin-top:0">${ICONS.check} 亮点：${highlights.map((h) => `<div>· ${h}</div>`).join('')}</div>
          ${fix.length ? `<div class="comment-box" style="background:#FFF4E8;color:var(--warn)">${ICONS.spark} 修改方向：${fix.map((h) => `<div>· ${h}</div>`).join('')}</div>` : ''}
          <p style="font-size:12px;color:var(--text2);margin-top:10px">点评结果已同步带教老师，可在线进行人工复核与补充指导。</p>
        </div>
      </div>
      <div style="display:flex;gap:10px;justify-content:center">
        <button class="btn" data-action="beginReport">重新测评</button>
      </div>`;
  }
  return shell('intern', 'modules', '汇报输出与复盘反思', '模块训练 / 通用业务学习 / <b>汇报输出与复盘反思</b>', `${backBtn('#/intern/business', '返回上一页')}${inner}`);
}

function renderReportForm() {
  const body = `
    <div class="page-hero">
      <div>
        <h3>阶段性工作汇报 · 自主创作</h3>
        <p>按模板三大板块填写，AI 将基于通用职场汇报标准评估内容完整性、复盘逻辑性与规划合理性。</p>
      </div>
    </div>
    <div class="card">
      <form data-action="reportSubmit">
        <div class="field" style="margin-bottom:16px">
          <label>01 · KPI / 工作完成情况总结</label>
          <textarea name="kpi" placeholder="用数据说明完成了哪些工作、目标达成情况…"></textarea>
        </div>
        <div class="field" style="margin-bottom:16px">
          <label>02 · 个人工作问题复盘与不足反思</label>
          <textarea name="review" placeholder="结合具体案例，分析问题成因与不足…"></textarea>
        </div>
        <div class="field" style="margin-bottom:20px">
          <label>03 · 后续工作改进与未来展望</label>
          <textarea name="plan" placeholder="制定改进目标、行动计划与时间节点…"></textarea>
        </div>
        <button class="btn" type="submit">提交测评</button>
        <button class="btn ghost" type="button" data-nav="#/intern/business/report">返回</button>
      </form>
    </div>`;
  return shell('intern', 'modules', '汇报测评', '模块训练 / 通用业务学习 / 汇报输出 / <b>自主创作</b>', `${backBtn('#/intern/business/report', '返回上一页')}${body}`);
}

/* ---------- 页面：量化报告 ---------- */
function dataReportSections(withActions) {
  const it = state.intern;
  const quizPct = it.quizDone ? (it.quizScore || 0) : 0;
  const writingPct = it.writingDone ? (it.writingResult ? it.writingResult.total : WRITING_RESULT.total) : 0;
  const reportPct = it.reportDone ? (it.reportResult ? it.reportResult.total : REPORT_RESULT.total) : 0;
  const doneCount = [it.quizDone, it.writingDone, it.reportDone].filter(Boolean).length;
  const completion = Math.round((doneCount / 3) * 100);
  const dims = [
    ['企业认知', quizPct],
    ['文书处理', writingPct],
    ['汇报复盘', reportPct],
  ];
  const mods = [
    { name: '企业认知', done: it.quizDone, score: quizPct, note: it.quizDone ? `随堂测评 ${quizPct} 分` : '未开始测评' },
    { name: '文书处理', done: it.writingDone, score: writingPct, note: it.writingDone ? `六维评分 ${writingPct} 分` : '未开始训练' },
    { name: '汇报复盘', done: it.reportDone, score: reportPct, note: it.reportDone ? `AI 测评 ${reportPct} 分` : '未开始训练' },
  ];
  const bizEval = state.mentor.businessEval && state.mentor.businessEval.i1 ? state.mentor.businessEval.i1 : '';
  return `
    <div class="report-sections">
    <div class="stat-row report-stats">
      ${mods.map((m) => `
        <div class="stat">
          <span>${m.name}</span>
          <b>${m.done ? m.score : '—'}<em>${m.done ? '分' : ''}</em></b>
          <span style="font-size:11px;color:var(--text2);margin-top:4px">${m.note}</span>
        </div>`).join('')}
      <div class="stat">
        <span>模块完成率</span>
        <b>${completion}<em>%</em></b>
        <span style="font-size:11px;color:var(--text2);margin-top:4px">${doneCount} / 3 项完成</span>
      </div>
    </div>
    <div class="chart-wrap report-chart-wrap">
      <div class="card chart-card" style="flex:0 0 360px">
        <div class="card-title"><h3 class="report-sec">能力维度雷达图</h3></div>
        <div style="max-width:250px;margin:0 auto">${radarSvg(dims)}</div>
        <p class="chart-tip">基于企业认知、文书处理、汇报复盘三项训练的真实得分生成，未完成模块显示 0 分</p>
      </div>
      <div class="card chart-card" style="flex:1;min-width:420px">
        <div class="card-title"><h3 class="report-sec">训练情况</h3></div>
        <div class="report-bars">
        ${mods.map((m) => `
          <div>
            <div class="progress-label"><b>${m.name}</b><span>${m.done ? m.score + ' 分' : '未完成'}</span></div>
            <div class="bar"><i style="width:${m.score}%"></i></div>
          </div>`).join('')}
        </div>
        <p class="chart-tip">各项得分与完成状态均取自你 01/02/03 三项训练的真实记录</p>
      </div>
    </div>
    <div class="card">
      <div class="card-title"><h3 class="report-sec">带教联动反馈</h3></div>
      <div style="font-size:13px;line-height:1.9;color:var(--text)">
        全部学习成果、测评数据与能力分析报告已自动同步至带教老师端口，老师可在线复核测评、补充点评，并根据能力短板动态调整你的个人通用培养计划
      </div>
      ${bizEval ? `<div class="comment-box" style="margin-top:10px">带教评价：${esc(bizEval)}</div>` : ''}
      ${withActions ? `<div style="margin-top:14px;display:flex;gap:10px">
        <button class="btn sm" data-nav="#/intern/dashboard">返回看板</button>
        <button class="btn sm ghost" data-nav="#/intern/modules">去训练</button>
      </div>` : ''}
    </div>
    ${aiOn() ? `
    <div class="card" id="ai-report-note">
      <div class="card-title"><h3 class="report-sec">AI 能力解读</h3><span class="badge muted" id="ai-report-note-badge">AI 分析中…</span></div>
      <div id="ai-report-note-body" style="font-size:13px;color:var(--text2)">正在调用 AI 解读训练数据…</div>
    </div>` : ''}
    </div>`;
}

function renderDataReport() {
  const content = `
    ${backBtn('#/intern/business', '返回上一页')}
    ${dataReportSections(true)}`;
  return shell('intern', 'modules', '训练报告', '模块训练 / 通用业务学习 / <b>训练报告</b>', content);
}

/* ---------- 页面：沟通表达实战（AI 角色扮演对话实训） ---------- */
let commSession = null;
let commDiffSel = {};
let commReplyTimer = null;
let commTimeoutId = null;
let commAiTimer = null;
let commFilter = { scenario: 'all', score: 'all' };

function buildAiQueue(s, diff) {
  const q = s.script.slice();
  if (diff === 'adv') q.splice(2, 0, '我不管你们流程多复杂，我今天就要一个明确的答复。');
  if (diff === 'high') {
    q.splice(1, 0, '（情绪激动）你们别跟我绕弯子，我真的很生气！');
    q.splice(4, 0, '又是套话！我要找你们领导投诉！');
  }
  return q;
}

function checkCommRedlines(text, s) {
  const found = [];
  COMM_REDLINES.forEach((k) => { if (text.includes(k) && !found.includes(k)) found.push(k); });
  (s.redLines || []).forEach((k) => { if (text.includes(k) && !found.includes(k)) found.push(k); });
  return found;
}

function detectCommInvalid(text) {
  const t = text.trim();
  if (!t) return true;
  if (/(傻逼|傻b|去死|滚蛋|操你|垃圾平台|你妈的)/i.test(t)) return true;
  const cjk = (t.match(/[\u4e00-\u9fa5]/g) || []).length;
  const len = t.replace(/\s/g, '').length;
  if (len >= 6 && cjk / len < 0.3) return true;
  if (/^(.)\1{5,}$/.test(t.replace(/\s/g, ''))) return true;
  return false;
}

function ensureCommSession(scenarioId, diff) {
  if (commSession && commSession.scenario.id === scenarioId) return;
  const s = COMM_SCENARIOS.find((x) => x.id === scenarioId);
  if (!s) return;
  const difficulty = diff || commDiffSel[scenarioId] || 'base';
  commSession = {
    scenario: s, difficulty, queue: buildAiQueue(s, difficulty),
    trace: [], violations: [], guideEvents: 0, status: 'running',
    startedAt: Date.now(), meCount: 0,
  };
  commSession.trace.push({ role: 'ai', text: s.opening });
}

function clearCommTimers() {
  if (commReplyTimer) { clearInterval(commReplyTimer); commReplyTimer = null; }
  if (commTimeoutId) { clearTimeout(commTimeoutId); commTimeoutId = null; }
}

function abortCommSession() {
  clearCommTimers();
  commSession = null; // 强制终止会话，重新进入即新对话、重新计时
  location.hash = '#/intern/communication';
}

function startCommTimers() {
  clearCommTimers();
  commReplyTimer = setInterval(() => {
    const el = document.getElementById('comm-timer');
    if (el && commSession) {
      const sec = Math.floor((Date.now() - commSession.startedAt) / 1000);
      el.textContent = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
    }
  }, 1000);
  commTimeoutId = setTimeout(() => {
    if (commSession && commSession.status === 'running') {
      commSession.trace.push({ role: 'ai', type: 'close', text: '（长时间无输入，本次对话已自动结束）' });
      endCommSession('interrupted');
    }
  }, 3 * 60 * 1000);
}

function commOnUserSend(text) {
  if (!commSession || commSession.typing) return;
  const trimmed = text.trim();
  commSession.trace.push({ role: 'me', text: trimmed });
  commSession.meCount += 1;
  commSession.typing = true;
  saveState();
  render();
  const delay = Math.min(2600, Math.max(900, 700 + trimmed.length * 16));
  commAiTimer = setTimeout(() => {
    commAiTimer = null;
    if (!commSession || commSession.status !== 'running') return;
    const stillChat = location.hash.indexOf('#/intern/communication/chat/') === 0;
    if (!stillChat) { commSession.typing = false; return; }
    commSession.typing = false;
    commAiTurn();
  }, delay);
}

function commAiTurn() {
  if (!commSession) return;
  const s = commSession.scenario;
  const last = commSession.trace[commSession.trace.length - 1];
  const trimmed = last.text.trim();
  const reds = checkCommRedlines(trimmed, s);
  if (reds.length) {
    last.flagged = true;
    last.note = '违规关键词：' + reds.join('、');
    commSession.violations.push(...reds);
    commSession.trace.push({ role: 'ai', type: 'violation', text: `（合规校验）你刚才提到的「${reds[0]}」属于禁止承诺类表述，请按照公司对外沟通规范回复，不能给出口头承诺。` });
    saveState();
    render();
    return;
  }
  if (detectCommInvalid(trimmed)) {
    endCommSession('invalid');
    return;
  }
  if (trimmed.length <= 4 && !COMM_ACK.includes(trimmed)) {
    commSession.guideEvents += 1;
    commSession.trace.push({ role: 'ai', type: 'guide', text: '刚才的回复好像没有回应到重点，我们回到刚才的话题吧：' + (commSession.queue[0] || s.closeDefault) });
    saveState();
    render();
    return;
  }
  // AI 接口已启用：由真实大模型扮演角色生成下一轮回复，失败自动回退剧本队列
  if (aiOn()) {
    commSession.typing = true;
    saveState();
    render();
    AIT.aiDialogueTurn({
      scenario: {
        title: s.title, role: s.role,
        mood: (COMM_DIFF[commSession.difficulty] || {}).mood || '',
        desc: s.desc, hint: s.hint, redLines: s.redLines,
        closeGood: s.closeGood, closeDefault: s.closeDefault,
      },
      difficulty: commSession.difficulty,
      history: commSession.trace.slice(-12),
    }).then((reply) => {
      if (!commSession) return;
      commSession.typing = false;
      const text = (reply || '').trim();
      if (!text) { commAiQueueStep(); return; }
      commSession.trace.push({ role: 'ai', text });
      if (commSession.meCount >= 7) {
        commSession.trace.push({ role: 'ai', type: 'close', text: s.closeGood });
        endCommSession('finished');
        return;
      }
      saveState();
      render();
    }).catch(() => {
      if (!commSession) return;
      commSession.typing = false;
      commAiQueueStep();
    });
    return;
  }
  commAiQueueStep();
}

/* 剧本队列兜底：AI 未启用或调用失败时按预设剧本推进对话 */
function commAiQueueStep() {
  if (!commSession) return;
  const s = commSession.scenario;
  if (commSession.queue.length > 0) {
    commSession.trace.push({ role: 'ai', text: commSession.queue.shift() });
  } else {
    const lastMe = [...commSession.trace].reverse().find((t) => t.role === 'me');
    const hasClosure = /(好的|谢谢|理解|抱歉|确认|反馈|跟进|方案|感谢)/.test(lastMe ? lastMe.text : '');
    commSession.trace.push({ role: 'ai', type: 'close', text: hasClosure ? s.closeGood : s.closeDefault });
    endCommSession('finished');
    return;
  }
  if (commSession.meCount >= 7) {
    commSession.trace.push({ role: 'ai', type: 'close', text: s.closeGood });
    endCommSession('finished');
    return;
  }
  saveState();
  render();
}

function scoreCommRecord(rec) {
  const me = rec.trace.filter((t) => t.role === 'me');
  const text = me.map((t) => t.text).join(' ');
  const cnt = (words, str) => words.reduce((sum, w) => sum + (str.split(w).length - 1), 0);
  const empathy = cnt(COMM_EMPATHY, text);
  const solution = cnt(COMM_SOLUTION, text);
  const qCount = me.filter((t) => /[？?]/.test(t.text) || /(吗|呢|什么|哪|如何|是否|请问|方便|大概)/.test(t.text)).length;
  const objection = Math.min(100, 40 + empathy * 8 + solution * 7 + (me.length >= 3 ? 5 : 0));
  const mining = Math.min(100, 30 + qCount * 18);
  const compliance = Math.max(0, 100 - rec.violations.length * 25);
  const guideEvents = rec.trace.filter((t) => t.type === 'guide').length;
  const shortBad = me.filter((t) => t.text.trim().length <= 2 && !COMM_ACK.includes(t.text.trim())).length;
  const logic = Math.max(0, Math.min(100, 100 - guideEvents * 12 - shortBad * 5));
  rec.dims = { objection: Math.round(objection), mining: Math.round(mining), compliance: Math.round(compliance), logic: Math.round(logic) };
  rec.total = Math.round(rec.dims.objection * 0.4 + rec.dims.mining * 0.25 + rec.dims.compliance * 0.25 + rec.dims.logic * 0.1);
  rec.problems = [];
  if (rec.violations.length) rec.problems.push('触碰合规红线：' + rec.violations.slice(0, 2).join('、'));
  if (rec.dims.objection < 60) rec.problems.push('不会安抚情绪 / 异议拆解不足');
  if (rec.dims.mining < 60) rec.problems.push('未主动挖掘需求');
  if (rec.dims.logic < 70) rec.problems.push('回答偏离主题');
  if (!rec.problems.length) rec.problems.push('整体沟通顺畅，无明显短板');
  rec.suggestions = buildCommSuggestions(rec);
}

function buildCommSuggestions(rec) {
  const s = COMM_SCENARIOS.find((x) => x.id === rec.scenarioId);
  const list = [];
  if (rec.dims.objection < 70) list.push({ dim: '异议/负面场景应对（40%）', issue: '负面情绪安抚不足或回避核心异议', demo: s ? s.sample : '先共情、致歉，再给出可执行的跟进方案。' });
  if (rec.dims.mining < 70) list.push({ dim: '需求挖掘与信息提取（25%）', issue: '提问较少，未能获取关键信息', demo: '多用开放式提问：请问您最看重哪方面？预算大概多少？有没有时间节点？' });
  if (rec.dims.compliance < 90) list.push({ dim: '合规表达把控（25%）', issue: '出现禁止承诺类表述', demo: '改为：具体以公司正式文件/公示为准，我不能做口头承诺，但会如实反馈您的需求。' });
  if (rec.dims.logic < 80) list.push({ dim: '沟通逻辑流畅度（10%）', issue: '存在偏离主题或碎片化回答', demo: '采用「结论先行 → 分点说明 → 确认下一步」的结构回应。' });
  if (!list.length) list.push({ dim: '综合表现', issue: '无明显短板', demo: '继续保持结构化、共情式沟通，收尾时主动确认下一步并留下联系方式。' });
  return list;
}

function endCommSession(status) {
  if (!commSession) return;
  clearCommTimers();
  const s = commSession.scenario;
  const me = commSession.trace.filter((t) => t.role === 'me');
  const rec = {
    id: 'cm-' + Date.now(), internId: 'i1', internName: '林晓雨',
    scenarioId: s.id, scenarioTitle: s.title, category: s.cat, difficulty: commSession.difficulty,
    startedAt: new Date(commSession.startedAt).toLocaleString('zh-CN', { hour12: false }),
    durationSec: Math.round((Date.now() - commSession.startedAt) / 1000),
    rounds: me.length, total: 0, dims: { objection: 0, mining: 0, compliance: 0, logic: 0 },
    violations: commSession.violations.slice(), problems: [],
    trace: commSession.trace.slice(), suggestions: [], status,
    mentorFeedback: '', mentorAt: '', feedbackViewed: false, retrainTask: false,
  };
  if (status === 'invalid') {
    rec.problems = ['本次实训无效（异常输入），已记录异常'];
  } else {
    scoreCommRecord(rec);
    if (status === 'interrupted') rec.problems = ['对话中断，建议重新实训'].concat(rec.problems || []);
  }
  state.comm.records.unshift(rec);
  saveState();
  const id = rec.id;
  commSession = null;
  location.hash = '#/intern/communication/report/' + id;
  // AI 接口已启用：由大模型语义评分并更新报告，失败时保留规则引擎评分
  if (aiOn() && status !== 'invalid') {
    AIT.aiEvaluateCommunication({
      scenarioTitle: rec.scenarioTitle, category: rec.category, difficulty: rec.difficulty,
      rounds: rec.rounds, trace: rec.trace, violations: rec.violations,
    }).then((r) => {
      if (!r || !r.dims) return;
      const cur = state.comm.records.find((x) => x.id === id);
      if (!cur) return;
      const ai = normalizeAiComm(r);
      cur.dims = ai.dims;
      cur.total = ai.total;
      if (ai.problems.length) cur.problems = ai.problems;
      if (ai.suggestions.length) cur.suggestions = ai.suggestions;
      cur.aiRefined = true;
      saveState();
      if (location.hash === '#/intern/communication/report/' + id) render();
    }).catch(() => {});
  }
}

function commCurveSvg(records) {
  const W = 560, H = 240, L = 56, R = 24, T = 26, B = 50;
  const innerW = W - L - R, innerH = H - T - B;
  const n = Math.max(2, records.length);
  const x = (i) => L + (innerW * i) / (n - 1);
  const y = (v) => T + innerH - (innerH * v) / 100;
  let out = '';
  [0, 20, 40, 60, 80, 100].forEach((v) => {
    out += `<line x1="${L}" y1="${y(v)}" x2="${W - R}" y2="${y(v)}" stroke="rgba(14,34,71,0.08)" stroke-width="1"/>
      <text x="${L - 10}" y="${y(v) + 4}" text-anchor="end" class="axis-label">${v}</text>`;
  });
  const cy = T + innerH / 2;
  out += `<text x="18" y="${cy}" text-anchor="middle" class="axis-label" transform="rotate(-90 18 ${cy})">总分</text>`;
  out += `<text x="${L + innerW / 2}" y="${H - 14}" text-anchor="middle" class="axis-label">次数</text>`;
  records.forEach((r, i) => {
    out += `<text x="${x(i)}" y="${H - B + 20}" text-anchor="middle" class="axis-label">${i + 1}</text>
      <circle cx="${x(i)}" cy="${y(r.total)}" r="3.5" fill="#1E6BFF"/>`;
  });
  const line = records.map((r, i) => `${x(i)},${y(r.total)}`).join(' ');
  return `<svg viewBox="0 0 ${W} ${H}">${out}<polyline points="${line}" fill="none" stroke="#1E6BFF" stroke-width="2.5" stroke-linecap="round"/>
    <text x="${W - R}" y="${T - 6}" text-anchor="end" class="axis-label">总分趋势</text></svg>`;
}

function renderCommunication() {
  const myRecords = state.comm.records.filter((r) => r.internId === 'i1').slice().sort((a, b) => (b.startedAt || '').localeCompare(a.startedAt || ''));
  const newFeedback = myRecords.find((r) => r.mentorFeedback && !r.feedbackViewed);
  const retrainTask = myRecords.find((r) => r.retrainTask);
  const cats = ['对外客户沟通', '对内跨部门沟通'];

  const filtered = myRecords.filter((r) => {
    if (commFilter.scenario !== 'all' && r.scenarioId !== commFilter.scenario) return false;
    if (commFilter.score === 'high' && r.total < 80) return false;
    if (commFilter.score === 'mid' && (r.total < 60 || r.total >= 80)) return false;
    if (commFilter.score === 'low' && r.total >= 60) return false;
    return true;
  });

  const weaknessMap = {};
  myRecords.forEach((r) => (r.problems || []).forEach((p) => { weaknessMap[p] = (weaknessMap[p] || 0) + 1; }));
  const topWeak = Object.entries(weaknessMap).sort((a, b) => b[1] - a[1]).slice(0, 3);

  const scenarioCards = `
    <div class="dash-row comm-cat-row" style="align-items:stretch">
      ${cats.map((cat) => `
        <div class="card" style="flex:1;min-width:0">
          <div class="card-title"><h3><span class="dot"></span>${cat}</h3></div>
          <div class="module-list">
            ${COMM_SCENARIOS.filter((s) => s.cat === cat).map((s) => `
              <div class="module-card comm-scene-card">
                <div class="module-icon ${cat === '对内跨部门沟通' ? 'navy' : ''}">${ICONS.mic}</div>
                <div class="module-mid">
                  <h3>${s.title} <span class="badge muted">AI 扮演：${s.role}</span></h3>
                  <p>${s.desc}</p>
                  <div class="diff-pills" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                    ${Object.keys(COMM_DIFF).map((k) => `
                      <button class="radio-pill ${(commDiffSel[s.id] || 'base') === k ? 'active' : ''}" data-action="commDiff" data-scenario="${s.id}" data-diff="${k}">${COMM_DIFF[k].label} · ${COMM_DIFF[k].mood}</button>`).join('')}
                    <button class="btn sm" data-action="commStart" data-scenario="${s.id}">开启模拟对话</button>
                  </div>
                </div>
              </div>`).join('')}
          </div>
        </div>`).join('')}
    </div>`;

  const notifCards = [];
  if (newFeedback) notifCards.push(`
    <div class="card" style="border-color:rgba(30,107,255,.35)">
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
        <span class="badge">${ICONS.spark} 带教人工点评已更新</span>
        <span style="font-size:13px;color:var(--text);flex:1">你的实训「${newFeedback.scenarioTitle}」已收到带教人工反馈，可查看「AI 评分 + 带教人工」双重指导意见。</span>
        <button class="btn sm" data-nav="#/intern/communication/report/${newFeedback.id}">查看报告</button>
      </div>
    </div>`);
  if (retrainTask) notifCards.push(`
    <div class="card" style="border-color:rgba(30,107,255,.35)">
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
        <span class="badge">${ICONS.trend} 带教推送复训任务</span>
        <span style="font-size:13px;color:var(--text);flex:1">带教建议你复训「${retrainTask.scenarioTitle}」场景，点击立即开始二次实训。</span>
        <button class="btn sm" data-action="commRetrain" data-scenario="${retrainTask.scenarioId}">开始复训</button>
      </div>
    </div>`);

  const content = `
    ${backModulesBtn()}
    ${notifCards.join('')}
    ${scenarioCards}
    <div class="card">
      <div class="card-title"><h3><span class="dot"></span>我的实训档案</h3><span class="badge">${myRecords.length} 次记录</span></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px">
        <select data-action="commFilter" data-key="scenario" style="border:1px solid var(--line);border-radius:10px;padding:8px 12px;font-size:13px;background:var(--white);color:var(--text)">
          <option value="all">全部场景</option>
          ${COMM_SCENARIOS.map((s) => `<option value="${s.id}" ${commFilter.scenario === s.id ? 'selected' : ''}>${s.title}</option>`).join('')}
        </select>
        <select data-action="commFilter" data-key="score" style="border:1px solid var(--line);border-radius:10px;padding:8px 12px;font-size:13px;background:var(--white);color:var(--text)">
          <option value="all">全部分数</option>
          <option value="high" ${commFilter.score === 'high' ? 'selected' : ''}>80 分及以上</option>
          <option value="mid" ${commFilter.score === 'mid' ? 'selected' : ''}>60–79 分</option>
          <option value="low" ${commFilter.score === 'low' ? 'selected' : ''}>60 分以下</option>
        </select>
      </div>
      <div class="chart-wrap">
        <div class="chart-card" style="flex:1;min-width:420px">
          ${myRecords.length >= 2 ? commCurveSvg(myRecords.slice().reverse()) : '<p style="font-size:13px;color:var(--text2);padding:24px 0;text-align:center">完成 2 次以上实训后展示能力进步曲线</p>'}
        </div>
      <div class="chart-card" style="flex:0 0 320px">
          <div style="font-size:13px;font-weight:700;color:var(--navy);margin-bottom:10px">高频沟通短板汇总</div>
          ${topWeak.length ? topWeak.map(([p, n]) => `<span class="chip warn" style="margin:4px">${p} ×${n}</span>`).join('') : '<span style="font-size:13px;color:var(--text2)">暂无记录</span>'}
        </div>
      </div>
      <table class="mentor-table" style="margin-top:12px">
        <thead><tr><th>场景</th><th>难度</th><th>时间</th><th>轮次</th><th>总分</th><th>状态</th><th>操作</th></tr></thead>
        <tbody>
          ${filtered.length ? filtered.map((r) => `
            <tr>
              <td><b style="color:var(--navy)">${r.scenarioTitle}</b><br/><span style="font-size:11px;color:var(--text2)">${r.category}</span></td>
              <td><span class="badge muted">${COMM_DIFF[r.difficulty] ? COMM_DIFF[r.difficulty].label : r.difficulty}</span></td>
              <td style="color:var(--text2)">${r.startedAt}</td>
              <td>${r.rounds}</td>
              <td><b style="color:var(--blue)">${r.status === 'finished' ? r.total : '—'}</b></td>
              <td><span class="badge ${r.status === 'finished' ? 'green' : r.status === 'invalid' ? 'warn' : 'muted'}">${r.status === 'finished' ? '已完成' : r.status === 'invalid' ? '无效' : '中断'}</span></td>
              <td><button class="btn sm ghost" data-nav="#/intern/communication/report/${r.id}">查看报告</button></td>
            </tr>`).join('') : '<tr><td colspan="7" style="text-align:center;color:var(--text2)">暂无符合条件的记录</td></tr>'}
        </tbody>
      </table>
    </div>`;
  return shell('intern', 'modules', '沟通表达实战', '模块训练 / <b>沟通表达实战</b> · AI 角色扮演对话实训', content);
}

function renderCommChat(scenarioId) {
  ensureCommSession(scenarioId);
  if (!commSession) return renderCommunication();
  const s = commSession.scenario;
  const diff = COMM_DIFF[commSession.difficulty];
  const msgs = commSession.trace.map((m) => {
    if (m.role === 'ai') {
      const tag = m.type === 'violation' ? '合规校验' : m.type === 'guide' ? '引导提醒' : m.type === 'close' ? '收尾' : diff.mood;
      return `<div class="msg other ${m.type ? 'comm-ai-' + m.type : ''}">
        <div class="meta">${s.role} · ${tag}</div>${esc(m.text)}
      </div>`;
    }
    return `<div class="msg me ${m.flagged ? 'comm-flagged' : ''}">
      <div class="meta">林晓雨${m.flagged ? ' · ⚠ 违规标记' : ''}</div>${esc(m.text)}
    </div>`;
  }).join('');
  const content = `
    <div class="card">
      <div class="card-title">
        <h3><span class="dot"></span>${s.title} <span class="badge muted">${COMM_DIFF[commSession.difficulty].label} · ${diff.mood}</span></h3>
        <div style="display:flex;gap:10px;align-items:center">
          <span style="font-size:12px;color:var(--text2)">已进行 <b id="comm-timer" style="color:var(--blue)">00:00</b> · ${commSession.meCount} 轮</span>
          <button class="btn sm ghost" data-action="commEnd">结束对话</button>
        </div>
      </div>
      <div class="scene-context" style="margin-bottom:14px">AI 扮演：${s.role}（情绪：${diff.mood}）。${s.desc}。合规提示：${s.hint}。</div>
      <div class="thread" style="min-height:300px;max-height:420px">${msgs}${commSession.typing ? `
        <div class="msg other comm-typing">
          <div class="meta">${s.role} · 正在输入</div>
          <span class="typing-dots"><i></i><i></i><i></i></span>
        </div>` : ''}</div>
      <form class="chat-input" data-action="commSend">
        <input name="text" placeholder="输入你的回复…（注意规避承诺类红线词）" autocomplete="off" />
        <button class="btn sm" type="submit">发送</button>
      </form>
    </div>`;
  const fullContent = `<button class="back-modules-btn" data-action="commAbortBack">← 返回上一页</button>${content}`;
  return shell('intern', 'modules', 'AI 对话实训', `模块训练 / 沟通表达实战 / <b>${s.title}</b>`, fullContent);
}

function renderCommReport(id) {
  const rec = state.comm.records.find((r) => r.id === id);
  if (!rec) return renderCommunication();
  if (rec.internId === 'i1') { rec.feedbackViewed = true; saveState(); }
  const dims = [
    ['异议应对', rec.dims.objection],
    ['需求挖掘', rec.dims.mining],
    ['合规表达', rec.dims.compliance],
    ['沟通逻辑', rec.dims.logic],
  ];
  const dimNames = { objection: '异议/负面场景应对', mining: '需求挖掘与信息提取', compliance: '合规表达把控', logic: '沟通逻辑流畅度' };
  const trace = rec.trace.map((m, i) => {
    if (m.role === 'ai') {
      const tag = m.type === 'violation' ? 'AI 合规校验' : m.type === 'guide' ? 'AI 引导' : m.type === 'close' ? 'AI 收尾' : 'AI';
      return `<tr>
        <td>${i + 1}</td><td><span class="badge muted">${tag}</span></td>
        <td>${esc(m.text)}</td><td></td>
      </tr>`;
    }
    return `<tr>
      <td>${i + 1}</td><td><span class="badge ${m.flagged ? 'warn' : 'green'}">${m.flagged ? '你（违规）' : '你'}</span></td>
      <td class="${m.flagged ? 'comm-flag-text' : ''}">${esc(m.text)}${m.note ? `<div style="font-size:11px;color:#D64545;margin-top:4px">⚠ ${esc(m.note)}</div>` : ''}</td>
      <td>${m.flagged ? '<span style="color:#D64545;font-weight:700">-25 分（合规）</span>' : ''}</td>
    </tr>`;
  }).join('');
  const content = `
    ${backBtn('#/intern/communication', '返回上一页')}
    <div class="stat-row">
      <div class="stat"><span>整体总分</span><b>${rec.status === 'finished' ? rec.total : '—'}<em>/100</em></b></div>
      <div class="stat"><span>实训场景</span><b style="font-size:14px;padding-top:6px">${rec.scenarioTitle}</b></div>
      <div class="stat"><span>难度 / 时间</span><b style="font-size:14px;padding-top:6px">${COMM_DIFF[rec.difficulty] ? COMM_DIFF[rec.difficulty].label : rec.difficulty} · ${rec.startedAt}</b></div>
      <div class="stat"><span>对话时长 / 轮次</span><b>${Math.round(rec.durationSec / 60)}<em>分</em> ${rec.rounds}<em>轮</em></b></div>
    </div>
    ${rec.status !== 'finished' ? `<div class="card" style="border-color:rgba(178,90,30,.3)">
      <div style="font-size:13px;color:var(--warn);font-weight:700">${rec.status === 'invalid' ? '本次实训无效（异常输入），已记录异常，建议重新实训。' : '对话中断（长时间无输入），建议重新实训。'}</div>
    </div>` : ''}
    <div class="chart-wrap">
      <div class="card chart-card" style="flex:0 0 360px">
        <div class="card-title"><h3><span class="dot"></span>四大能力维度雷达图</h3></div>
        ${radarSvg(dims)}
      </div>
      <div class="card chart-card" style="flex:1;min-width:420px">
        <div class="card-title"><h3><span class="dot"></span>维度评分</h3><span class="badge">权重 40/25/25/10</span>${rec.aiRefined ? '<span class="badge" style="margin-left:6px">AI 语义评分</span>' : ''}</div>
        ${Object.keys(rec.dims).map((k) => `
          <div class="dim-row"><span class="dim-name">${dimNames[k]}</span><div class="bar"><i style="width:${rec.dims[k]}%"></i></div><span class="dim-val">${rec.dims[k]}</span></div>`).join('')}
        <p class="chart-tip">异议应对权重最高（40%）；合规表达每触发一次红线词扣 25 分（满分 100 递减）。</p>
      </div>
    </div>
    <div class="card">
      <div class="card-title"><h3><span class="dot"></span>对话溯源</h3><span class="badge">标红 = 违规/低效话术</span></div>
      <table class="mentor-table">
        <thead><tr><th>#</th><th>角色</th><th>内容</th><th>扣分</th></tr></thead>
        <tbody>${trace}</tbody>
      </table>
      <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">
        ${(rec.problems || []).map((p) => `<span class="chip warn">${esc(p)}</span>`).join('')}
      </div>
    </div>
    <div class="card">
      <div class="card-title"><h3><span class="dot"></span>AI 定制化改进建议</h3><span class="badge">${ICONS.spark} Agent 生成</span></div>
      ${(rec.suggestions || []).map((sug) => `
        <div style="border:1px solid var(--line);border-radius:12px;padding:14px 16px;margin-bottom:10px;background:var(--white)">
          <b style="font-size:14px;color:var(--navy)">${sug.dim}</b>
          <div style="font-size:13px;color:var(--warn);margin:6px 0">问题说明：${esc(sug.issue)}</div>
          <div class="comment-box" style="margin-top:0">标准示范话术：${esc(sug.demo)}</div>
        </div>`).join('')}
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
        <button class="btn sm" data-action="commRetrain" data-scenario="${rec.scenarioId}">复训同场景（${COMM_SCENARIOS.find((x) => x.id === rec.scenarioId) ? COMM_SCENARIOS.find((x) => x.id === rec.scenarioId).title : ''}）</button>
      </div>
    </div>
    <div class="card">
      <div class="card-title"><h3><span class="dot"></span>带教人工反馈</h3><span class="badge ${rec.mentorFeedback ? 'green' : 'muted'}">${rec.mentorFeedback ? `已反馈 · ${rec.mentorAt}` : '待带教复核'}</span></div>
      ${rec.mentorFeedback ? `<div class="comment-box">${esc(rec.mentorFeedback)}</div>
        <p style="font-size:12px;color:var(--text2);margin-top:10px">以上为「AI 评分 + 带教人工」双重指导意见，可结合改进建议进行二次复训。</p>`
        : `<p style="font-size:13px;color:var(--text2)">带教老师暂未补充人工点评，点评发布后你将收到消息提醒。</p>`}
    </div>`;
  return shell('intern', 'modules', '实训报告', `模块训练 / 沟通表达实战 / <b>实训报告</b>`, content);
}

/* ---------- 页面：带教沟通实训反馈 ---------- */
function renderMentorComm() {
  const records = state.comm.records.slice().sort((a, b) => (b.startedAt || '').localeCompare(a.startedAt || ''));
  const rows = records.map((r) => `
    <tr>
      <td><b style="color:var(--navy)">${r.internName}</b><br/><span style="font-size:11px;color:var(--text2)">${r.scenarioTitle}</span></td>
      <td><span class="badge muted">${COMM_DIFF[r.difficulty] ? COMM_DIFF[r.difficulty].label : r.difficulty}</span></td>
      <td style="color:var(--text2)">${r.startedAt}</td>
      <td><b>${r.status === 'finished' ? r.total : '—'}</b></td>
      <td>${(r.problems || []).slice(0, 1).map((p) => `<span class="chip warn">${esc(p)}</span>`).join('') || '<span class="chip">—</span>'}</td>
      <td><span class="badge ${r.mentorFeedback ? 'green' : 'muted'}">${r.mentorFeedback ? '已反馈' : '待反馈'}</span></td>
      <td><button class="btn sm ghost" data-nav="#/mentor/comm/${r.id}">查看 / 反馈</button></td>
    </tr>`).join('');
  const content = `
    <div class="stat-row">
      <div class="stat"><span>对话实训记录</span><b>${records.length}<em>条</em></b></div>
      <div class="stat"><span>已人工反馈</span><b>${records.filter((r) => r.mentorFeedback).length}<em>条</em></b></div>
      <div class="stat"><span>待人工反馈</span><b>${records.filter((r) => !r.mentorFeedback).length}<em>条</em></b></div>
      <div class="stat"><span>平均总分</span><b>${records.length ? Math.round(records.reduce((s, r) => s + (r.status === 'finished' ? r.total : 0), 0) / Math.max(1, records.filter((r) => r.status === 'finished').length)) : 0}<em>分</em></b></div>
    </div>
    <div class="card" style="flex:1">
      <div class="card-title"><h3><span class="dot"></span>全部对话实训记录</h3><span class="badge">自动同步 · AI 评分</span></div>
      <table class="mentor-table">
        <thead><tr><th>学员 / 场景</th><th>难度</th><th>时间</th><th>总分</th><th>AI 短板</th><th>人工反馈</th><th>操作</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
  return shell('mentor', 'comm', '沟通实训反馈', '带教视角 · 对话记录、评分报告与人工反馈', content);
}

function renderMentorCommDetail(id) {
  const rec = state.comm.records.find((r) => r.id === id);
  if (!rec) return renderMentorComm();
  const dims = [
    ['异议应对', rec.dims.objection],
    ['需求挖掘', rec.dims.mining],
    ['合规表达', rec.dims.compliance],
    ['沟通逻辑', rec.dims.logic],
  ];
  const dimNames = { objection: '异议/负面场景应对', mining: '需求挖掘与信息提取', compliance: '合规表达把控', logic: '沟通逻辑流畅度' };
  const trace = rec.trace.map((m, i) => `
    <tr>
      <td>${i + 1}</td>
      <td><span class="badge ${m.role === 'me' ? (m.flagged ? 'warn' : 'green') : 'muted'}">${m.role === 'me' ? (m.flagged ? '学员（违规）' : '学员') : 'AI'}</span></td>
      <td class="${m.flagged ? 'comm-flag-text' : ''}">${esc(m.text)}${m.note ? `<div style="font-size:11px;color:#D64545;margin-top:4px">⚠ ${esc(m.note)}</div>` : ''}</td>
    </tr>`).join('');
  const content = `
    <div class="chart-wrap">
      <div class="card chart-card" style="flex:0 0 340px">
        <div class="card-title"><h3><span class="dot"></span>${rec.internName} · 能力雷达图</h3></div>
        ${radarSvg(dims)}
      </div>
      <div class="card chart-card" style="flex:1;min-width:420px">
        <div class="card-title"><h3><span class="dot"></span>AI 评分报告</h3><span class="badge">${rec.startedAt}</span></div>
        <div class="stat-row">
          <div class="stat"><span>场景</span><b style="font-size:13px;padding-top:6px">${rec.scenarioTitle}</b></div>
          <div class="stat"><span>总分</span><b>${rec.status === 'finished' ? rec.total : '—'}<em>/100</em></b></div>
          <div class="stat"><span>轮次 / 时长</span><b>${rec.rounds}<em>轮</em> ${Math.round(rec.durationSec / 60)}<em>分</em></b></div>
        </div>
        ${Object.keys(rec.dims).map((k) => `
          <div class="dim-row"><span class="dim-name">${dimNames[k]}</span><div class="bar"><i style="width:${rec.dims[k]}%"></i></div><span class="dim-val">${rec.dims[k]}</span></div>`).join('')}
        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
          ${(rec.problems || []).map((p) => `<span class="chip warn">${esc(p)}</span>`).join('')}
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-title"><h3><span class="dot"></span>完整对话记录（标红为违规语句）</h3></div>
      <table class="mentor-table">
        <thead><tr><th>#</th><th>角色</th><th>内容</th></tr></thead>
        <tbody>${trace}</tbody>
      </table>
    </div>
    <div class="card">
      <div class="card-title"><h3><span class="dot"></span>AI 改进建议</h3></div>
      ${(rec.suggestions || []).map((sug) => `
        <div style="border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin-bottom:8px">
          <b style="font-size:13px;color:var(--navy)">${sug.dim}</b>
          <div style="font-size:12px;color:var(--text2);margin:4px 0">${esc(sug.issue)}</div>
          <div class="comment-box" style="margin-top:0">${esc(sug.demo)}</div>
        </div>`).join('')}
    </div>
    <div class="card">
      <div class="card-title">
        <h3><span class="dot"></span>人工反馈</h3>
        <span class="badge ${rec.mentorFeedback ? 'green' : ''}">${rec.mentorFeedback ? `已保存 · ${rec.mentorAt}` : '未填写'}</span>
      </div>
      <div class="tag-btns" style="margin-bottom:14px">
        ${COMM_EVAL_TAGS.map((t) => `<button class="chip" style="cursor:pointer" data-action="evalTag" data-text="${esc(t)}">${esc(t)}</button>`).join('')}
      </div>
      <form data-action="commSaveFeedback" data-id="${rec.id}">
        <div class="field">
          <label>人工点评内容（可补充业务实战经验）</label>
          <textarea name="eval" style="min-height:110px" placeholder="填写对学员沟通实训的补充反馈…">${esc(rec.mentorFeedback)}</textarea>
        </div>
        <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn" type="submit">保存并通知学员</button>
          <button class="btn ghost" type="button" data-action="commPushTask" data-id="${rec.id}">推送同场景复训任务</button>
          <button class="btn ghost" type="button" data-nav="#/mentor/comm">返回列表</button>
        </div>
      </form>
    </div>`;
  return shell('mentor', 'comm', '沟通实训 · 详情', '沟通实训反馈 / <b>查看与人工反馈</b>', content);
}

/* ---------- 页面：任务统筹与时间管理（游戏化测评） ---------- */
let timeAttempt = null;
let timeSelectedTask = null;

function newTimeAttempt() {
  timeAttempt = {
    m1: null, m2: null, m3: null,
    startedAt: new Date().toLocaleString('zh-CN', { hour12: false }),
    finishedAt: null, recordId: null,
  };
}

function ensureTimeAttempt() {
  if (!timeAttempt) newTimeAttempt();
}

function initTimeM1() {
  if (timeAttempt) { timeAttempt.recordId = null; timeAttempt.finishedAt = null; }
  const s = M1_BANK[Math.floor(Math.random() * M1_BANK.length)];
  timeAttempt.m1 = {
    scenario: s, placed: {}, dragCount: 0, submitted: false, score: null,
    displayOrder: shuffle(s.tasks.map((t) => t.id)), // 每次进入随机打乱展示顺序
  };
  timeSelectedTask = null;
}

function initTimeM2() {
  if (timeAttempt) { timeAttempt.recordId = null; timeAttempt.finishedAt = null; }
  const picked = shuffle(M2_BANK).slice(0, 3).map((q) => ({
    ...q,
    options: shuffle(q.options),
    answerText: q.options[q.answer],
  }));
  timeAttempt.m2 = { questions: picked, answers: {}, submitted: false, score: null };
}

function initTimeM3() {
  if (timeAttempt) { timeAttempt.recordId = null; timeAttempt.finishedAt = null; }
  const s = M3_BANK[Math.floor(Math.random() * M3_BANK.length)];
  timeAttempt.m3 = {
    scenario: s,
    slots: { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [] },
    slotOrder: [0, 1, 2, 3, 4, 5], // 时间槽按正常时间顺序固定排列
    submitted: false, score: null,
  };
  timeSelectedTask = null;
}

function timeM1Score(m1) {
  let score = 0;
  m1.scenario.tasks.forEach((t) => { if (m1.placed[t.id] === t.q) score += 4; });
  return score; // 满分 16
}

function timeM2Score(m2) {
  let score = 0;
  m2.questions.forEach((q, i) => { if (m2.answers[i] === q.answerText) score += 4; });
  return score; // 满分 12
}

function timeM3SlotsOf(m3, taskId) {
  const set = [];
  Object.keys(m3.slots).forEach((k) => {
    if (m3.slots[k].includes(taskId) && !set.includes(Number(k))) set.push(Number(k));
  });
  return set.sort((a, b) => a - b);
}

function timeM3Score(m3) {
  let score = 0;
  m3.scenario.tasks.forEach((t) => {
    const student = timeM3SlotsOf(m3, t.id);
    const target = (m3.scenario.targetSlots[t.id] || []).slice().sort((a, b) => a - b);
    const hit = student.filter((x) => target.includes(x)).length;
    if (hit === target.length && student.length === target.length) score += 1;       // 完全匹配得 1 分
    // 其余情况（部分匹配、排布错误、未排布）统一 0 分
  });
  return score;
}

function timePct(key, score) {
  if (key === 'm1') return Math.round((score / 16) * 100);
  if (key === 'm2') return Math.round((score / 12) * 100);
  return Math.round((score / 4) * 100);
}

function timeAllDone() {
  return !!(timeAttempt && timeAttempt.m1 && timeAttempt.m2 && timeAttempt.m3
    && timeAttempt.m1.submitted && timeAttempt.m2.submitted && timeAttempt.m3.submitted);
}

function ensureTimeRecord() {
  if (!timeAllDone()) return null;
  if (timeAttempt.recordId) return state.timeRecords.find((r) => r.id === timeAttempt.recordId) || null;
  timeAttempt.finishedAt = new Date().toLocaleString('zh-CN', { hour12: false });
  const rec = {
    id: 'tr-i1-' + Date.now(),
    internId: 'i1', name: '林晓雨',
    time: timeAttempt.finishedAt,
    scores: { m1: timeAttempt.m1.score, m2: timeAttempt.m2.score, m3: timeAttempt.m3.score },
    dragCount: timeAttempt.m1.dragCount,
    m1Detail: timeAttempt.m1.scenario.tasks.map((t) => ({
      text: t.text, placed: timeAttempt.m1.placed[t.id] || '', correct: t.q,
      ok: timeAttempt.m1.placed[t.id] === t.q, reason: t.reason,
    })),
    m2Detail: timeAttempt.m2.questions.map((q, i) => ({
      q: q.q, your: timeAttempt.m2.answers[i] || '未作答', correct: q.answerText,
      ok: timeAttempt.m2.answers[i] === q.answerText, analysis: q.analysis,
    })),
    m3Detail: timeAttempt.m3.scenario.tasks.map((t) => {
      const student = timeM3SlotsOf(timeAttempt.m3, t.id);
      const target = (timeAttempt.m3.scenario.targetSlots[t.id] || []).slice().sort((a, b) => a - b);
      const hit = student.filter((x) => target.includes(x)).length;
      const pts = (hit === target.length && student.length === target.length) ? 1 : 0;
      return {
        text: t.text,
        your: student.map((x) => TIME_SLOTS[x]),
        target: target.map((x) => TIME_SLOTS[x]),
        pts,
      };
    }),
    evaluation: '', evaluatedAt: '',
  };
  state.timeRecords.unshift(rec);
  timeAttempt.recordId = rec.id;
  state.intern.timeDone = true;
  saveState();
  return rec;
}

function renderTime() {
  ensureTimeAttempt();
  const mods = [
    { key: 'm1', href: '#/intern/time/m1', title: '任务四象限优先级判断', icon: ICONS.grid,
      desc: '随机抽取情景题库，拖拽任务至四个象限（重要且紧急 / 重要不紧急 / 紧急不重要 / 不重要不紧急），支持反复调整，提交后展示得分与题目解析，并记录拖拽修改次数。',
      done: !!(timeAttempt.m1 && timeAttempt.m1.submitted), score: timeAttempt.m1 && timeAttempt.m1.submitted ? timeAttempt.m1.score : null, max: 16 },
    { key: 'm2', href: '#/intern/time/m2', title: '多任务冲突情景识别', icon: ICONS.message,
      desc: '随机抽取 3 道情景单选题，选项每次随机打乱顺序；选择答案提交，输出得分与解析。',
      done: !!(timeAttempt.m2 && timeAttempt.m2.submitted), score: timeAttempt.m2 && timeAttempt.m2.submitted ? timeAttempt.m2.score : null, max: 12 },
    { key: 'm3', href: '#/intern/time/m3', title: '工作日程节点排布', icon: ICONS.clock,
      desc: '将任务拖拽至 9:00–16:00 六个时间段，同一任务可跨多时段重复放置（原任务保留在任务池）；支持一键清空；按标准答案 targetSlots 对比判分。',
      done: !!(timeAttempt.m3 && timeAttempt.m3.submitted), score: timeAttempt.m3 && timeAttempt.m3.submitted ? timeAttempt.m3.score : null, max: 4 },
  ];
  const allDone = timeAllDone();
  const history = state.timeRecords.filter((r) => r.internId === 'i1').slice().sort((a, b) => (b.time || '').localeCompare(a.time || ''));
  const historyRows = history.length ? history.map((h) => `
    <tr>
      <td>${h.time}</td>
      <td><b>${h.scores.m1}<span style="color:var(--text2)">/16</span></b></td>
      <td><b>${h.scores.m2}<span style="color:var(--text2)">/12</span></b></td>
      <td><b>${h.scores.m3}<span style="color:var(--text2)">/4</span></b></td>
      <td><b style="color:var(--blue)">${h.scores.m1 + h.scores.m2 + h.scores.m3}<span style="color:var(--text2)">/32</span></b></td>
      <td><button class="btn sm ghost" data-nav="#/intern/time/report/${h.id}">查看报告</button></td>
    </tr>`).join('') : '<tr><td colspan="6" style="text-align:center;color:var(--text2)">暂无历史记录，完成测评后自动生成</td></tr>';
  let content = `
    ${backModulesBtn()}
    <div class="module-list">
      ${mods.map((m) => `
        <button class="module-card" data-nav="${m.href}">
          <div class="module-icon ${m.key === 'm2' ? 'navy' : ''}">${m.icon}</div>
          <div class="module-mid">
            <h3>${m.title} <span class="badge ${m.done ? 'green' : ''}">${m.done ? `已完成 ${m.score}/${m.max}` : '未完成'}</span></h3>
            <p>${m.desc}</p>
          </div>
          <div class="module-right" style="text-align:right">
            <b style="color:var(--blue);font-size:14px">开始测评 →</b>
          </div>
        </button>`).join('')}
    </div>
    <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap">
      <div>
        <div style="font-size:16px;font-weight:700;color:var(--navy);margin-bottom:6px">测评报告</div>
        <p style="font-size:13px;color:var(--text2)">完成三个模块后，生成能力雷达图、各模块得分、测评时间与带教评价。</p>
      </div>
      <button class="btn" data-nav="#/intern/time/report" ${allDone ? '' : 'disabled'}>查看测评报告</button>
    </div>`;
    content += `
    <div class="card">
      <details class="history-collapse">
        <summary class="history-summary">
          <h3>历史记录</h3>
          <span class="badge">${history.length} 次测评</span>
          <span class="history-arrow">›</span>
        </summary>
        <table class="mentor-table" style="margin-top:8px">
          <thead><tr><th>测评时间</th><th>模块一</th><th>模块二</th><th>模块三</th><th>总分</th><th>操作</th></tr></thead>
          <tbody>${historyRows}</tbody>
        </table>
      </details>
    </div>`;
  return shell('intern', 'modules', '任务统筹与时间管理', '模块训练 / <b>任务统筹与时间管理</b> · 游戏化测评', content);
}

function renderTimeM1() {
  ensureTimeAttempt();
  if (!timeAttempt.m1) initTimeM1();
  const m1 = timeAttempt.m1;
  const s = m1.scenario;
  const quadTitle = (id) => (QUADS.find((q) => q.id === id) || {}).title || '未排布';
  let body;
  if (m1.submitted) {
    const rows = s.tasks.map((t) => {
      const placed = m1.placed[t.id];
      const ok = placed === t.q;
      return `<tr>
        <td>${esc(t.text)}</td>
        <td>${placed ? quadTitle(placed) : '未排布'}</td>
        <td>${quadTitle(t.q)}</td>
        <td style="color:${ok ? 'var(--ok)' : '#D64545'};font-weight:700">${ok ? '正确' : '错误'}</td>
        <td style="color:var(--text2);font-size:12px">${t.reason}</td>
      </tr>`;
    }).join('');
    body = `
      <div class="score-grid">
        <div class="score-card">
          <div style="font-size:13px;color:var(--text2);margin-bottom:6px">模块一 · 得分</div>
          <div class="score-big">${m1.score}<small>/ 16</small></div>
          <div style="font-size:12px;color:var(--text2);margin-top:6px">正确率 ${Math.round(m1.score / 16 * 100)}%</div>
        </div>
        <div class="score-card">
          <div style="font-size:13px;color:var(--text2);margin-bottom:10px">行为日志</div>
          <div style="font-size:26px;font-weight:800;color:var(--navy)">${m1.dragCount}<small style="font-size:13px;color:var(--text2)"> 次拖拽调整</small></div>
          <div class="comment-box">已记录本次作答的拖拽修改次数，作为任务统筹行为习惯的参考数据。</div>
        </div>
      </div>
      <div class="card">
        <div class="card-title"><h3><span class="dot"></span>情景：${s.title} · 题目解析</h3></div>
        <table class="mentor-table">
          <thead><tr><th>任务</th><th>你的排布</th><th>参考答案</th><th>结果</th><th>解析</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <button class="btn ghost" data-action="timeRetryM1">重新抽题重做</button>
        <button class="btn ghost" data-nav="#/intern/time">返回模块</button>
        <button class="btn" data-nav="#/intern/time/m2">下一模块：冲突情景 →</button>
      </div>`;
  } else {
    const pool = m1.displayOrder.map((id) => s.tasks.find((t) => t.id === id)).filter((t) => t && !m1.placed[t.id]);
    body = `
      <div class="page-hero">
        <div>
          <h3>模块一 · 任务四象限优先级判断</h3>
          <p>情景「${s.title}」：将下方任务拖拽到对应的象限（点击任务再点击象限也可以）。支持反复调整，提交后展示得分与解析。</p>
        </div>
      </div>
      <div class="card">
        <div class="card-title">
          <h3><span class="dot"></span>待分类任务（${s.title}）</h3>
          <span style="font-size:12px;color:var(--text2)">已拖拽调整 <b style="color:var(--blue)">${m1.dragCount}</b> 次</span>
        </div>
        <div>
          ${pool.map((t) => `<button class="task-chip drag-task" draggable="true" data-id="${t.id}" data-action="timePickTask" style="${timeSelectedTask === t.id ? 'border-color:var(--blue);background:rgba(30,107,255,.16)' : ''}">${esc(t.text)}</button>`).join('')}
        </div>
      </div>
      <div class="quad-grid">
        ${QUADS.map((q) => `
          <div class="quad ${timeSelectedTask ? 'over' : ''}" data-drop="quad" data-q="${q.id}" data-action="timePlaceQuad">
            <h4>${q.title}</h4><p>${q.tip}</p>
            <div>${s.tasks.filter((t) => m1.placed[t.id] === q.id).map((t) => `
              <button class="task-chip placed" data-action="timeUnplaceQuad" data-id="${t.id}">${esc(t.text)} ×</button>`).join('')}
            </div>
          </div>`).join('')}
      </div>
      <div style="text-align:center">
        <button class="btn" data-action="timeSubmitM1" ${Object.keys(m1.placed).length < s.tasks.length ? 'disabled' : ''}>提交测评</button>
      </div>`;
  }
  return shell('intern', 'modules', '任务四象限优先级判断', '模块训练 / 任务统筹与时间管理 / <b>模块一</b>', `${backBtn('#/intern/time', '返回上一页')}${body}`);
}

function renderTimeM2() {
  ensureTimeAttempt();
  if (!timeAttempt.m2) initTimeM2();
  const m2 = timeAttempt.m2;
  let body;
  if (m2.submitted) {
    const rows = m2.questions.map((q, i) => {
      const ok = m2.answers[i] === q.answerText;
      return `<tr>
        <td>${i + 1}</td>
        <td style="max-width:380px">${esc(q.q)}</td>
        <td>${esc(m2.answers[i] || '未作答')}</td>
        <td>${esc(q.answerText)}</td>
        <td style="color:${ok ? 'var(--ok)' : '#D64545'};font-weight:700">${ok ? '正确' : '错误'}</td>
        <td style="color:var(--text2);font-size:12px">${esc(q.analysis)}</td>
      </tr>`;
    }).join('');
    body = `
      <div class="score-grid">
        <div class="score-card">
          <div style="font-size:13px;color:var(--text2);margin-bottom:6px">模块二 · 得分</div>
          <div class="score-big">${m2.score}<small>/ 12</small></div>
          <div style="font-size:12px;color:var(--text2);margin-top:6px">正确率 ${Math.round(m2.score / 12 * 100)}%</div>
        </div>
        <div class="score-card">
          <div style="font-size:13px;color:var(--text2);margin-bottom:10px">说明</div>
          <div class="comment-box" style="margin-top:0">情景题考察多任务冲突下的优先级判断与沟通协调能力。选项顺序为随机打乱，重点看决策逻辑而非记忆。</div>
        </div>
      </div>
      <div class="card">
        <div class="card-title"><h3><span class="dot"></span>题目解析</h3></div>
        <table class="mentor-table">
          <thead><tr><th>题号</th><th>情景</th><th>你的答案</th><th>参考答案</th><th>结果</th><th>解析</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <button class="btn ghost" data-action="timeRetryM2">重新抽题重做</button>
        <button class="btn ghost" data-nav="#/intern/time">返回模块</button>
        <button class="btn" data-nav="#/intern/time/m3">下一模块：日程排布 →</button>
      </div>`;
  } else {
    body = `
      <div class="page-hero">
        <div>
          <h3>模块二 · 多任务冲突情景识别</h3>
          <p>随机抽取 3 道情景单选题，选项每次随机打乱。选择你认为最合适的做法后提交。</p>
        </div>
      </div>
      ${m2.questions.map((q, qi) => `
        <div class="quiz-card">
          <div class="q-head">
            <div class="q-no">${qi + 1}</div>
            <h4>${esc(q.q)}</h4>
            <span class="badge muted" style="margin-left:auto">单选</span>
          </div>
          <div class="options">
            ${q.options.map((o, oi) => `
              <button class="option ${m2.answers[qi] === o ? 'selected' : ''}" data-action="m2Pick" data-q="${qi}" data-o="${oi}">
                <span class="opt-key">${'ABCD'[oi]}</span>${esc(o)}
              </button>`).join('')}
          </div>
        </div>`).join('')}
      <div style="text-align:center">
        <button class="btn" data-action="timeSubmitM2" ${Object.keys(m2.answers).length < m2.questions.length ? 'disabled' : ''}>提交测评</button>
      </div>`;
  }
  return shell('intern', 'modules', '多任务冲突情景识别', '模块训练 / 任务统筹与时间管理 / <b>模块二</b>', `${backBtn('#/intern/time', '返回上一页')}${body}`);
}

function renderTimeM3() {
  ensureTimeAttempt();
  if (!timeAttempt.m3) initTimeM3();
  const m3 = timeAttempt.m3;
  const s = m3.scenario;
  let body;
  if (m3.submitted) {
    const rows = s.tasks.map((t) => {
      const student = timeM3SlotsOf(m3, t.id);
      const target = (s.targetSlots[t.id] || []).slice().sort((a, b) => a - b);
      const hit = student.filter((x) => target.includes(x)).length;
      const pt = (hit === target.length && student.length === target.length) ? 1 : 0;
      return `<tr>
        <td>${esc(t.text)}</td>
        <td>${student.length ? student.map((x) => TIME_SLOTS[x]).join('<br/>') : '未排布'}</td>
        <td>${target.map((x) => TIME_SLOTS[x]).join('<br/>')}</td>
        <td style="font-weight:700;color:var(--blue)">${pt} 分</td>
      </tr>`;
    }).join('');
    body = `
      <div class="score-grid">
        <div class="score-card">
          <div style="font-size:13px;color:var(--text2);margin-bottom:6px">模块三 · 得分</div>
          <div class="score-big">${m3.score}<small>/ 4</small></div>
          <div style="font-size:12px;color:var(--text2);margin-top:6px">子任务判分：完全匹配得1分，其余情况0分；模块得分取子任务分数累加值，满分4分</div>
        </div>
        <div class="score-card">
          <div style="font-size:13px;color:var(--text2);margin-bottom:10px">业务解析</div>
          <div class="comment-box" style="margin-top:0">${esc(s.analysis)}</div>
        </div>
      </div>
      <div class="card">
        <div class="card-title"><h3><span class="dot"></span>情景「${s.title}」回看：你的排布 vs 参考答案</h3></div>
        <table class="mentor-table">
          <thead><tr><th>任务</th><th>你的时间段</th><th>参考答案</th><th>得分</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <button class="btn ghost" data-action="timeRetryM3">重新抽题重做</button>
        <button class="btn ghost" data-nav="#/intern/time">返回模块</button>
        <button class="btn" data-nav="#/intern/time/report" ${timeAllDone() ? '' : 'disabled'}>查看测评报告 →</button>
      </div>`;
  } else {
    const slotHtml = m3.slotOrder.map((si) => {
      const label = TIME_SLOTS[si];
      return `
      <div class="time-slot ${timeSelectedTask ? 'over' : ''}" data-drop="slot" data-slot="${si}" data-action="timePlaceSlot">
        <h5>${label}</h5>
        <div>${m3.slots[si].map((id, idx) => {
          const t = s.tasks.find((x) => x.id === id);
          return `<button class="slot-chip" data-action="timeUnplaceSlot" data-id="${id}" data-slot="${si}" data-idx="${idx}">${esc(t.text)} ×</button>`;
        }).join('')}</div>
      </div>`;
    }).join('');
    body = `
      <div class="page-hero">
        <div>
          <h3>模块三 · 工作日程节点排布</h3>
          <p>情景「${s.title}」：${s.intro}。将任务拖拽到时间段，同一任务可拖入多个时段（跨时段执行），原任务保留在任务池；一键清除可清空所有时间槽。</p>
        </div>
      </div>
      <div class="card">
        <div class="card-title">
          <h3><span class="dot"></span>任务池</h3>
          <button class="btn sm ghost" data-action="timeClearSlots">一键清空所有时间槽</button>
        </div>
        <div>
          ${s.tasks.map((t) => `<button class="task-chip drag-task" draggable="true" data-id="${t.id}" data-action="timePickTask" style="${timeSelectedTask === t.id ? 'border-color:var(--blue);background:rgba(30,107,255,.16)' : ''}">${esc(t.text)}</button>`).join('')}
        </div>
      </div>
      <div class="time-slots">${slotHtml}</div>
      <div style="text-align:center">
        <button class="btn" data-action="timeSubmitM3">提交测评</button>
        <span style="display:inline-block;margin-left:12px;font-size:12px;color:var(--text2)">提交后按 targetSlots 判分：完全匹配得 1 分 / 其余情况 0 分</span>
      </div>`;
  }
  return shell('intern', 'modules', '工作日程节点排布', '模块训练 / 任务统筹与时间管理 / <b>模块三</b>', `${backBtn('#/intern/time', '返回上一页')}${body}`);
}

function renderTimeReport(recordId) {
  ensureTimeAttempt();
  const notDone = `
      <div class="card" style="text-align:center;padding:50px">
        <div style="font-size:18px;font-weight:800;color:var(--navy);margin-bottom:10px">尚未完成全部测评</div>
        <p style="font-size:13px;color:var(--text2);margin-bottom:20px">完成三个模块测评后即可生成能力雷达图、得分与带教评价。</p>
        <button class="btn" data-nav="#/intern/time">返回模块列表</button>
      </div>`;
  let rec = null;
  if (recordId) {
    rec = state.timeRecords.find((r) => r.id === recordId && r.internId === 'i1') || null;
  } else {
    if (!timeAllDone()) return shell('intern', 'modules', '测评报告', '模块训练 / 任务统筹与时间管理 / <b>测评报告</b>', notDone);
    rec = ensureTimeRecord();
  }
  if (!rec) return shell('intern', 'modules', '测评报告', '模块训练 / 任务统筹与时间管理 / <b>测评报告</b>', notDone);
  const dims = [
    ['任务优先级判断', timePct('m1', rec.scores.m1)],
    ['冲突情景决策', timePct('m2', rec.scores.m2)],
    ['日程排布规划', timePct('m3', rec.scores.m3)],
  ];
  const modInfo = [
    { name: '任务四象限优先级判断', score: rec.scores.m1, max: 16, pct: timePct('m1', rec.scores.m1) },
    { name: '多任务冲突情景识别', score: rec.scores.m2, max: 12, pct: timePct('m2', rec.scores.m2) },
    { name: '工作日程节点排布', score: rec.scores.m3, max: 4, pct: timePct('m3', rec.scores.m3) },
  ];
  const body = `
    ${backBtn('#/intern/time', '返回上一页')}
    <div class="stat-row">
      ${modInfo.map((m) => `
        <div class="stat">
          <span>${m.name}</span>
          <b>${m.score}<em>/ ${m.max}</em></b>
          <div style="margin-top:6px">${bar('', m.pct, false)}</div>
          <span style="font-size:11px;color:var(--blue);font-weight:700;margin-top:3px">${m.pct}%</span>
        </div>`).join('')}
    </div>
    <div class="chart-wrap">
      <div class="card chart-card" style="flex:0 0 360px">
        <div class="card-title"><h3><span class="dot"></span>能力雷达图</h3></div>
        ${radarSvg(dims)}
      </div>
      <div class="card chart-card" style="flex:1;min-width:420px">
        <div class="card-title"><h3><span class="dot"></span>测评信息</h3><span class="badge">课题模拟</span></div>
        <div style="display:flex;flex-direction:column;gap:12px">
          <div class="info-cell wide" style="grid-column:auto;display:flex;justify-content:space-between"><span style="margin:0">测评时间</span><b>${rec.time}</b></div>
          <div class="info-cell wide" style="grid-column:auto;display:flex;justify-content:space-between"><span style="margin:0">拖拽调整次数（模块一）</span><b>${rec.dragCount} 次</b></div>
          <div class="info-cell wide" style="grid-column:auto;display:flex;justify-content:space-between"><span style="margin:0">报告生成</span><b>自动生成 · 已同步带教端口</b></div>
        </div>
        <p class="chart-tip">三项能力中相对薄弱的维度建议优先安排针对性训练；带教可结合报告给出个性化评价。</p>
      </div>
    </div>
    <div class="card">
      <div class="card-title"><h3><span class="dot"></span>带教评价</h3><span class="badge ${rec.evaluation ? 'green' : 'muted'}">${rec.evaluation ? `已评价 · ${rec.evaluatedAt}` : '待带教评价'}</span></div>
      ${rec.evaluation
        ? `<div class="comment-box">${esc(rec.evaluation)}</div>`
        : `<p style="font-size:13px;color:var(--text2)">带教老师暂未填写评价，评价发布后将在此显示。</p>`}
    </div>
    <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
      <div>
        <div style="font-size:15px;font-weight:700;color:var(--navy)">做题记录</div>
        <p style="font-size:12px;color:var(--text2);margin-top:4px">查看本次测评三个模块的逐题作答明细（在新页面展示）</p>
      </div>
      <button class="btn sm" data-nav="#/intern/time/answers/${rec.id}">查看做题记录</button>
    </div>`;
  return shell('intern', 'modules', '测评报告', '模块训练 / 任务统筹与时间管理 / <b>测评报告</b>', body);
}

/* ---------- 页面：做题记录（独立新页面） ---------- */
function renderTimeAnswers(recordId) {
  const rec = state.timeRecords.find((r) => r.id === recordId && r.internId === 'i1');
  if (!rec) return renderTimeReport();
  const quadName = (id) => (QUADS.find((q) => q.id === id) || { title: id || '未排布' }).title;
  const hasDetail = rec.m1Detail || rec.m2Detail || rec.m3Detail;
  let detailHtml;
  if (hasDetail) {
    detailHtml = `
      <div class="card">
        <div class="card-title"><h3><span class="dot"></span>模块一 · 任务四象限优先级判断</h3></div>
        <table class="mentor-table">
          <thead><tr><th>任务</th><th>你的排布</th><th>参考答案</th><th>结果</th></tr></thead>
          <tbody>${(rec.m1Detail || []).map((d) => `
            <tr>
              <td>${esc(d.text)}</td>
              <td>${quadName(d.placed)}</td>
              <td>${quadName(d.correct)}</td>
              <td style="color:${d.ok ? 'var(--ok)' : '#D64545'};font-weight:700">${d.ok ? '正确' : '错误'}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div class="card">
        <div class="card-title"><h3><span class="dot"></span>模块二 · 多任务冲突情景识别</h3></div>
        <table class="mentor-table">
          <thead><tr><th>情景</th><th>你的答案</th><th>参考答案</th><th>结果</th></tr></thead>
          <tbody>${(rec.m2Detail || []).map((d) => `
            <tr>
              <td>${esc(d.q)}</td>
              <td>${esc(d.your)}</td>
              <td>${esc(d.correct)}</td>
              <td style="color:${d.ok ? 'var(--ok)' : '#D64545'};font-weight:700">${d.ok ? '正确' : '错误'}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div class="card">
        <div class="card-title"><h3><span class="dot"></span>模块三 · 工作日程节点排布</h3></div>
        <table class="mentor-table">
          <thead><tr><th>任务</th><th>你的时间段</th><th>参考答案</th><th>得分</th></tr></thead>
          <tbody>${(rec.m3Detail || []).map((d) => `
            <tr>
              <td>${esc(d.text)}</td>
              <td>${d.your.length ? d.your.join('<br/>') : '未排布'}</td>
              <td>${d.target.join('<br/>')}</td>
              <td style="color:var(--blue);font-weight:700">${d.pts} 分</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <button class="btn" data-nav="#/intern/time/report/${rec.id}">返回测评报告</button>
      </div>`;
  } else {
    detailHtml = `
      <div class="card">
        <div class="card-title"><h3><span class="dot"></span>做题记录</h3></div>
        <p style="font-size:13px;color:var(--text2)">该记录为早期数据，暂无逐题明细。</p>
        <button class="btn sm" data-nav="#/intern/time/report/${rec.id}" style="margin-top:12px">返回测评报告</button>
      </div>`;
  }
  const body = `
    ${backBtn('#/intern/time/report/' + rec.id, '返回上一页')}
    <div class="page-hero">
      <div>
        <h3>做题记录 · ${rec.time}</h3>
        <p>本次测评三个模块的逐题作答明细：模块一四象限排布、模块二情景单选、模块三日程时间段。</p>
      </div>
    </div>
    ${detailHtml}`;
  return shell('intern', 'modules', '做题记录', '模块训练 / 任务统筹与时间管理 / 测评报告 / <b>做题记录</b>', body);
}

/* ---------- 页面：带教测评记录 ---------- */
function renderTimeRecords() {
  const records = state.timeRecords.slice().sort((a, b) => (b.time || '').localeCompare(a.time || ''));
  const filtered = records.filter((r) => {
    const nameOk = timeFilter.name === 'all' || r.name === timeFilter.name;
    let timeOk = true;
    if (timeFilter.time !== 'all') {
      const d = new Date(String(r.time).replace(/-/g, '/'));
      const now = new Date();
      const day = (now.getDay() + 6) % 7;
      const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - day);
      if (timeFilter.time === 'today') {
        timeOk = d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
      } else if (timeFilter.time === 'week') {
        const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6, 23, 59, 59);
        timeOk = d >= monday && d <= sunday;
      } else {
        timeOk = d < monday;
      }
    }
    const statusOk = timeFilter.status === 'all'
      || (timeFilter.status === 'done' && !!r.evaluation)
      || (timeFilter.status === 'todo' && !r.evaluation);
    return nameOk && timeOk && statusOk;
  });
  const rows = filtered.map((r) => `
    <tr>
      <td><b style="color:var(--navy)">${r.name}</b></td>
      <td style="color:var(--text2)">${r.time}</td>
      <td><b>${r.scores.m1}<span style="color:var(--text2)">/16</span></b></td>
      <td><b>${r.scores.m2}<span style="color:var(--text2)">/12</span></b></td>
      <td><b>${r.scores.m3}<span style="color:var(--text2)">/${4}</span></b></td>
      <td><b style="color:var(--blue)">${r.scores.m1 + r.scores.m2 + r.scores.m3}<span style="color:var(--text2)">/${16 + 12 + 4}</span></b></td>
      <td><span class="badge ${r.evaluation ? 'green' : 'muted'}">${r.evaluation ? '已评价' : '待评价'}</span></td>
      <td><button class="btn sm ghost" data-nav="#/mentor/records/${r.id}">查看 / 评价</button></td>
    </tr>`).join('');
  const filterTh = (label, key, options, current) => `
    <th>
      <details class="filter-drop">
        <summary>${label} ${ICONS.chevronDown}</summary>
        <div class="filter-menu">
          ${options.map(([v, t]) => `<button data-action="timeFilter" data-key="${key}" data-value="${v}" class="${current === v ? 'active' : ''}">${t}</button>`).join('')}
        </div>
      </details>
    </th>`;
  const nameOptions = [['all', '全部学员']].concat(INTERNS.map((i) => [i.name, i.name]));
  const timeOptions = [['all', '全部时间'], ['today', '今天'], ['week', '本周'], ['earlier', '更早']];
  const statusOptions = [['all', '全部状态'], ['done', '已评价'], ['todo', '待评价']];
  const selIntern = INTERNS.find((i) => i.id === state.mentor.selected) || INTERNS[0];
  const modTiles = [
    { key: 'business', name: '通用业务学习', icon: ICONS.book },
    { key: 'communication', name: '沟通表达实战', icon: ICONS.mic },
    { key: 'time', name: '任务统筹与时间管理', icon: ICONS.clock },
  ].map((m) => `
    <button class="student-module-tile" data-nav="#/mentor/records/${selIntern.id}/${m.key}">
      <span class="tile-icon">${m.icon}</span><b>${m.name}</b>
    </button>`).join('');
  const content = `
    <div class="stat-row">
      <div class="stat"><span>历史测评记录</span><b>${records.length}<em>份</em></b></div>
      <div class="stat"><span>已填写评价</span><b>${records.filter((r) => r.evaluation).length}<em>份</em></b></div>
      <div class="stat"><span>待评价</span><b>${records.filter((r) => !r.evaluation).length}<em>份</em></b></div>
      <div class="stat"><span>平均总分</span><b>${Math.round(records.reduce((s, r) => s + r.scores.m1 + r.scores.m2 + r.scores.m3, 0) / Math.max(1, records.length))}<em>分</em></b></div>
    </div>
    <div class="card">
      <div class="card-title"><h3><span class="dot"></span>带教视角测评记录</h3></div>
      <div class="field" style="max-width:300px;margin-bottom:14px">
        <label>选择学生</label>
        <select data-action="mentorStudentSelect">
          ${INTERNS.map((i) => `<option value="${i.id}" ${state.mentor.selected === i.id ? 'selected' : ''}>${i.name} · ${i.dept}</option>`).join('')}
        </select>
      </div>
      <div class="module-row3">${modTiles}</div>
    </div>
    <div class="card" style="flex:1">
      <details class="history-collapse records-history" ${recordsHistoryOpen ? 'open' : ''}>
        <summary class="history-summary" data-action="toggleRecordsHistory">
          <h3>全部历史测评记录</h3>
          <span class="history-arrow">›</span>
        </summary>
        <table class="mentor-table" style="margin-top:8px">
          <thead><tr>
            ${filterTh('学员', 'name', nameOptions, timeFilter.name)}
            ${filterTh('测评时间', 'time', timeOptions, timeFilter.time)}
            <th>模块一</th><th>模块二</th><th>模块三</th><th>总分</th>
            ${filterTh('评价状态', 'status', statusOptions, timeFilter.status)}
            <th>操作</th>
          </tr></thead>
          <tbody>${rows || '<tr><td colspan="8" style="text-align:center;color:var(--text2)">没有符合条件的记录</td></tr>'}</tbody>
        </table>
      </details>
    </div>`;
  return shell('mentor', 'records', '测评记录', '带教视角 · 任务统筹与时间管理测评记录与评价', content);
}

function renderTimeRecordDetail(id) {
  const rec = state.timeRecords.find((r) => r.id === id);
  if (!rec) return renderTimeRecords();
  const dims = [
    ['任务优先级判断', timePct('m1', rec.scores.m1)],
    ['冲突情景决策', timePct('m2', rec.scores.m2)],
    ['日程排布规划', timePct('m3', rec.scores.m3)],
  ];
  const content = `
    <div class="chart-wrap">
      <div class="card chart-card" style="flex:0 0 340px">
        <div class="card-title"><h3><span class="dot"></span>${rec.name} · 能力雷达图</h3></div>
        ${radarSvg(dims)}
      </div>
      <div class="card chart-card" style="flex:1;min-width:420px">
        <div class="card-title"><h3><span class="dot"></span>测评成绩</h3><span class="badge">${rec.time}</span></div>
        <div class="stat-row">
          <div class="stat"><span>任务优先级判断</span><b>${rec.scores.m1}<em>/16</em></b></div>
          <div class="stat"><span>冲突情景决策</span><b>${rec.scores.m2}<em>/12</em></b></div>
          <div class="stat"><span>日程排布规划</span><b>${rec.scores.m3}<em>/4</em></b></div>
        </div>
        ${rec.dragCount !== undefined ? `<div class="comment-box" style="margin-top:10px">模块一拖拽调整 ${rec.dragCount} 次（行为日志）。</div>` : ''}
      </div>
    </div>
    <div class="card">
      <div class="card-title"><h3><span class="dot"></span>带教评价</h3><span class="badge ${rec.evaluation ? 'green' : ''}">${rec.evaluation ? `已保存 · ${rec.evaluatedAt}` : '未填写'}</span></div>
      <div class="tag-btns" style="margin-bottom:14px">
        ${EVAL_TAGS.map((t) => `<button class="chip" style="cursor:pointer" data-action="evalTag" data-text="${esc(t)}">${esc(t)}</button>`).join('')}
      </div>
      <form data-action="saveEval" data-id="${rec.id}">
        <div class="field">
          <label>评价内容（可自定义编辑）</label>
          <textarea name="eval" style="min-height:110px" placeholder="填写对学员任务统筹与时间管理能力的评价…">${esc(rec.evaluation)}</textarea>
        </div>
        <div style="margin-top:14px;display:flex;gap:10px">
          <button class="btn" type="submit">保存评价</button>
          <button class="btn ghost" type="button" data-nav="#/mentor/records">返回记录列表</button>
        </div>
      </form>
    </div>`;
  return shell('mentor', 'records', '测评记录 · 详情', '测评记录 / <b>评价与查看</b>', content);
}

/* ---------- 带教视角：按学生查看三大模块数据 ---------- */
function renderMentorStudentModule(sid, mod) {
  const intern = INTERNS.find((i) => i.id === sid) || INTERNS[0];
  if (mod === 'business') return renderMentorStudentBusiness(intern);
  if (mod === 'communication') return renderMentorStudentComm(intern);
  return renderMentorStudentTime(intern);
}

function renderMentorStudentBusiness(intern) {
  const evalText = state.mentor.businessEval ? (state.mentor.businessEval[intern.id] || '') : '';
  const reportHtml = intern.id === 'i1'
    ? dataReportSections(false)
    : `<div class="card"><p style="font-size:13px;color:var(--text2)">该学员暂无通用业务学习训练数据</p></div>`;
  const content = `
    ${backBtn('#/mentor/records', '返回上一页')}
    <div class="page-hero">
      <div>
        <h3>${intern.name} · 通用业务学习训练报告</h3>
        <p>来源于学员端「模块训练 / 通用业务学习」的训练报告，数据为学员真实训练记录</p>
      </div>
    </div>
    ${reportHtml}
    <div class="card">
      <div class="card-title"><h3><span class="dot"></span>带教评价</h3><span class="badge ${evalText ? 'green' : 'muted'}">${evalText ? '已填写' : '未填写'}</span></div>
      ${evalText ? `<div class="comment-box">${esc(evalText)}</div>` : ''}
      <form data-action="mentorBizEval" data-sid="${intern.id}" style="margin-top:12px">
        <textarea name="eval" style="min-height:100px" placeholder="填写对该学员通用业务学习训练的评价…">${esc(evalText)}</textarea>
        <button class="btn sm" type="submit" style="margin-top:10px">保存评价并同步学员</button>
      </form>
    </div>`;
  return shell('mentor', 'records', `${intern.name} · 通用业务学习`, '带教视角测评记录 / <b>通用业务学习</b>', content);
}

function renderMentorStudentComm(intern) {
  const records = state.comm.records.filter((r) => r.internId === intern.id).slice().sort((a, b) => (b.startedAt || '').localeCompare(a.startedAt || ''));
  const rows = records.map((r) => `
    <tr>
      <td><b style="color:var(--navy)">${r.scenarioTitle}</b></td>
      <td><span class="badge muted">${COMM_DIFF[r.difficulty] ? COMM_DIFF[r.difficulty].label : r.difficulty}</span></td>
      <td style="color:var(--text2)">${r.startedAt}</td>
      <td><b>${r.status === 'finished' ? r.total : '—'}</b></td>
      <td><span class="badge ${r.mentorFeedback ? 'green' : 'muted'}">${r.mentorFeedback ? '已反馈' : '待反馈'}</span></td>
      <td><button class="btn sm ghost" data-nav="#/mentor/comm/${r.id}">查看报告 / 反馈</button></td>
    </tr>`).join('');
  const content = `
    ${backBtn('#/mentor/records', '返回上一页')}
    <div class="page-hero">
      <div>
        <h3>${intern.name} · 沟通表达实战实训档案</h3>
        <p>来源于学员端「模块训练 / 沟通表达实战」的实训档案，点击查看报告后可输入人工反馈并同步学员</p>
      </div>
    </div>
    <div class="card">
      <table class="mentor-table">
        <thead><tr><th>场景</th><th>难度</th><th>时间</th><th>总分</th><th>人工反馈</th><th>操作</th></tr></thead>
        <tbody>${rows || '<tr><td colspan="6" style="text-align:center;color:var(--text2)">该学员暂无沟通实训记录</td></tr>'}</tbody>
      </table>
    </div>`;
  return shell('mentor', 'records', `${intern.name} · 沟通表达实战`, '带教视角测评记录 / <b>沟通表达实战</b>', content);
}

function renderMentorStudentTime(intern) {
  const records = state.timeRecords.filter((r) => r.internId === intern.id).slice().sort((a, b) => (b.time || '').localeCompare(a.time || ''));
  const rows = records.map((r) => `
    <tr>
      <td style="color:var(--text2)">${r.time}</td>
      <td><b>${r.scores.m1}<span style="color:var(--text2)">/16</span></b></td>
      <td><b>${r.scores.m2}<span style="color:var(--text2)">/12</span></b></td>
      <td><b>${r.scores.m3}<span style="color:var(--text2)">/4</span></b></td>
      <td><b style="color:var(--blue)">${r.scores.m1 + r.scores.m2 + r.scores.m3}<span style="color:var(--text2)">/32</span></b></td>
      <td><span class="badge ${r.evaluation ? 'green' : 'muted'}">${r.evaluation ? '已评价' : '待评价'}</span></td>
      <td><button class="btn sm ghost" data-nav="#/mentor/records/${r.id}">查看报告 / 反馈</button></td>
    </tr>`).join('');
  const content = `
    ${backBtn('#/mentor/records', '返回上一页')}
    <div class="page-hero">
      <div>
        <h3>${intern.name} · 任务统筹与时间管理历史记录</h3>
        <p>来源于学员端「任务统筹与时间管理」的历史记录，点击查看报告后可输入人工反馈并同步学员</p>
      </div>
    </div>
    <div class="card">
      <table class="mentor-table">
        <thead><tr><th>测评时间</th><th>模块一</th><th>模块二</th><th>模块三</th><th>总分</th><th>评价状态</th><th>操作</th></tr></thead>
        <tbody>${rows || '<tr><td colspan="7" style="text-align:center;color:var(--text2)">该学员暂无任务统筹测评记录</td></tr>'}</tbody>
      </table>
    </div>`;
  return shell('mentor', 'records', `${intern.name} · 任务统筹与时间管理`, '带教视角测评记录 / <b>任务统筹与时间管理</b>', content);
}

/* ---------- 页面：带教看板 ---------- */
function renderMentorDashboard() {
  const sel = INTERNS.find((i) => i.id === state.mentor.selected) || INTERNS[0];
  const mentorComment = (state.mentor.comments && state.mentor.comments[sel.id]) || null;
  const pendingReview = INTERNS.length;
  const content = `
    <div class="stat-row">
      <div class="stat"><span>在训实习生</span><b>12<em>人</em></b></div>
      <div class="stat"><span>平均通过率</span><b>88<em>%</em></b></div>
      <div class="stat"><span>待复核测评</span><b>3<em>份</em></b></div>
      <div class="stat"><span>待处理留言</span><b>2<em>条</em></b></div>
    </div>
    <div class="card" style="flex:1">
      <div class="card-title"><h3><span class="dot"></span>实习生学习情况</h3><span class="badge">成果自动同步</span></div>
      <table class="mentor-table">
        <thead><tr><th>实习生</th><th>培训进度</th><th>测评均分</th><th>通过率</th><th>近期短板</th><th>操作</th></tr></thead>
        <tbody>
          ${INTERNS.map((i) => `
            <tr>
              <td><div class="intern-cell">${initialAvatar(i.name, 'mini-avatar')}<div><b>${i.name}</b><span>${i.dept}</span></div></div></td>
              <td><div style="width:120px">${bar('', i.progress, false)}</div><span style="font-size:12px;color:var(--blue);font-weight:700">${i.progress}%</span></td>
              <td><b style="color:var(--navy)">${i.avg} 分</b></td>
              <td>${i.pass}%</td>
              <td><span class="chip warn">${i.weakness}</span></td>
              <td><button class="btn sm ghost" data-action="selectIntern" data-id="${i.id}">查看详情</button></td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div class="card">
      <div class="card-title">
        <h3><span class="dot"></span>${sel.name} · 能力详情与带教反馈</h3>
      </div>
      <div class="summary-grid">
        <div class="summary-col">
          <h4>${ICONS.check} 优势亮点</h4>
          <div class="tags"><span class="chip">纪要提炼准确</span><span class="chip">学习自主性强</span></div>
          <h4 style="margin-top:14px;color:var(--warn)">短板待提升</h4>
          <div class="tags"><span class="chip warn">${sel.weakness}</span></div>
        </div>
      </div>
      ${mentorComment ? `<div class="comment-box" style="margin-top:14px"><div style="font-weight:700;color:var(--navy)">带教点评 · ${esc(mentorComment.time)}</div><div style="margin-top:4px">${esc(mentorComment.text)}</div></div>` : ''}
      <form class="chat-input" data-action="sendMentorComment" style="margin-top:14px">
        <input name="text" placeholder="补充点评 / 个性化指导…" autocomplete="off" />
        <button class="btn sm" type="submit">发送点评</button>
      </form>
    </div>`;
  return shell('mentor', 'dashboard', '实习生看板', '带教视角 · 全部学习成果与测评数据已自动同步', content);
}

/* ---------- 页面：带教消息中心 ---------- */
function renderMentorMessages(id) {
  if (!id) {
    const convs = INTERNS.map((i) => {
      const list = state.chats[i.id] || [];
      const last = list[list.length - 1];
      return { i, last, unread: state.unread[i.id] || 0 };
    });
    const unreadTotal = convs.reduce((s, c) => s + c.unread, 0);
    const content = `
      <div class="card">
        <div class="card-title">
          <h3><span class="dot"></span>实习生留言</h3>
          <span class="badge">${unreadTotal} 条未读</span>
        </div>
        <div class="conv-list">
          ${convs.map(({ i, last, unread }) => `
            <button class="conv-item" data-nav="#/mentor/messages/${i.id}">
              ${initialAvatar(i.name, 'mini-avatar')}
              <div style="flex:1;min-width:0">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <b>${i.name} · ${i.dept}</b>
                  <span style="font-size:11px;color:var(--text2)">${last ? last.time : ''}</span>
                </div>
                <div style="font-size:12px;color:var(--text2);margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:620px">
                  ${last ? (last.from === 'mentor' ? '（我）' : '') + esc(last.text) : '暂无留言'}
                </div>
              </div>
              ${unread ? `<span class="badge">${unread} 条未读</span>` : ''}
            </button>`).join('')}
        </div>
      </div>`;
    return shell('mentor', 'messages', '消息中心', '带教视角 · 实习生留言，点击进入会话手动回复', content);
  }

  const intern = INTERNS.find((x) => x.id === id) || INTERNS[0];
  state.unread[id] = 0;
  saveState();
  const list = state.chats[id] || [];
  const msgs = list.map((m) => `
    <div class="msg ${m.from === 'mentor' ? 'me' : 'other'}">
      <div class="meta">${m.from === 'mentor' ? '王启明（带教老师）' : intern.name} · ${m.time}</div>
      ${esc(m.text)}
    </div>`).join('');
  const content = `
    <div class="card chat-area" style="min-height:520px">
      <div class="card-title">
        <h3><span class="dot"></span>${intern.name} · ${intern.dept}</h3>
        <button class="btn sm ghost" data-nav="#/mentor/messages">${ICONS.back} 返回列表</button>
      </div>
      <div class="thread" style="min-height:0;max-height:none">${msgs || '<div style="color:var(--text2);font-size:13px">暂无留言</div>'}</div>
      <form class="chat-input" data-action="sendMentorReply" data-id="${id}">
        <input name="text" placeholder="输入回复内容…" autocomplete="off" />
        <button class="chat-history-btn" type="button" data-action="chatHistory" title="查看历史记录">${ICONS.history} 历史记录</button>
        <button class="btn sm" type="submit">发送回复</button>
      </form>
    </div>`;
  return shell('mentor', 'messages', `与 ${intern.name} 的消息`, '消息中心 / <b>会话详情</b>', content);
}

/* ---------- 页面：素材管理 ---------- */
function renderMaterials() {
  const list = state.materials[materialTab] || [];
  const titles = { files: '内部培训文件', ppt: '汇报 PPT 模板', themes: '训练主题库' };
  const content = `
    <div class="material-tabs">
      ${Object.keys(titles).map((k) => `<button class="tab-pill ${materialTab === k ? 'active' : ''}" data-action="materialTab" data-tab="${k}">${titles[k]}</button>`).join('')}
    </div>
    <div class="upload-zone" data-action="uploadClick">
      <div style="font-size:15px;margin-bottom:4px">点击上传新素材</div>
      <div>支持 pdf / docx / pptx，<b>仅限通用培训文件</b>，上传后自动加密、仅内部展示</div>
      <input type="file" data-action="uploadFile" style="display:none" />
    </div>
    <div class="material-list">
      ${list.map((m, i) => `
        <div class="material-item">
          <div class="file-icon">${m.name.split('.').pop().toUpperCase().slice(0, 4)}</div>
          <div class="file-info"><b>${esc(m.name)}</b><span>${esc(m.meta)} · ${esc(m.size)}</span></div>
          <button class="btn sm ghost" data-action="materialEdit" data-i="${i}">编辑</button>
          <button class="btn sm ghost" data-action="materialDelete" data-i="${i}">删除</button>
        </div>`).join('')}
    </div>
    <div class="card" style="font-size:12px;color:var(--text2);line-height:1.8">
      ${ICONS.shield} 安全规则：仅带教账号拥有上传/编辑权限；实习生仅可在线查看学习；全程关闭下载、截图导出、文字复制、外链分享；所有内部素材仅用于内部学习测评，管理员可溯源全部浏览记录。
    </div>`;
  return shell('mentor', 'materials', '素材管理', '带教视角 · 培训文件 / 汇报模板 / 训练主题库', content);
}

/* ---------- 路由 ---------- */
function parseRoute() {
  const h = location.hash || '#/login';
  const parts = h.split('/').filter(Boolean).slice(1); // 去掉 '#'
  return { path: h, parts };
}

function render() {
  clearWritingTimer();
  clearCommTimers();
  const { parts } = parseRoute();
  const app = document.getElementById('app');
  let html;
  try {
    if (parts.length === 0 || parts[0] === 'login') {
      html = renderLogin();
    } else if (parts[0] === 'intern') {
      if (parts[1] === 'dashboard') html = renderInternDashboard();
      else if (parts[1] === 'modules') html = renderInternModules();
      else if (parts[1] === 'messages') html = renderInternMessages();
      else if (parts[1] === 'business') {
        if (!parts[2]) html = renderBusinessHome();
        else if (parts[2] === 'knowledge') html = renderKnowledge();
        else if (parts[2] === 'quiz') html = renderQuiz();
        else if (parts[2] === 'writing') html = renderWriting();
        else if (parts[2] === 'report') html = renderReport();
        else if (parts[2] === 'report-form') html = renderReportForm();
        else if (parts[2] === 'data') html = renderDataReport();
        else html = renderBusinessHome();
      } else if (parts[1] === 'communication') {
        if (!parts[2]) html = renderCommunication();
        else if (parts[2] === 'chat') html = renderCommChat(parts[3]);
        else if (parts[2] === 'report') html = renderCommReport(parts[3]);
        else html = renderCommunication();
      } else if (parts[1] === 'time') {
        if (!parts[2]) html = renderTime();
        else if (parts[2] === 'm1') html = renderTimeM1();
        else if (parts[2] === 'm2') html = renderTimeM2();
        else if (parts[2] === 'm3') html = renderTimeM3();
        else if (parts[2] === 'report') html = renderTimeReport(parts[3] || null);
        else if (parts[2] === 'answers') html = renderTimeAnswers(parts[3]);
        else html = renderTime();
      }
      else html = renderInternDashboard();
    } else if (parts[0] === 'mentor') {
      if (parts[1] === 'dashboard') html = renderMentorDashboard();
      else if (parts[1] === 'messages') html = renderMentorMessages(parts[2] || null);
      else if (parts[1] === 'records') {
        if (parts[3]) html = renderMentorStudentModule(parts[2], parts[3]);
        else html = parts[2] ? renderTimeRecordDetail(parts[2]) : renderTimeRecords();
      }
      else if (parts[1] === 'comm') html = parts[2] ? renderMentorCommDetail(parts[2]) : renderMentorComm();
      else if (parts[1] === 'materials') html = renderMaterials();
      else html = renderMentorDashboard();
    } else {
      html = renderLogin();
    }
  } catch (err) {
    console.error(err);
    html = `<div style="padding:60px;text-align:center;color:var(--text2)">页面渲染出错，请刷新重试</div>`;
  }
  app.innerHTML = html;
  // 写作训练计时器
  if (parts.length >= 3 && parts[1] === 'business' && parts[2] === 'writing' && writingPhase === 'sim' && writingLeft > 0) {
    startWritingTimer();
  }
  // 沟通实训计时器
  if (parts.length >= 3 && parts[1] === 'communication' && parts[2] === 'chat') {
    startCommTimers();
  }
  // AI 增强（未配置时自动跳过）：看板长短板总结 / 训练报告 AI 解读
  if (aiOn()) {
    if (parts[0] === 'intern' && parts[1] === 'dashboard') refreshAISummary();
    if (parts[0] === 'intern' && parts[1] === 'business' && parts[2] === 'data') refreshAIReportNote();
  }
}

/* ---------- AI 接口：结果规范化与页面增强（未配置时不影响任何现有逻辑） ---------- */
function clampNum(v, lo, hi) {
  const n = Number(v);
  if (!isFinite(n)) return 0;
  return Math.max(lo, Math.min(hi, Math.round(n)));
}

function normalizeAiDims(input, order) {
  const out = [];
  if (Array.isArray(input)) {
    input.forEach((d) => {
      if (Array.isArray(d) && d.length >= 2) out.push([String(d[0]), clampNum(d[1], 0, 100)]);
      else if (d && typeof d === 'object' && d.name != null) out.push([String(d.name), clampNum(d.score != null ? d.score : d.value, 0, 100)]);
    });
  } else if (input && typeof input === 'object') {
    Object.keys(input).forEach((k) => { if (typeof input[k] === 'number') out.push([k, clampNum(input[k], 0, 100)]); });
  }
  if (order) {
    const byName = {};
    out.forEach(([n, v]) => { byName[n] = v; });
    const merged = [];
    order.forEach((n) => { const v = byName[n]; merged.push([n, v != null ? v : 0]); });
    out.forEach(([n, v]) => { if (order.indexOf(n) === -1) merged.push([n, v]); });
    return merged;
  }
  return out;
}

function normalizeAiWriting(r, rule) {
  const order = ['格式规范性', '内容完整性', '逻辑清晰度', '信息提炼准确度', '语言正式得体度', '待办事项明确度'];
  return {
    total: clampNum(r.total, 0, 100),
    dims: normalizeAiDims(r.dims, order),
    highlights: Array.isArray(r.highlights) ? r.highlights.slice(0, 6) : [],
    fix: Array.isArray(r.fix) ? r.fix.slice(0, 6) : [],
    rule,
    ruleName: rule === 'doc' ? '公文' : '纪要',
  };
}

function normalizeAiReport(r) {
  const order = ['内容完整性', '复盘逻辑性', '规划合理性'];
  return {
    total: clampNum(r.total, 0, 100),
    dims: normalizeAiDims(r.dims, order),
    highlights: Array.isArray(r.highlights) ? r.highlights.slice(0, 6) : [],
    fix: Array.isArray(r.fix) ? r.fix.slice(0, 6) : [],
  };
}

function normalizeAiComm(r) {
  const keys = ['objection', 'mining', 'compliance', 'logic'];
  const dims = { objection: 0, mining: 0, compliance: 0, logic: 0 };
  if (r.dims) {
    if (Array.isArray(r.dims)) {
      r.dims.forEach((d) => {
        if (Array.isArray(d) && keys.indexOf(d[0]) > -1) dims[d[0]] = clampNum(d[1], 0, 100);
        else if (d && typeof d === 'object' && keys.indexOf(d.name) > -1) dims[d.name] = clampNum(d.score != null ? d.score : d.value, 0, 100);
      });
    } else {
      keys.forEach((k) => { if (r.dims[k] != null) dims[k] = clampNum(r.dims[k], 0, 100); });
    }
  }
  const total = r.total != null
    ? clampNum(r.total, 0, 100)
    : Math.round(dims.objection * 0.4 + dims.mining * 0.25 + dims.compliance * 0.25 + dims.logic * 0.1);
  return {
    dims,
    total,
    problems: Array.isArray(r.problems) ? r.problems.slice(0, 5) : [],
    suggestions: Array.isArray(r.suggestions) ? r.suggestions.slice(0, 5) : [],
  };
}

function normalizeAiQuiz(qs) {
  const out = [];
  (qs || []).slice(0, 4).forEach((q) => {
    if (!q || !q.q) return;
    const opts = (Array.isArray(q.options) ? q.options : []).filter(Boolean).slice(0, 4);
    if (opts.length < 2) return;
    let ans = 0;
    if (typeof q.answer === 'number') ans = Math.max(0, Math.min(opts.length - 1, Math.floor(q.answer)));
    else if (typeof q.answer === 'string') {
      const up = q.answer.trim().toUpperCase();
      const idx = 'ABCD'.indexOf(up);
      if (idx > -1) ans = idx;
      else {
        const n = parseInt(up, 10) - 1;
        ans = isFinite(n) ? Math.max(0, Math.min(opts.length - 1, n)) : 0;
      }
    }
    out.push({ q: String(q.q), options: opts, answer: ans });
  });
  return out;
}

/* 情况看板 · 长短板总结：由 AI 基于真实训练数据生成 */
function refreshAISummary() {
  const it = state.intern;
  AIT.aiSummary({
    progress: progressOf(),
    scores: {
      quiz: it.quizDone ? (it.quizScore || 0) : null,
      writing: it.writingDone && it.writingResult ? it.writingResult.total : null,
      report: it.reportDone && it.reportResult ? it.reportResult.total : null,
    },
    commCount: (state.comm.records || []).filter((r) => r.internId === 'i1').length,
    timeCount: (state.timeRecords || []).filter((r) => r.internId === 'i1').length,
  }).then((r) => {
    if (!r) return;
    const st = document.getElementById('ai-strengths');
    const wk = document.getElementById('ai-weaknesses');
    const adv = document.getElementById('ai-advice');
    if (st && Array.isArray(r.strengths) && r.strengths.length) st.innerHTML = r.strengths.map((s) => `<span class="tag-strong">${esc(s)}</span>`).join('');
    if (wk && Array.isArray(r.weaknesses) && r.weaknesses.length) wk.innerHTML = r.weaknesses.map((s) => `<span class="tag-warm">${esc(s)}</span>`).join('');
    if (adv && r.advice) adv.innerHTML = `<span class="mark">※</span><span style="flex:1">${esc(r.advice).replace(/\n/g, '<br/>')}</span>`;
  }).catch(() => {});
}

/* 训练报告 · AI 能力解读 */
function refreshAIReportNote() {
  const it = state.intern;
  AIT.aiTrainingReport({
    modules: [
      { name: '企业认知', score: it.quizDone ? (it.quizScore || 0) : null },
      { name: '文书处理', score: it.writingDone && it.writingResult ? it.writingResult.total : null },
      { name: '汇报复盘', score: it.reportDone && it.reportResult ? it.reportResult.total : null },
    ],
  }).then((r) => {
    if (!r) return;
    const body = document.getElementById('ai-report-note-body');
    const badge = document.getElementById('ai-report-note-badge');
    if (badge) badge.textContent = 'AI 模型分析';
    if (body) {
      body.innerHTML =
        `<div style="line-height:1.9;color:var(--text)">${esc(r.summary || '').replace(/\n/g, '<br/>')}</div>` +
        (Array.isArray(r.suggestions) && r.suggestions.length
          ? `<div style="margin-top:10px;font-size:13px;color:var(--navy);font-weight:700">后续建议</div>` +
            r.suggestions.map((s) => `<div style="font-size:13px;color:var(--text);margin-top:4px">· ${esc(s)}</div>`).join('')
          : '');
    }
  }).catch(() => {
    const body = document.getElementById('ai-report-note-body');
    if (body) body.textContent = 'AI 解读调用失败，已保留本地数据分析';
  });
}

/* ---------- 交互处理 ---------- */
function toast(msg, type = '') {
  const root = document.getElementById('toast-root');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; setTimeout(() => el.remove(), 300); }, 2600);
}

function clearWritingTimer() {
  if (writingTimer) { clearInterval(writingTimer); writingTimer = null; }
}

function startWritingTimer() {
  clearWritingTimer();
  writingTimer = setInterval(() => {
    const el = document.getElementById('w-timer');
    writingLeft -= 1;
    if (el) el.textContent = fmtTime(Math.max(0, writingLeft));
    if (writingLeft <= 0) {
      clearWritingTimer();
      submitWriting(''); // 超时自动提交
    }
  }, 1000);
}

function submitWriting(text) {
  const rule = writingCtx && writingCtx.rule ? writingCtx.rule : 'audio';
  state.intern.writingResult = evaluateWriting(text, rule);
  state.intern.writingDone = true;
  state.intern.writingAiRefined = false;
  saveState();
  writingPhase = 'result';
  render();
  toast(text ? '作业已提交，AI 六维评分完成' : '训练超时，已自动提交当前内容', 'ok');
  // AI 接口已启用：由大模型按最新内容重新评分，失败时保留规则引擎结果
  if (aiOn()) {
    AIT.aiEvaluateWriting({
      rule,
      ruleName: rule === 'doc' ? '公文' : '纪要',
      content: text,
      theme: writingCtx && writingCtx.theme ? writingCtx.theme.name : '',
    }).then((r) => {
      if (!r || !r.dims) return;
      state.intern.writingResult = normalizeAiWriting(r, rule);
      state.intern.writingAiRefined = true;
      saveState();
      if (writingPhase === 'result' && location.hash.indexOf('#/intern/business/writing') === 0) render();
      toast('AI 智能评分已更新', 'ok');
    }).catch(() => {});
  }
}

document.getElementById('app').addEventListener('click', (e) => {
  const nav = e.target.closest('[data-nav]');
  if (nav) {
    e.preventDefault();
    location.hash = nav.getAttribute('data-nav');
    return;
  }
  const roleEl = e.target.closest('[data-role]');
  if (roleEl) {
    state.role = roleEl.dataset.role;
    saveState();
    location.hash = state.role === 'intern' ? '#/intern/dashboard' : '#/mentor/dashboard';
    return;
  }
  const pill = e.target.closest('[data-pill]');
  if (pill) {
    document.querySelectorAll(`[data-pill="${pill.dataset.pill}"]`).forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    const form = pill.closest('form');
    const hidden = form.querySelector(`input[name="${pill.dataset.pill}"]`);
    if (hidden) hidden.value = pill.dataset.val;
    if (pill.dataset.pill === 'wtype') {
      // 切换训练类型：重建主题下拉（清空原选项），恢复首个主题
      const sel = form.querySelector('select[name="wtheme"]');
      if (sel) {
        const themes = WRITING_THEMES[pill.dataset.val] || WRITING_THEMES.audio;
        sel.innerHTML = themes.map((t) => `<option value="${t.id}">${t.name}</option>`).join('');
        sel.value = themes[0].id;
      }
      // 时长默认恢复 10 分钟，防止上一类型设置残留
      document.querySelectorAll('[data-pill="wtime"]').forEach((p) => p.classList.toggle('active', p.dataset.val === '10'));
      const wt = form.querySelector('input[name="wtime"]');
      if (wt) wt.value = '10';
    }
    return;
  }
  const act = e.target.closest('[data-action]');
  if (!act) return;
  const a = act.dataset.action;
  switch (a) {
    case 'switchRole':
      location.hash = '#/login';
      break;
    case 'chatHistory': {
      const thread = document.querySelector('.chat-area .thread');
      if (thread) thread.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }
    case 'beginQuiz':
      aiQuizSet = null;
      knowledgeSetIndex = Math.floor(Math.random() * KQUIZ_SETS.length); // 每次随机抽取一套
      quizAnswers = {};
      location.hash = '#/intern/business/quiz';
      break;
    case 'retakeQuiz':
      state.intern.quizDone = false;
      saveState();
      aiQuizSet = null;
      knowledgeSetIndex = Math.floor(Math.random() * KQUIZ_SETS.length); // 重新测评随机换一套
      quizAnswers = {};
      location.hash = '#/intern/business/quiz';
      break;
    case 'aiGenerateQuiz':
      if (!aiOn()) break;
      AIT.aiGenerateQuiz({
        materials: (state.materials.files || []).slice(0, 4).map((f) => f.name),
        count: 4,
        type: 'choice',
      }).then((r) => {
        const qs = normalizeAiQuiz(r && r.questions);
        if (qs.length >= 4) {
          aiQuizSet = { title: 'AI 智能出题 · 随堂测验', questions: qs };
          quizAnswers = {};
          location.hash = '#/intern/business/quiz';
          toast('AI 已基于内部培训文件生成新试题', 'ok');
        } else {
          toast('AI 出题未返回有效题目，已保留本地题库', 'warn');
        }
      }).catch(() => toast('AI 出题失败，已保留本地题库', 'warn'));
      break;
    case 'pick': {
      const q = Number(act.dataset.q), o = Number(act.dataset.o);
      quizAnswers[q] = o;
      // 仅局部更新选中态，避免整页重渲染导致滚动跳回顶部
      const quizCard = act.closest('.quiz-card');
      if (quizCard) {
        quizCard.querySelectorAll('.option').forEach((btn, idx) => {
          btn.classList.toggle('selected', idx === o);
        });
      }
      const set = aiQuizSet || KQUIZ_SETS[knowledgeSetIndex] || KQUIZ_SETS[0];
      const submit = document.querySelector('[data-action="submitQuiz"]');
      if (submit) submit.disabled = Object.keys(quizAnswers).length < set.questions.length;
      break;
    }
    case 'submitQuiz': {
      let score = 0;
      const set = aiQuizSet || KQUIZ_SETS[knowledgeSetIndex] || KQUIZ_SETS[0];
      set.questions.forEach((q, i) => { if (quizAnswers[i] === q.answer) score += 25; });
      state.intern.quizDone = true;
      state.intern.quizScore = score;
      saveState();
      location.hash = '#/intern/business/knowledge';
      toast(`测评完成，得分 ${score} 分，已记录薄弱知识点并同步带教`, score >= 75 ? 'ok' : 'warn');
      break;
    }
    case 'downloadTpl':
      toast('演示模式：模板文件将在正式版中提供下载');
      break;
    case 'beginReport':
      location.hash = '#/intern/business/report-form';
      break;
    case 'writingAgain':
      writingPhase = 'setup';
      writingCtx = null;
      render();
      break;
    case 'writingCancel':
      writingPhase = 'setup';
      writingCtx = null;
      location.hash = '#/intern/business/writing';
      break;
    case 'commDiff':
      commDiffSel[act.dataset.scenario] = act.dataset.diff;
      render();
      break;
    case 'commStart':
      ensureCommSession(act.dataset.scenario, commDiffSel[act.dataset.scenario] || 'base');
      location.hash = '#/intern/communication/chat/' + act.dataset.scenario;
      break;
    case 'commEnd':
      if (commSession && commSession.status === 'running') endCommSession('finished');
      break;
    case 'commAbortBack':
      abortCommSession();
      break;
    case 'commRetrain':
      ensureCommSession(act.dataset.scenario, 'base');
      location.hash = '#/intern/communication/chat/' + act.dataset.scenario;
      break;
    case 'commPushTask': {
      const rec = state.comm.records.find((r) => r.id === act.dataset.id);
      if (rec) {
        rec.retrainTask = true;
        (state.chats.i1 = state.chats.i1 || []).push({ from: 'mentor', text: `带教给你推送了「${rec.scenarioTitle}」复训任务，请尽快完成二次实训。`, time: '刚刚' });
        state.unread.i1 = (state.unread.i1 || 0) + 1;
        state.internUnread = (state.internUnread || 0) + 1;
        saveState();
        render();
        toast('复训任务已推送给学员，实习生端已收到提醒', 'ok');
      }
      break;
    }
    case 'timePickTask':
      timeSelectedTask = timeSelectedTask === act.dataset.id ? null : act.dataset.id;
      render();
      break;
    case 'timePlaceQuad':
      if (timeSelectedTask && timeAttempt && timeAttempt.m1) {
        timeAttempt.m1.placed[timeSelectedTask] = act.dataset.q;
        timeAttempt.m1.dragCount += 1;
        timeSelectedTask = null;
        render();
      }
      break;
    case 'timeUnplaceQuad':
      if (timeAttempt && timeAttempt.m1 && timeAttempt.m1.placed[act.dataset.id]) {
        delete timeAttempt.m1.placed[act.dataset.id];
        timeAttempt.m1.dragCount += 1;
        render();
      }
      break;
    case 'timeSubmitM1':
      timeAttempt.m1.score = timeM1Score(timeAttempt.m1);
      timeAttempt.m1.submitted = true;
      saveState();
      render();
      toast(`模块一测评完成，得分 ${timeAttempt.m1.score}/16`, 'ok');
      break;
    case 'timeRetryM1':
      initTimeM1();
      render();
      break;
    case 'm2Pick': {
      const qi = Number(act.dataset.q);
      const oi = Number(act.dataset.o);
      const q = timeAttempt.m2.questions[qi];
      timeAttempt.m2.answers[qi] = q.options[oi];
      // 仅局部更新选中态，避免整页重渲染导致滚动跳回顶部
      const quizCard = act.closest('.quiz-card');
      if (quizCard) {
        quizCard.querySelectorAll('.option').forEach((btn, idx) => {
          btn.classList.toggle('selected', idx === oi);
        });
      }
      const submit = document.querySelector('[data-action="timeSubmitM2"]');
      if (submit) submit.disabled = Object.keys(timeAttempt.m2.answers).length < timeAttempt.m2.questions.length;
      saveState();
      break;
    }
    case 'timeSubmitM2':
      timeAttempt.m2.score = timeM2Score(timeAttempt.m2);
      timeAttempt.m2.submitted = true;
      saveState();
      render();
      toast(`模块二测评完成，得分 ${timeAttempt.m2.score}/12`, 'ok');
      break;
    case 'timeRetryM2':
      initTimeM2();
      render();
      break;
    case 'timePlaceSlot':
      if (timeSelectedTask && timeAttempt && timeAttempt.m3) {
        const si = Number(act.dataset.slot);
        if (!timeAttempt.m3.slots[si].includes(timeSelectedTask)) timeAttempt.m3.slots[si].push(timeSelectedTask);
        timeSelectedTask = null;
        render();
      }
      break;
    case 'timeUnplaceSlot':
      if (timeAttempt && timeAttempt.m3) {
        const si = Number(act.dataset.slot);
        const idx = timeAttempt.m3.slots[si].indexOf(act.dataset.id);
        if (idx > -1) timeAttempt.m3.slots[si].splice(idx, 1);
        render();
      }
      break;
    case 'timeClearSlots':
      if (timeAttempt && timeAttempt.m3) {
        Object.keys(timeAttempt.m3.slots).forEach((k) => { timeAttempt.m3.slots[k] = []; });
        render();
        toast('已一键清空所有时间槽，题库保持不变');
      }
      break;
    case 'timeSubmitM3':
      timeAttempt.m3.score = timeM3Score(timeAttempt.m3);
      timeAttempt.m3.submitted = true;
      saveState();
      render();
      toast(`模块三测评完成，得分 ${timeAttempt.m3.score}/4`, 'ok');
      break;
    case 'timeRetryM3':
      initTimeM3();
      render();
      break;
    case 'evalTag': {
      const ta = document.querySelector('textarea[name="eval"]');
      if (ta) ta.value = act.dataset.text;
      break;
    }
    case 'selectIntern':
      state.mentor.selected = act.dataset.id;
      saveState();
      render();
      break;
    case 'reviewPass':
      state.mentor.reviewed[act.dataset.id] = 'pass';
      saveState();
      render();
      toast('已复核通过，结果同步至实习生端口', 'ok');
      break;
    case 'reviewBack':
      state.mentor.reviewed[act.dataset.id] = 'back';
      saveState();
      render();
      toast('已退回修改，并附修改意见', 'warn');
      break;
    case 'materialTab':
      materialTab = act.dataset.tab;
      render();
      break;
    case 'timeFilter':
      timeFilter[act.dataset.key] = act.dataset.value;
      render();
      {
        const d = document.querySelector('.records-history');
        if (d) d.open = recordsHistoryOpen;
      }
      break;
    case 'toggleRecordsHistory':
      recordsHistoryOpen = !recordsHistoryOpen;
      break;
    case 'uploadClick':
      act.querySelector('input[type=file]').click();
      break;
    case 'materialEdit':
      toast('演示模式：编辑功能将在正式版开放');
      break;
    case 'materialDelete': {
      const i = Number(act.dataset.i);
      state.materials[materialTab].splice(i, 1);
      saveState();
      render();
      toast('素材已移除（演示）', 'warn');
      break;
    }
    default:
      break;
  }
});

document.getElementById('app').addEventListener('change', (e) => {
  const sel = e.target.closest('select[data-action="commFilter"]');
  if (sel) {
    commFilter[sel.dataset.key] = sel.value;
    const scrollPos = document.querySelector('.main') ? document.querySelector('.main').scrollTop : 0;
    render();
    const main = document.querySelector('.main');
    if (main) main.scrollTop = scrollPos;
    return;
  }
  const ms = e.target.closest('select[data-action="mentorStudentSelect"]');
  if (ms) {
    state.mentor.selected = ms.value;
    saveState();
    render();
    const d = document.querySelector('.records-history');
    if (d) d.open = recordsHistoryOpen;
    return;
  }
  const inp = e.target.closest('input[type=file]');
  if (!inp || !inp.files.length) return;
  const f = inp.files[0];
  const tabs = { files: '内部培训文件', ppt: '汇报 PPT 模板', themes: '训练主题库' };
  state.materials[materialTab].unshift({
    name: f.name,
    meta: `带教上传 · ${tabs[materialTab]} · 加密展示`,
    size: f.size > 1024 * 1024 ? (f.size / 1024 / 1024).toFixed(1) + ' MB' : Math.max(1, Math.round(f.size / 1024)) + ' KB',
  });
  saveState();
  render();
  toast('上传成功：素材已加密，仅限系统内展示', 'ok');
});

document.getElementById('app').addEventListener('submit', (e) => {
  const form = e.target.closest('form[data-action]');
  if (!form) return;
  e.preventDefault();
  const action = form.dataset.action;
  const fd = new FormData(form);
  if (action === 'sendChat') {
    const text = (fd.get('text') || '').trim();
    if (!text) return;
    (state.chats.i1 = state.chats.i1 || []).push({ from: 'intern', text, time: '刚刚' });
    state.unread.i1 = (state.unread.i1 || 0) + 1;
    saveState();
    render();
    toast('留言已发送，带教老师可在「消息」中查看并回复');
  } else if (action === 'commSend') {
    const text = (fd.get('text') || '').trim();
    if (!text) return;
    commOnUserSend(text);
  } else if (action === 'commSaveFeedback') {
    const rec = state.comm.records.find((r) => r.id === form.dataset.id);
    if (rec) {
      rec.mentorFeedback = (fd.get('eval') || '').trim();
      rec.mentorAt = new Date().toLocaleString('zh-CN', { hour12: false });
      rec.feedbackViewed = false;
      (state.chats.i1 = state.chats.i1 || []).push({ from: 'mentor', text: `带教老师已对你的沟通实训「${rec.scenarioTitle}」补充人工点评，请查看报告中的「带教人工反馈」。`, time: '刚刚' });
      state.unread.i1 = (state.unread.i1 || 0) + 1;
      state.internUnread = (state.internUnread || 0) + 1;
      saveState();
      render();
      toast(rec.mentorFeedback ? '人工反馈已保存，已通知实习生查看' : '已清空人工反馈', rec.mentorFeedback ? 'ok' : 'warn');
    }
  } else if (action === 'sendMentorReply') {
    const id = form.dataset.id || 'i1';
    const text = (fd.get('text') || '').trim();
    if (!text) return;
    (state.chats[id] = state.chats[id] || []).push({ from: 'mentor', text, time: '刚刚' });
    if (id === 'i1') state.internUnread = (state.internUnread || 0) + 1;
    saveState();
    render();
    toast('回复已发送，实习生可在「带教评语」中查看', 'ok');
  } else if (action === 'saveEval') {
    const id = form.dataset.id;
    const rec = state.timeRecords.find((r) => r.id === id);
    if (rec) {
      rec.evaluation = (fd.get('eval') || '').trim();
      rec.evaluatedAt = new Date().toLocaleString('zh-CN', { hour12: false });
      saveState();
      render();
      toast(rec.evaluation ? '评价已保存，学员端测评报告同步可见' : '已清空评价', rec.evaluation ? 'ok' : 'warn');
    }
  } else if (action === 'mentorBizEval') {
    const sid = form.dataset.sid;
    if (!state.mentor.businessEval) state.mentor.businessEval = {};
    state.mentor.businessEval[sid] = (fd.get('eval') || '').trim();
    saveState();
    render();
    toast(state.mentor.businessEval[sid] ? '评价已保存并同步至学员端训练报告' : '已清空评价', state.mentor.businessEval[sid] ? 'ok' : 'warn');
  } else if (action === 'sendMentorComment') {
    const text = (fd.get('text') || '').trim();
    if (!text) return;
    if (!state.mentor.comments) state.mentor.comments = {};
    state.mentor.comments[state.mentor.selected] = {
      text,
      time: new Date().toLocaleString('zh-CN', { hour12: false }),
    };
    saveState();
    render();
    toast('点评已更新至能力详情与带教反馈', 'ok');
  } else if (action === 'writingSetup') {
    const type = fd.get('wtype') || 'audio';
    const themeId = fd.get('wtheme');
    const theme = (WRITING_THEMES[type] || []).find((t) => t.id === themeId) || WRITING_THEMES[type][0];
    const time = Number(fd.get('wtime')) || 10;
    writingCtx = {
      type, theme, themeId: theme.id, material: theme.material, time,
      scoring: type === 'doc' ? '公文' : '纪要',
      rule: type === 'doc' ? 'doc' : 'audio',
    };
    writingLeft = time * 60;
    writingPhase = 'sim';
    render();
  } else if (action === 'writingSubmit') {
    const text = (fd.get('content') || '').trim();
    if (!text) { toast('请先完成内容再提交', 'warn'); return; }
    submitWriting(text);
  } else if (action === 'reportSubmit') {
    const kpi = (fd.get('kpi') || '').trim();
    const review = (fd.get('review') || '').trim();
    const plan = (fd.get('plan') || '').trim();
    if (!kpi || !review || !plan) { toast('三个板块都需要填写后才能测评', 'warn'); return; }
    state.intern.reportResult = evaluateReport(kpi, review, plan); // 每次提交按最新内容动态计算
    state.intern.reportDone = true;
    state.intern.reportAiRefined = false;
    saveState();
    location.hash = '#/intern/business/report';
    toast('汇报已提交，AI 测评完成', 'ok');
    // AI 接口已启用：由大模型按最新内容重新评分与点评，失败时保留规则引擎结果
    if (aiOn()) {
      AIT.aiEvaluateReport({ kpi, review, plan }).then((r) => {
        if (!r || !r.dims) return;
        state.intern.reportResult = normalizeAiReport(r);
        state.intern.reportAiRefined = true;
        saveState();
        if (location.hash === '#/intern/business/report') render();
        toast('AI 智能点评已更新', 'ok');
      }).catch(() => {});
    }
  }
});

/* 拖拽交互（模块一四象限 / 模块三时间槽） */
document.getElementById('app').addEventListener('dragstart', (e) => {
  const el = e.target.closest('[draggable="true"]');
  if (!el) return;
  e.dataTransfer.setData('text/plain', el.dataset.id);
  e.dataTransfer.effectAllowed = 'move';
  el.classList.add('dragging');
});
document.getElementById('app').addEventListener('dragend', (e) => {
  const el = e.target.closest('[draggable="true"]');
  if (el) el.classList.remove('dragging');
});
document.getElementById('app').addEventListener('dragover', (e) => {
  const zone = e.target.closest('[data-drop]');
  if (zone) { e.preventDefault(); zone.classList.add('over'); }
});
document.getElementById('app').addEventListener('dragleave', (e) => {
  const zone = e.target.closest('[data-drop]');
  if (zone) zone.classList.remove('over');
});
document.getElementById('app').addEventListener('drop', (e) => {
  e.preventDefault();
  const zone = e.target.closest('[data-drop]');
  if (!zone) return;
  zone.classList.remove('over');
  const id = e.dataTransfer.getData('text/plain');
  if (!id) return;
  if (zone.dataset.drop === 'quad') {
    if (timeAttempt && timeAttempt.m1 && !timeAttempt.m1.submitted) {
      timeAttempt.m1.placed[id] = zone.dataset.q;
      timeAttempt.m1.dragCount += 1;
      timeSelectedTask = null;
      render();
    }
  } else if (zone.dataset.drop === 'slot') {
    if (timeAttempt && timeAttempt.m3 && !timeAttempt.m3.submitted) {
      const si = Number(zone.dataset.slot);
      if (!timeAttempt.m3.slots[si].includes(id)) timeAttempt.m3.slots[si].push(id);
      timeSelectedTask = null;
      render();
    }
  }
});

/* ---------- 启动 ---------- */
window.addEventListener('hashchange', render);
render();
