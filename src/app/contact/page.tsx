import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";

export const metadata: Metadata = {
  title: "联系与报名",
  description: "课程咨询、报名、合作联系。添加微信或填写表单。",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-16">
        <h1 className="font-serif text-3xl md:text-4xl text-ink mb-4">
          联系与报名
        </h1>
        <p className="text-stone">
          首版报名引导至微信/客服。填写表单后，我们会在 1–2 个工作日内与您联系。
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="font-serif text-lg text-ink mb-4">直接联系</h2>
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-stone/60">微信</dt>
              <dd className="text-ink font-medium">{siteConfig.wechat}</dd>
            </div>
            <div>
              <dt className="text-stone/60">邮箱</dt>
              <dd className="text-ink">{siteConfig.email}</dd>
            </div>
          </dl>
          <p className="text-xs text-stone mt-6">
            添加微信时请备注「课程咨询」或「合作」，以便更快回复。
          </p>
        </div>

        <div className="aspect-square bg-mist/60 rounded-sm flex items-center justify-center">
          <span className="text-stone/40 text-sm">微信二维码</span>
        </div>
      </div>

      <div className="border-t border-mist/60 pt-16">
        <LeadCaptureForm
          source="contact"
          title="课程咨询 / 报名"
          description="请填写以下信息，我们会根据您的身体状况和需求推荐合适的课程。"
          submitLabel="提交咨询"
        />
      </div>
    </div>
  );
}
