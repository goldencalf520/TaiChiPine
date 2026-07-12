import type { Metadata } from "next";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";

export const metadata: Metadata = {
  title: "合作",
  description: "企业健康课、瑜伽馆合作、师资培训等 B 端合作咨询。",
};

const partnerships = [
  {
    title: "企业健康课",
    description:
      "为科技公司、金融机构等提供定制化的职场松身课程。低强度、可久坐族参与，单次 45–60 分钟，线上或线下均可。",
    audience: "企业 HR / 健康福利负责人",
  },
  {
    title: "瑜伽馆 / 太极馆合作",
    description:
      "引入松身功体系作为补充课程，或联合开设专项工作坊。提供师资支持与完整教案。",
    audience: "场馆主理人",
  },
  {
    title: "师资培训",
    description:
      "面向已有教学经验的瑜伽/太极老师，系统培训松身功教学体系与零损伤教学准则。",
    audience: "资深练习者 / 教练",
  },
  {
    title: "高校社团 / 社区",
    description:
      "面向高校社团、社区中心的公益或半公益课程，帮助年轻人建立正确的身心训练习惯。",
    audience: "社团负责人 / 社区工作者",
  },
];

export default function PartnershipPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-16">
        <h1 className="font-serif text-3xl md:text-4xl text-ink mb-4">合作</h1>
        <p className="text-stone leading-relaxed">
          企业健康福利、场馆合作、师资培训——如果你有 B 端合作需求，欢迎联系我们。
        </p>
      </header>

      <div className="space-y-8 mb-16">
        {partnerships.map((p) => (
          <div
            key={p.title}
            className="border border-mist/60 rounded-sm p-6"
          >
            <h2 className="font-serif text-xl text-ink mb-2">{p.title}</h2>
            <p className="text-sm text-stone mb-3">{p.description}</p>
            <p className="text-xs text-stone/60">适合：{p.audience}</p>
          </div>
        ))}
      </div>

      <div className="border-t border-mist/60 pt-16">
        <LeadCaptureForm
          source="partnership"
          title="合作咨询"
          description="留下您的联系方式与需求，我们将在 2 个工作日内回复。"
          submitLabel="提交咨询"
        />
      </div>
    </div>
  );
}
