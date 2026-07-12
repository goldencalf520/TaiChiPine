export interface FreeDayLesson {
  day: number;
  title: string;
  principle: string;
  practice: string;
  cooldown: string;
  selfCheck: string;
  requiresLead: boolean;
}

export const free7DaysLessons: FreeDayLesson[] = [
  {
    day: 1,
    title: "认识松——呼吸与觉察",
    principle: "5 min · 什么是「松」，以及如何用呼吸找到它",
    practice: "12 min · 基础呼吸与肩颈觉察跟练",
    cooldown: "3 min · 收功与静坐",
    selfCheck: "今天练习后，肩颈的感觉和练习前有什么不同？",
    requiresLead: false,
  },
  {
    day: 2,
    title: "肩颈的解锁",
    principle: "5 min · 久坐肩颈紧张的原因",
    practice: "12 min · 活骨功肩颈序列",
    cooldown: "3 min · 收功",
    selfCheck: "转动头部时，是否感到某一侧特别紧？",
    requiresLead: true,
  },
  {
    day: 3,
    title: "脊柱的流动",
    principle: "5 min · 脊柱的三段划分与流动",
    practice: "12 min · 脊柱逐节活动",
    cooldown: "3 min · 收功",
    selfCheck: "弯腰时，紧张感主要来自哪个位置？",
    requiresLead: true,
  },
  {
    day: 4,
    title: "腰胯的松沉",
    principle: "5 min · 腰胯与重心的关系",
    practice: "12 min · 腰胯松沉练习",
    cooldown: "3 min · 收功",
    selfCheck: "站立时，重心是否容易落在前脚掌？",
    requiresLead: true,
  },
  {
    day: 5,
    title: "整体的连贯",
    principle: "5 min · 上下相随的原理",
    practice: "12 min · 整体连贯跟练",
    cooldown: "3 min · 收功",
    selfCheck: "动作是否感到连贯，还是分段在做？",
    requiresLead: true,
  },
  {
    day: 6,
    title: "动静的结合",
    principle: "5 min · 站桩入门",
    practice: "12 min · 动功 + 短站桩",
    cooldown: "3 min · 收功",
    selfCheck: "站桩时，身体哪个部位最容易不自觉用力？",
    requiresLead: true,
  },
  {
    day: 7,
    title: "收功与日常",
    principle: "5 min · 如何将练习带入日常",
    practice: "12 min · 完整松身序列",
    cooldown: "3 min · 收功与展望",
    selfCheck: "7 天练习后，最大的变化是什么？",
    requiresLead: true,
  },
];
