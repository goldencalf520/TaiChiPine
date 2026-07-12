export const siteConfig = {
  name: "太极瑜伽松身功",
  tagline: "养练结合，动静相生",
  description:
    "以松身功为核心，融合瑜伽流动与调息智慧，整合活骨功、易筋经、八段锦、武当太极拳、八卦掌的东方身心训练体系。",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://taichipine.com",
  wechat: "taichipine",
  email: "hello@taichipine.com",
};

export const navItems = [
  { label: "功法体系", href: "/system" },
  { label: "课程", href: "/courses" },
  { label: "关于", href: "/about" },
  { label: "功法笔记", href: "/journal" },
  { label: "联系", href: "/contact" },
];

export const disclaimer =
  "本站提供的功法内容属于健身与养生范畴，不构成医疗建议，不能替代专业诊断与治疗。若您有心血管疾病、骨关节疾病、孕期、术后康复期或其他健康状况，请在医师指导下练习。练习中如出现不适，请立即停止并咨询专业人士。";

export const zeroInjuryPrinciples = [
  {
    title: "不追求体式深度，只追求松的质量",
    description:
      "练习的目标不是做到某个标准动作，而是感受身体中多余的力被一层层卸掉。",
  },
  {
    title: "疼痛即停止",
    description:
      "任何练习中出现刺痛、麻木或放射痛，立即停止。酸胀与温热感是正常的，尖锐疼痛不是。",
  },
  {
    title: "明确禁忌人群",
    description:
      "每门课、每个功法页都列出禁忌。急性损伤期、发热、严重高血压未控制等状态下不练。",
  },
  {
    title: "不做医疗承诺",
    description:
      "功法是养护，不是治疗。我们帮助缓解久坐带来的紧张，而非声称能够治愈疾病。",
  },
  {
    title: "急性期不练",
    description:
      "急性损伤、术后早期、严重疾病发作期，请先咨询医师，待稳定后再开始练习。",
  },
];

export const threePrinciples = [
  {
    title: "松",
    description:
      "松不是软，不是散。是在保持结构完整的前提下，卸掉多余的用力。一切训练从松开始，松是通往整劲的唯一路径。",
  },
  {
    title: "养练结合",
    description:
      "动以养形，静以养神。活骨功、易筋经、八段锦各有侧重，但都需要静功的滋养。只练不动，或只静不练，都难以长久。",
  },
  {
    title: "动静相生",
    description:
      "站桩的静与行功的动，瑜伽的伸展与收功的息，看似对立，实则互为根基。在动中找到静，在静中孕育动。",
  },
];

export const painPoints = [
  "肩颈像石头一样硬，按摩完第二天又紧回来",
  "一坐就是一天，腰和背像被钉在椅子上",
  "拉伸完反而更累，不知道哪里出了问题",
  "想练瑜伽或太极，但怕受伤，不敢开始",
];

export const heroCopy = {
  title: "松，是一切的开始",
  subtitle: "太极瑜伽松身功 · 养练结合，动静相生",
  body: [
    "我们的身体记住了太多不必要的用力——",
    "是通勤时的绷紧，是屏幕前的悬肩，是难以入睡的那一口气。",
    "太极瑜伽松身功，不教你更用力，",
    "只帮你把那些多余的力，一层一层卸下来。",
  ],
};
