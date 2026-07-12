export interface Technique {
  slug: string;
  name: string;
  tagline: string;
  layer: string;
  category: "养" | "练" | "调";
  summary: string;
  origin: string;
  bodyLayer: string;
  relationToSong: string;
  commonMistakes: string[];
  contraindications: string[];
  courseSlug?: string;
}

export const systemOverview = {
  center: {
    name: "松身功",
    description: "核心 · 总纲 · 入口",
  },
  branches: [
    {
      category: "养" as const,
      subtitle: "静 · 内",
      items: ["活骨功", "站桩", "静功"],
    },
    {
      category: "练" as const,
      subtitle: "动 · 外",
      items: ["易筋经", "八段锦", "武当太极", "八卦掌"],
    },
    {
      category: "调" as const,
      subtitle: "息 · 中",
      items: ["瑜伽调息", "冥想", "收功"],
    },
  ],
};

export const techniques: Technique[] = [
  {
    slug: "songshen",
    name: "松身功",
    tagline: "一切训练的总纲与入口",
    layer: "整体层",
    category: "练",
    summary:
      "松身功不是某一个固定套路，而是一套以「卸力」为核心的训练方法论。从这里开始，学会感受身体中多余的紧张，并一层层释放。",
    origin:
      "融合太极的松沉、瑜伽的身体觉知与传统养生功法的关节养护智慧，形成一套适合现代人的入门体系。",
    bodyLayer: "作用于整体——从呼吸、筋膜到关节的协调统一",
    relationToSong:
      "松身功本身就是「松」的载体。它不教你去「做」什么，而是教你去「不做」什么——不做多余的力，不做无谓的对抗。",
    commonMistakes: [
      "把松理解为软塌，失去身体结构",
      "追求动作幅度而忽略内在感受",
      "呼吸与动作脱节，练成了机械体操",
    ],
    contraindications: [
      "急性损伤期（扭伤、拉伤48小时内）",
      "发热、急性感染期",
      "严重高血压未控制",
    ],
    courseSlug: "free-7days",
  },
  {
    slug: "huogu",
    name: "活骨功",
    tagline: "关节的解锁",
    layer: "骨节层",
    category: "养",
    summary:
      "活骨功专注于关节的活动度与润滑，通过缓慢、有控制的旋转与伸展，帮助久坐僵硬的关节重新获得自由。",
    origin:
      "源自传统养生功法中的关节养护套路，结合现代运动科学对关节囊、滑液循环的理解加以整理。",
    bodyLayer: "骨节层——肩、颈、髋、膝、踝等六大关节群",
    relationToSong:
      "关节僵则气不通。活骨功是「松」的第一站——先让关节活起来，后面的筋膜和脏腑调理才有根基。",
    commonMistakes: [
      "速度过快，用惯性甩动关节",
      "在疼痛范围内强行加大幅度",
      "只练大关节，忽略手指、脚趾等小关节",
    ],
    contraindications: [
      "急性关节炎发作期",
      "关节置换术后未获医师许可",
      "严重骨质疏松",
    ],
    courseSlug: "huogu-joint",
  },
  {
    slug: "yijinjing",
    name: "易筋经",
    tagline: "筋膜的重建",
    layer: "筋膜层",
    category: "练",
    summary:
      "易筋经通过十二式连贯动作，以伸、拉、旋、转的方式，系统地梳理全身筋膜链，改善身体的连贯性与力量传导。",
    origin:
      "传统健身功法，相传为达摩所创。现代理解中，其核心价值在于对筋膜系统的全面拉伸与整合。",
    bodyLayer: "筋膜层——前链、后链、螺旋链的贯通",
    relationToSong:
      "筋膜紧则力不通。易筋经在关节已活的基础上，进一步松解筋膜中的粘连，让力能够顺畅传导。",
    commonMistakes: [
      "用蛮力拉扯，而非缓慢渐进",
      "憋气练习，导致血压波动",
      "忽视动作之间的过渡，做成孤立动作",
    ],
    contraindications: [
      "急性腰椎间盘突出发作期",
      "严重高血压",
      "孕期（部分动作需调整）",
    ],
    courseSlug: "yijinjing-fascia",
  },
  {
    slug: "baduanjin",
    name: "八段锦",
    tagline: "脏腑的调理",
    layer: "内脏层",
    category: "练",
    summary:
      "八段锦八式动作，配合呼吸与意念，温和地调理脏腑功能。适合作为日常养生练习，强度低、易坚持。",
    origin:
      "宋代已有记载的传统养生功法，因其动作优美、功效全面而流传千年，是最亲民的养生套路之一。",
    bodyLayer: "内脏层——通过动作与呼吸的配合，间接调理脏腑",
    relationToSong:
      "脏腑和则气自顺。八段锦在筋骨已松的基础上，通过呼吸引动内气，让松从外向内渗透。",
    commonMistakes: [
      "只练动作，不关注呼吸配合",
      "动作幅度过大，失去缓慢温和的本质",
      "将八段锦当作竞技表演来练",
    ],
    contraindications: [
      "严重心脏病未获医师许可",
      "近期腹部手术",
      "极度虚弱需从更基础的练习开始",
    ],
    courseSlug: "baduanjin-organ",
  },
  {
    slug: "taiji",
    name: "武当太极",
    tagline: "整劲与流动",
    layer: "整体层",
    category: "练",
    summary:
      "武当太极拳以松沉为核心，通过缓慢的行功，训练整劲——让力量从脚底经腰胯传导至指尖，而非局部蛮力。",
    origin:
      "武当派太极拳传承，强调以柔克刚、以松制紧。与竞技太极不同，养生太极更注重内在劲路的体会。",
    bodyLayer: "整体层——整劲、重心转换、上下相随",
    relationToSong:
      "太极的「松」是最高形式的松——不是散，而是在动态中保持结构的完整与力的连贯。松身功是通往太极的桥梁。",
    commonMistakes: [
      "追求招式标准而忽略内在劲路",
      "膝盖超过脚尖，造成关节压力",
      "浮而不沉，脚底下无根",
    ],
    contraindications: [
      "严重膝关节损伤",
      "平衡能力极差需有辅助",
      "急性期不宜练习",
    ],
    courseSlug: "wudang-taiji",
  },
  {
    slug: "baguazhang",
    name: "八卦掌",
    tagline: "走转与流动",
    layer: "整体层",
    category: "练",
    summary:
      "八卦掌以走圈为核心，在行走中变换掌法，训练身体的协调性与空间感知。流动中保持松沉，是进阶练习。",
    origin:
      "内家拳三大拳种之一，以走圈换掌的独特形式，训练身法的灵活与整劲在动态中的运用。",
    bodyLayer: "整体层——走转、身法、空间感知",
    relationToSong:
      "八卦掌的松是在流动中的松——走圈时身体如行云流水，力从脚起、绕身而行。是松身功在动态中的高阶表达。",
    commonMistakes: [
      "走圈时身体倾斜，失去中正",
      "掌法与步法脱节",
      "速度过快，失去缓慢体会的空间",
    ],
    contraindications: [
      "严重眩晕症",
      "平衡障碍",
      "需要较大练习空间，居家需谨慎",
    ],
    courseSlug: "baguazhang-flow",
  },
  {
    slug: "pranayama",
    name: "瑜伽调息与流动",
    tagline: "呼吸的中枢",
    layer: "贯穿层",
    category: "调",
    summary:
      "呼吸是连接动与静的桥梁。瑜伽调息法（Pranayama）与流动序列，帮助建立呼吸与动作的同步，让练习从外向内深入。",
    origin:
      "源自瑜伽八支中的调息分支，结合现代瑜伽的流动练习，形成适合东方体质的呼吸训练体系。",
    bodyLayer: "贯穿层——呼吸、神经系统、能量层",
    relationToSong:
      "松不仅是肌肉的放松，更是呼吸的深长。调息让松从身体表层沉入内在，是贯穿所有功法的「暗线」。",
    commonMistakes: [
      "强行延长呼吸造成头晕",
      "调息与动作不同步",
      "在空气不流通处练习深呼吸",
    ],
    contraindications: [
      "严重呼吸系统疾病",
      "癫痫史（某些调息法需避免）",
      "饭后一小时内不宜深度调息",
    ],
  },
];

export function getTechnique(slug: string) {
  return techniques.find((t) => t.slug === slug);
}
