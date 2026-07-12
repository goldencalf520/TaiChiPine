import { LeadCaptureForm } from "./LeadCaptureForm";

export function LeadCaptureSection() {
  return (
    <section className="py-24 border-t border-mist/60">
      <div className="mx-auto max-w-xl px-6">
        <LeadCaptureForm
          source="homepage"
          title="领取《松身十分钟晨课》"
          description="留下联系方式，我们将发送一份可以立刻开始的 10 分钟晨课音频与图文指南。"
          submitLabel="免费领取"
        />
      </div>
    </section>
  );
}
