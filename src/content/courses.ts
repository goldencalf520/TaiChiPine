export interface CourseWeek {
  week: number;
  theme: string;
  duration: string;
}

export interface Course {
  slug: string;
  title: string;
  level: "L0" | "L1" | "L2" | "L3" | "定制";
  tagline: string;
  summary: string;
  durationWeeks: number;
  sessionDuration: string;
  format: string;
  price: string;
  priceNote?: string;
  targetAudience: string[];
  notFor: string[];
  outcomes: string[];
  equipment: string[];
  contraindications: string[];
  syllabus: CourseWeek[];
  faq: { q: string; a: string }[];
  featured?: boolean;
}

export const courses: Course[] = [
  {
    slug: "free-7days",
    title: "松身七日",
    level: "L0",
    tagline: "7 天建立可持续的练习习惯",
    summary:
      "每天 20 分钟，从感受呼吸到释放肩颈，7 天带你建立一套可以在家持续练习的松身基础。",
    durationWeeks: 1,
    sessionDuration: "20 分钟/天",
    format: "免费录播",
    price: "免费",
    targetAudience: [
      "从未系统练习过的新手",
      "久坐肩颈僵硬的城市上班族",
      "想先体验再决定是否深入的人群",
    ],
    notFor: [
      "急性损伤期（扭伤、拉伤 48 小时内）",
      "需要高强度燃脂训练的人群",
      "期望 7 天治愈某种疾病的人群",
    ],
    outcomes: [
      "建立每日 20 分钟的练习节奏",
      "学会感受并释放肩颈、腰背的多余紧张",
      "掌握基础的呼吸与收功方法",
      "了解松身功体系的完整结构",
    ],
    equipment: ["一块瑜伽垫", "约 2 平米空间", "宽松舒适的衣物"],
    contraindications: [
      "急性损伤期",
      "发热或急性感染",
      "严重高血压未控制",
      "孕期请咨询后再练",
    ],
    syllabus: [
      { week: 1, theme: "Day 1：认识松——呼吸与觉察", duration: "20 min" },
      { week: 2, theme: "Day 2：肩颈的解锁", duration: "20 min" },
      { week: 3, theme: "Day 3：脊柱的流动", duration: "20 min" },
      { week: 4, theme: "Day 4：腰胯的松沉", duration: "20 min" },
      { week: 5, theme: "Day 5：整体的连贯", duration: "20 min" },
      { week: 6, theme: "Day 6：动静的结合", duration: "20 min" },
      { week: 7, theme: "Day 7：收功与日常", duration: "20 min" },
    ],
    faq: [
      {
        q: "Day 1 需要注册吗？",
        a: "不需要。Day 1 完全开放，无需任何留资即可观看和跟练。",
      },
      {
        q: "每天必须固定时间练吗？",
        a: "建议固定时间以建立习惯，但早晨、午间、睡前均可，选你最容易坚持的时间。",
      },
    ],
    featured: true,
  },
  {
    slug: "songshen-basic",
    title: "松身功基础班",
    level: "L1",
    tagline: "8 周建立完整的松身练习体系",
    summary:
      "在七日课基础上，系统学习松身功的核心原理与完整套路，建立可持续的日常练习。",
    durationWeeks: 8,
    sessionDuration: "30–40 分钟/课",
    format: "录播 + 答疑",
    price: "¥1,280",
    priceNote: "含 8 周录播 + 2 次直播答疑",
    targetAudience: [
      "完成松身七日的学员",
      "希望系统学习而非碎片化跟练的人群",
      "需要专业指导以确保练习安全的人",
    ],
    notFor: [
      "未完成七日课且零基础直接跳入",
      "急性损伤期",
      "期望短期速成的人群",
    ],
    outcomes: [
      "掌握松身功完整套路，可独立练习",
      "理解松、养、练、调四层体系的关系",
      "建立每日 30 分钟的稳定练习习惯",
      "学会根据身体状态调整练习强度",
    ],
    equipment: ["瑜伽垫", "2–3 平米空间"],
    contraindications: [
      "急性损伤期",
      "严重高血压未控制",
      "术后康复期需医师许可",
    ],
    syllabus: [
      { week: 1, theme: "松身功总纲与呼吸基础", duration: "35 min" },
      { week: 2, theme: "上肢松解：肩、臂、腕", duration: "35 min" },
      { week: 3, theme: "躯干松解：胸、背、腰", duration: "40 min" },
      { week: 4, theme: "下肢松解：髋、膝、踝", duration: "40 min" },
      { week: 5, theme: "整体连贯：上下相随", duration: "40 min" },
      { week: 6, theme: "动静结合：站桩入门", duration: "35 min" },
      { week: 7, theme: "收功与日常整合", duration: "30 min" },
      { week: 8, theme: "自主练习与进阶方向", duration: "35 min" },
    ],
    faq: [
      {
        q: "和免费七日课有什么区别？",
        a: "七日课是体验与引流，基础班是系统学习。基础班内容更深、更完整，且有老师答疑。",
      },
    ],
    featured: true,
  },
  {
    slug: "huogu-joint",
    title: "活骨功 · 关节修复",
    level: "L2",
    tagline: "6 周专项修复六大关节群",
    summary:
      "针对久坐导致的关节僵硬，系统学习活骨功的关节养护方法，恢复肩、颈、髋、膝、踝的活动自由。",
    durationWeeks: 6,
    sessionDuration: "25–35 分钟/课",
    format: "录播",
    price: "¥980",
    targetAudience: [
      "肩颈、腰膝长期僵硬的人群",
      "完成 L1 基础班希望专项深入者",
      "中老年关节养护需求者",
    ],
    notFor: ["急性关节炎发作期", "关节置换术后未许可", "严重骨质疏松"],
    outcomes: [
      "六大关节群的系统养护方法",
      "日常 5 分钟关节唤醒序列",
      "识别关节问题与练习调整",
    ],
    equipment: ["瑜伽垫", "椅子一把（部分动作辅助）"],
    contraindications: ["急性关节炎", "关节置换术后", "严重骨质疏松"],
    syllabus: [
      { week: 1, theme: "颈部与肩部", duration: "30 min" },
      { week: 2, theme: "胸椎与肩胛", duration: "30 min" },
      { week: 3, theme: "腰椎与髋部", duration: "35 min" },
      { week: 4, theme: "膝关节", duration: "25 min" },
      { week: 5, theme: "踝关节与足弓", duration: "25 min" },
      { week: 6, theme: "整体串联与日常维护", duration: "35 min" },
    ],
    faq: [],
  },
  {
    slug: "yijinjing-fascia",
    title: "易筋经 · 筋膜重塑",
    level: "L2",
    tagline: "6 周系统梳理全身筋膜链",
    summary:
      "学习易筋经十二式，以缓慢渐进的方式松解筋膜粘连，改善身体的连贯性与力量传导。",
    durationWeeks: 6,
    sessionDuration: "30–40 分钟/课",
    format: "录播",
    price: "¥980",
    targetAudience: [
      "有 1–3 年练习基础，遇到瓶颈者",
      "体感「体式做到了但不通」的人群",
      "希望理解筋膜原理的练习者",
    ],
    notFor: ["零基础新手", "急性腰椎间盘突出发作期", "严重高血压"],
    outcomes: [
      "掌握易筋经十二式完整套路",
      "理解前链、后链、螺旋链的基本概念",
      "改善身体的整体连贯性",
    ],
    equipment: ["瑜伽垫", "3 平米空间"],
    contraindications: ["急性腰椎间盘突出", "严重高血压", "孕期部分动作需调整"],
    syllabus: [
      { week: 1, theme: "韦驮献杵与横担降魔", duration: "35 min" },
      { week: 2, theme: "掌托天门与摘星换斗", duration: "35 min" },
      { week: 3, theme: "倒拽九牛与出爪亮翅", duration: "40 min" },
      { week: 4, theme: "九鬼拔马与三盘落地", duration: "40 min" },
      { week: 5, theme: "青龙探爪与卧虎扑食", duration: "35 min" },
      { week: 6, theme: "全套串联与日常练习", duration: "40 min" },
    ],
    faq: [],
  },
  {
    slug: "baduanjin-organ",
    title: "八段锦 · 脏腑调养",
    level: "L2",
    tagline: "4 周温和调理，适合长期养生",
    summary:
      "八段锦八式，配合呼吸与意念，温和调理脏腑。强度低、易坚持，特别适合中老年与康复期人群。",
    durationWeeks: 4,
    sessionDuration: "20–30 分钟/课",
    format: "录播",
    price: "¥680",
    targetAudience: ["中老年养生人群", "康复期希望温和练习者", "需要低强度长期练习者"],
    notFor: ["严重心脏病未许可", "近期腹部手术", "追求高强度训练者"],
    outcomes: [
      "掌握八段锦完整八式",
      "学会呼吸与动作的配合",
      "建立每日 15–20 分钟的养生习惯",
    ],
    equipment: ["瑜伽垫或平整地面", "2 平米空间"],
    contraindications: ["严重心脏病", "近期腹部手术", "极度虚弱"],
    syllabus: [
      { week: 1, theme: "第一至二式：双手托天、左右开弓", duration: "25 min" },
      { week: 2, theme: "第三至四式：调理脾胃、五劳七伤", duration: "25 min" },
      { week: 3, theme: "第五至六式：摇头摆尾、两手攀足", duration: "30 min" },
      { week: 4, theme: "第七至八式：攒拳怒目、背后七颠", duration: "30 min" },
    ],
    faq: [],
  },
  {
    slug: "wudang-taiji",
    title: "武当太极 · 整劲入门",
    level: "L3",
    tagline: "12 周从松沉到整劲",
    summary:
      "系统学习武当太极拳基础，在缓慢行功中体会松沉与整劲，适合有 L1 以上基础的进阶者。",
    durationWeeks: 12,
    sessionDuration: "40–50 分钟/课",
    format: "直播 + 录播",
    price: "¥2,480",
    targetAudience: [
      "完成 L1/L2 课程，有稳定练习基础者",
      "希望深入太极内在劲路者",
      "瑜伽/太极练习 1 年以上者",
    ],
    notFor: ["零基础新手", "严重膝关节损伤", "平衡能力极差者"],
    outcomes: [
      "掌握武当太极基础套路",
      "理解松沉与整劲的基本原理",
      "建立行功中的身体感知",
    ],
    equipment: ["3–4 平米练习空间", "平底鞋或赤足"],
    contraindications: ["严重膝关节损伤", "平衡障碍", "急性期"],
    syllabus: [
      { week: 1, theme: "太极基础：无极桩与呼吸", duration: "40 min" },
      { week: 2, theme: "起势与野马分鬃", duration: "45 min" },
      { week: 3, theme: "白鹤亮翅与搂膝拗步", duration: "45 min" },
      { week: 4, theme: "进阶式法（一）", duration: "45 min" },
      { week: 5, theme: "进阶式法（二）", duration: "50 min" },
      { week: 6, theme: "整劲体会：松沉与传导", duration: "50 min" },
      { week: 7, theme: "套路串联（一）", duration: "50 min" },
      { week: 8, theme: "套路串联（二）", duration: "50 min" },
      { week: 9, theme: "行功中的常见问题", duration: "45 min" },
      { week: 10, theme: "推手入门（可选）", duration: "45 min" },
      { week: 11, theme: "自主练习指导", duration: "40 min" },
      { week: 12, theme: "总结与进阶方向", duration: "40 min" },
    ],
    faq: [],
  },
];

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export const levelLabels: Record<Course["level"], string> = {
  L0: "入门",
  L1: "基础",
  L2: "专项",
  L3: "进阶",
  定制: "定制",
};
