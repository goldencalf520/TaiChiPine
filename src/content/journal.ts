export interface JournalArticle {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  relatedTechnique?: string;
  relatedCourse?: string;
  content: string;
}

export const journalArticles: JournalArticle[] = [
  {
    slug: "desk-shoulder-stiffness",
    title: "久坐肩颈僵硬，怎么放松才真正有用？",
    excerpt:
      "按摩只能管两天，拉伸反而更累——问题可能不在「紧」，而在「不会松」。",
    date: "2026-06-15",
    readTime: "6 分钟",
    relatedTechnique: "huogu",
    relatedCourse: "free-7days",
    content: `## 为什么肩颈总是紧回来？

久坐时，斜方肌、肩胛提肌长期处于等长收缩状态——它们不是在工作，而是在「悬着」。这种紧张不会因为你按了两次摩就消失，因为第二天你又会回到同样的坐姿。

## 拉伸为什么有时更累？

很多人拉伸时用蛮力去「拉开」肌肉，这本身又是一次对抗。肌肉收到「被拉扯」的信号，反而会保护性收紧。真正的松，是找到那个「不需要用力」的位置。

## 三个可以立刻尝试的方法

1. **呼吸觉察**：坐直，深吸气时感受肩膀是否不自觉上提。呼气时刻意让肩膀落下。重复 5 次。
2. **活骨功颈部旋转**：缓慢、小幅度地转动头部，在每个方向停留 2–3 秒，感受哪里最紧。
3. **收功静坐**：练习结束后，不要立刻站起来。闭眼坐 1 分钟，感受练习后的身体状态。

## 下一步

如果你想系统学习，[松身七日课](/free-7days) 从 Day 1 开始，无需注册，每天 20 分钟。`,
  },
  {
    slug: "stretch-more-tired",
    title: "拉伸完为什么反而更累？",
    excerpt:
      "不是练不够，可能是练错了方向。理解「松」和「拉」的区别。",
    date: "2026-06-01",
    readTime: "5 分钟",
    relatedTechnique: "songshen",
    content: `## 拉和松是两件不同的事

「拉」是主动施加外力，目标是增加长度。「松」是卸掉多余的力，目标是恢复自然状态。对于已经长期紧张的身体，继续「拉」可能是在已经绷紧的弦上再加力。

## 怎么判断你是在拉还是在松？

- **拉**：有对抗感，呼吸会变浅，练完可能更酸
- **松**：有释放感，呼吸会变深，练完感到轻松

## 建议

从[松身功](/system/songshen)开始，先学会「卸力」，再谈「延展」。`,
  },
  {
    slug: "baduanjin-vs-yijinjing",
    title: "八段锦和易筋经，有什么区别？",
    excerpt:
      "都是传统养生功法，但作用层次不同。选对适合自己的，比两个都练更重要。",
    date: "2026-05-20",
    readTime: "7 分钟",
    relatedTechnique: "baduanjin",
    content: `## 一句话区分

- **八段锦**：温和、易上手，侧重脏腑调理与日常养生
- **易筋经**：强度稍高，侧重筋膜链的梳理与身体连贯性

## 怎么选？

| 你的情况 | 建议 |
|---|---|
| 零基础、中老年、康复期 | 八段锦 |
| 有练习基础、遇到瓶颈、想深入 | 易筋经 |
| 两者都想学 | 先八段锦 4 周，再易筋经 |

## 在松身功体系中的位置

两者都是「练」的分支，但八段锦偏「脏」层，易筋经偏「筋」层。建议先通过[松身七日课](/free-7days)建立基础，再选择专项深入。`,
  },
  {
    slug: "taiji-song-vs-yoga-relax",
    title: "太极的「松」和瑜伽的「放松」，是一回事吗？",
    excerpt:
      "表面相似，内核不同。理解这个区别，练习会更有方向。",
    date: "2026-05-08",
    readTime: "8 分钟",
    relatedTechnique: "taiji",
    content: `## 瑜伽的「放松」

通常指 Shavasana 或练习后的休息，目标是让神经系统从激活状态回到平静。更多是「休息」的含义。

## 太极的「松」

不是休息，而是一种动态中的状态——在保持结构完整的前提下，卸掉多余的力。松是练出来的，不是躺出来的。

## 松身功的整合

我们的体系取两者之长：用瑜伽的呼吸觉知建立内在感知，用太极的松沉理解卸力原理。两者在[调息练习](/system/pranayama)中汇合。`,
  },
];

export function getArticle(slug: string) {
  return journalArticles.find((a) => a.slug === slug);
}
