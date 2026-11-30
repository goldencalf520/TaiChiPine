export interface TechniqueShot {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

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
  /** 核心动作演示：课堂实拍，第一张为主图。 */
  gallery: TechniqueShot[];
  /** 图片排布：默认两栏错落；三张竖构图并排时用 triptych。 */
  galleryLayout?: "triptych";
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
    gallery: [
      {
        src: "/images/system/songshen/01-line.jpg",
        alt: "课堂实拍：高弓步双臂上举，身体从脚底到指尖拉成一条线",
        caption: "整体伸展：高弓步双臂上举，从脚底到指尖拉成一条完整的线",
        width: 1304,
        height: 810,
      },
      {
        src: "/images/system/songshen/02-side-chain.jpg",
        alt: "课堂实拍：侧角伸展，侧腰与肋骨打开",
        caption: "侧链打开：侧角伸展，肋骨与骨盆保持上下对位，不塌腰",
        width: 1600,
        height: 957,
      },
      {
        src: "/images/system/songshen/03-balance.jpg",
        alt: "课堂实拍：战士三，单腿站立、脊柱前伸",
        caption: "单腿平衡：战士三，骨盆稳定，脊柱向前延伸",
        width: 1600,
        height: 948,
      },
      {
        src: "/images/system/songshen/04-teaching.jpg",
        alt: "课堂实拍：老师在教室内示范低弓步",
        caption: "课堂示范：低弓步，先把重心落稳，再谈动作幅度",
        width: 719,
        height: 1027,
      },
    ],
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
    gallery: [
      {
        src: "/images/system/huogu/01-hip.jpg",
        alt: "课堂实拍：侧弓步开髋，墙面挂有人体肌肉示意图",
        caption: "开髋：侧弓步，膝盖对准脚尖，髋部缓慢下沉",
        width: 1600,
        height: 1200,
      },
      {
        src: "/images/system/huogu/02-shoulder.jpg",
        alt: "课堂实拍：侧向伸展，肩颈与侧腰打开",
        caption: "松肩：侧向伸展，肩颈与侧腰一起松开",
        width: 1600,
        height: 1117,
      },
      {
        src: "/images/system/huogu/05-open-hip.jpg",
        alt: "课堂实拍：宽步站立，两侧髋关节外展",
        caption: "髋外展：宽步站立，两侧髋关节同时外展",
        width: 1600,
        height: 984,
      },
      {
        src: "/images/system/huogu/03-knee-ankle.jpg",
        alt: "课堂实拍：弓步推掌，膝踝保持同一方向",
        caption: "膝踝同向：弓步推掌，脚掌踩实，膝盖与脚尖同向",
        width: 830,
        height: 1107,
      },
      {
        src: "/images/system/huogu/04-lunge.jpg",
        alt: "课堂实拍：一组学员同时练习弓步",
        caption: "课堂全景：一组人同练，幅度不同，节奏一致",
        width: 1144,
        height: 471,
      },
    ],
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
    gallery: [
      {
        src: "/images/system/yijinjing/01-back-line.jpg",
        alt: "课堂实拍：单腿下犬式，拉伸整条身体后链",
        caption: "后链：单腿下犬，脚跟向后蹬，脊柱向前延",
        width: 1600,
        height: 746,
      },
      {
        src: "/images/system/yijinjing/02-extension.jpg",
        alt: "课堂实拍：俯卧抬腿，背部伸展",
        caption: "俯卧后伸：双腿抬起，骨盆保持稳定",
        width: 1600,
        height: 839,
      },
      {
        src: "/images/system/yijinjing/03-spiral.jpg",
        alt: "课堂实拍：宽步旋拧，脚尖外展",
        caption: "螺旋链：宽步旋拧，脚尖外展，力沿螺旋链上行",
        width: 1600,
        height: 939,
      },
      {
        src: "/images/system/yijinjing/04-front-line.jpg",
        alt: "课堂实拍：弓步开髋，伸展髋前侧",
        caption: "前链：弓步开髋，伸展髋前侧，骨盆保持中立",
        width: 1278,
        height: 684,
      },
    ],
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
    gallery: [
      {
        src: "/images/system/baduanjin/01-lift.jpg",
        alt: "课堂实拍：双臂上举，肩胛下沉",
        caption: "双手托天：双臂上举，肩胛下沉，掌根向上托",
        width: 1280,
        height: 720,
      },
      {
        src: "/images/system/baduanjin/02-bow.jpg",
        alt: "课堂实拍：宽步开弓，两臂对拉",
        caption: "左右开弓：宽步开弓，两臂对拉，胸廓打开",
        width: 1600,
        height: 997,
      },
      {
        src: "/images/system/baduanjin/03-palm.jpg",
        alt: "课堂实拍：双掌前推，掌根发力",
        caption: "推掌：掌根发力，肘不锁死",
        width: 828,
        height: 603,
      },
      {
        src: "/images/system/baduanjin/04-wide.jpg",
        alt: "课堂实拍：马步展臂，重心下沉",
        caption: "马步展臂：重心下沉，两侧对称",
        width: 1600,
        height: 866,
      },
    ],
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
    galleryLayout: "triptych",
    gallery: [
      {
        src: "/images/system/taiji/03-low.jpg",
        alt: "户外实拍：白色练功服在木栈道上走低架",
        caption: "低架行功：重心落在两脚之间，膝盖不超过脚尖",
        width: 1600,
        height: 1067,
      },
      {
        src: "/images/system/taiji/01-push.jpg",
        alt: "户外实拍：单腿支撑展扇，扇随身走",
        caption: "太极扇：单腿支撑，扇随身走，肩不耸",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/system/taiji/02-stance.jpg",
        alt: "户外实拍：木板路上行功，步幅舒缓",
        caption: "走架：木板路上行功，步幅随呼吸收放",
        width: 1205,
        height: 1600,
      },
      {
        src: "/images/system/taiji/04-class.jpg",
        alt: "课堂实拍：白衣学员在教室内练习推掌",
        caption: "课堂推掌：肩不耸、肘不僵，力从脚起",
        width: 1080,
        height: 1415,
      },
    ],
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
    gallery: [
      {
        src: "/images/system/baguazhang/01-turn.jpg",
        alt: "课堂实拍：背对镜头，两臂平展的走转起势",
        caption: "走转起势：两臂平展，背对镜头，重心先落稳",
        width: 1600,
        height: 1005,
      },
      {
        src: "/images/system/baguazhang/02-palm.jpg",
        alt: "课堂实拍：两人并排展臂，掌根微撑",
        caption: "掌法：双人同练，两臂平展，掌根微撑",
        width: 1332,
        height: 864,
      },
      {
        src: "/images/system/baguazhang/03-step.jpg",
        alt: "课堂实拍：低重心弓步，双臂展开",
        caption: "低架换势：重心下沉，双掌外展",
        width: 1394,
        height: 864,
      },
      {
        src: "/images/system/baguazhang/04-flow.jpg",
        alt: "课堂实拍：一组学员在教室内同时练弓步",
        caption: "队列同练：步幅一致，间距均匀",
        width: 1600,
        height: 730,
      },
    ],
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
    gallery: [
      {
        src: "/images/system/pranayama/03-tree.jpg",
        alt: "课堂实拍：学员在树式中练习单腿平衡",
        caption: "树式：单腿站立，呼吸稳住平衡，不屏气",
        width: 1440,
        height: 1080,
      },
      {
        src: "/images/system/pranayama/01-seated.jpg",
        alt: "课堂实拍：课前盘坐静息，脊柱立直",
        caption: "课前静坐：脊柱立直，呼吸自然，不刻意拉长",
        width: 1080,
        height: 1440,
      },
      {
        src: "/images/system/pranayama/02-rest.jpg",
        alt: "课堂实拍：练后仰卧休息",
        caption: "练后仰卧：让呼吸自己慢下来",
        width: 1600,
        height: 717,
      },
      {
        src: "/images/system/pranayama/04-flow.jpg",
        alt: "课堂实拍：大班流动练习，呼吸带领动作",
        caption: "流动：呼吸带领动作，动作不抢呼吸",
        width: 1195,
        height: 640,
      },
    ],
  },
];

export function getTechnique(slug: string) {
  return techniques.find((t) => t.slug === slug);
}
