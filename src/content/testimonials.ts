export interface Testimonial {
  id: string;
  name: string;
  age: number;
  occupation: string;
  before: string;
  after: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "李女士",
    age: 34,
    occupation: "UI 设计师",
    before: "每天对着屏幕 10 小时，肩颈硬到转不动头，按摩只能管两天。",
    after: "练了松身七日后，开始能感到肩颈「松开」的那个瞬间。现在每天睡前练 15 分钟，已经坚持了 4 个月。",
    quote: "不是不累了，而是学会了怎么让脖子松下来。",
  },
  {
    id: "2",
    name: "张先生",
    age: 42,
    occupation: "软件工程师",
    before: "试过瑜伽和健身房，拉伸完反而更酸。腰的问题拖了三年，不敢大动。",
    after: "松身功的强度刚好——不会练到暴汗，但练完确实感到腰背松了。活骨功专项课对腰帮助很大。",
    quote: "终于找到一种不会练伤的练习方式。",
  },
  {
    id: "3",
    name: "王老师",
    age: 58,
    occupation: "退休教师",
    before: "膝盖不好，不敢练太极。八段锦试过几次，动作记不住。",
    after: "八段锦课把每一式拆得很细，配合呼吸慢慢练。现在每天清晨练一遍，膝盖没有不适。",
    quote: "慢，但是真的能坚持。这对我们这个年纪最重要。",
  },
];
