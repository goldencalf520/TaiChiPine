import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { leads } from "@/lib/db/schema";

const leadSchema = z.object({
  name: z.string().min(1, "请填写姓名"),
  phone: z.string().optional(),
  email: z.string().email("邮箱格式不正确").optional().or(z.literal("")),
  source: z.string().min(1),
  bodyIssues: z.array(z.string()).optional(),
  goal: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "数据格式错误" },
        { status: 400 }
      );
    }

    const { name, phone, email, source, bodyIssues, goal } = parsed.data;

    if (!phone && !email) {
      return NextResponse.json(
        { error: "请至少填写手机号或邮箱" },
        { status: 400 }
      );
    }

    if (process.env.DATABASE_URL) {
      await getDb().insert(leads).values({
        name,
        phone: phone || null,
        email: email || null,
        source,
        bodyIssues: bodyIssues ?? [],
        goal: goal || null,
      });
    } else {
      console.log("[Lead captured - no DATABASE_URL]", {
        name,
        phone,
        email,
        source,
        bodyIssues,
        goal,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Lead submission error:", error);
    return NextResponse.json(
      { error: "提交失败，请稍后重试" },
      { status: 500 }
    );
  }
}
