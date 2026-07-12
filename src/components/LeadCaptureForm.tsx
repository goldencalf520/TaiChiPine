"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface LeadCaptureFormProps {
  source: string;
  title?: string;
  description?: string;
  submitLabel?: string;
  className?: string;
  onSuccess?: () => void;
}

export function LeadCaptureForm({
  source,
  title = "留下联系方式",
  description = "填写后我们将发送解锁链接或《松身十分钟晨课》",
  submitLabel = "提交",
  className,
  onSuccess,
}: LeadCaptureFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          phone: formData.get("phone"),
          email: formData.get("email"),
          goal: formData.get("goal"),
          bodyIssues: formData.get("bodyIssues")
            ? String(formData.get("bodyIssues")).split(",").map((s) => s.trim())
            : [],
          source,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "提交失败，请稍后重试");
      }

      setStatus("success");
      form.reset();
      onSuccess?.();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "提交失败");
    }
  }

  if (status === "success") {
    return (
      <div className={cn("text-center py-8", className)}>
        <p className="font-serif text-xl text-bamboo mb-2">已收到</p>
        <p className="text-sm text-stone">
          我们会尽快与您联系。也可以直接添加微信：taichipine
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-5", className)}>
      {title && (
        <div className="mb-6">
          <h3 className="font-serif text-xl text-ink mb-2">{title}</h3>
          {description && (
            <p className="text-sm text-stone">{description}</p>
          )}
        </div>
      )}

      <div>
        <label htmlFor="name" className="block text-sm text-stone mb-1.5">
          姓名 *
        </label>
        <input
          id="name"
          name="name"
          required
          className="w-full px-4 py-2.5 bg-paper border border-mist rounded-sm text-ink text-sm focus:outline-none focus:border-bamboo transition-colors"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="phone" className="block text-sm text-stone mb-1.5">
            手机号
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="w-full px-4 py-2.5 bg-paper border border-mist rounded-sm text-ink text-sm focus:outline-none focus:border-bamboo transition-colors"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm text-stone mb-1.5">
            邮箱
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="w-full px-4 py-2.5 bg-paper border border-mist rounded-sm text-ink text-sm focus:outline-none focus:border-bamboo transition-colors"
          />
        </div>
      </div>

      <div>
        <label htmlFor="bodyIssues" className="block text-sm text-stone mb-1.5">
          身体状况（如：肩颈僵硬、腰痛，逗号分隔）
        </label>
        <input
          id="bodyIssues"
          name="bodyIssues"
          placeholder="肩颈僵硬, 久坐腰痛"
          className="w-full px-4 py-2.5 bg-paper border border-mist rounded-sm text-ink text-sm focus:outline-none focus:border-bamboo transition-colors"
        />
      </div>

      <div>
        <label htmlFor="goal" className="block text-sm text-stone mb-1.5">
          练习诉求
        </label>
        <textarea
          id="goal"
          name="goal"
          rows={3}
          placeholder="希望解决什么问题，或想达到什么目标"
          className="w-full px-4 py-2.5 bg-paper border border-mist rounded-sm text-ink text-sm focus:outline-none focus:border-bamboo transition-colors resize-none"
        />
      </div>

      {errorMsg && (
        <p className="text-sm text-cinnabar">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full sm:w-auto px-8 py-3 bg-cinnabar text-paper text-sm rounded-sm hover:bg-cinnabar-hover transition-colors duration-500 disabled:opacity-50"
      >
        {status === "loading" ? "提交中…" : submitLabel}
      </button>
    </form>
  );
}
