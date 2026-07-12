"use client";

import { useState } from "react";
import Link from "next/link";
import { free7DaysLessons } from "@/content/free7days";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { SafetyNotice } from "@/components/SafetyNotice";

export default function Free7DaysPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [activeDay, setActiveDay] = useState(1);

  const lesson = free7DaysLessons.find((l) => l.day === activeDay)!;
  const isLocked = lesson.requiresLead && !unlocked;

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-12">
        <p className="text-sm text-cinnabar mb-2">L0 入门 · 免费</p>
        <h1 className="font-serif text-3xl md:text-4xl text-ink mb-4">
          松身七日
        </h1>
        <p className="text-stone leading-relaxed">
          每天 20 分钟：5 分钟讲原理 → 12 分钟跟练 → 3 分钟收功。
          Day 1 无需注册，直接开始。
        </p>
      </header>

      <div className="flex flex-wrap gap-2 mb-10">
        {free7DaysLessons.map((l) => {
          const locked = l.requiresLead && !unlocked;
          return (
            <button
              key={l.day}
              onClick={() => !locked && setActiveDay(l.day)}
              disabled={locked}
              className={`px-4 py-2 text-sm rounded-sm border transition-colors duration-500 ${
                activeDay === l.day
                  ? "border-bamboo bg-bamboo/10 text-bamboo"
                  : locked
                    ? "border-mist/40 text-stone/40 cursor-not-allowed"
                    : "border-mist/60 text-stone hover:border-bamboo"
              }`}
            >
              Day {l.day}
              {locked && " 🔒"}
            </button>
          );
        })}
      </div>

      {isLocked ? (
        <div className="border border-mist/60 rounded-sm p-8">
          <h2 className="font-serif text-xl text-ink mb-2">
            解锁 Day {activeDay} 及后续课程
          </h2>
          <p className="text-sm text-stone mb-6">
            留下联系方式，即可解锁 Day 2–7 的全部内容。
          </p>
          <LeadCaptureForm
            source="free-7days-unlock"
            title=""
            description=""
            submitLabel="解锁课程"
            onSuccess={() => setUnlocked(true)}
          />
        </div>
      ) : (
        <div className="space-y-8">
          <div>
            <p className="text-sm text-bamboo mb-1">Day {lesson.day}</p>
            <h2 className="font-serif text-2xl text-ink">{lesson.title}</h2>
          </div>

          <div className="aspect-video bg-mist/60 rounded-sm flex items-center justify-center">
            <div className="text-center">
              <p className="text-stone/60 text-sm mb-2">视频播放区域</p>
              <p className="text-xs text-stone/40">
                Day {lesson.day} · 约 20 分钟
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 text-sm">
            <div className="p-4 border border-mist/60 rounded-sm">
              <p className="text-bamboo mb-1">讲原理</p>
              <p className="text-stone">{lesson.principle}</p>
            </div>
            <div className="p-4 border border-mist/60 rounded-sm">
              <p className="text-bamboo mb-1">跟练</p>
              <p className="text-stone">{lesson.practice}</p>
            </div>
            <div className="p-4 border border-mist/60 rounded-sm">
              <p className="text-bamboo mb-1">收功</p>
              <p className="text-stone">{lesson.cooldown}</p>
            </div>
          </div>

          <div className="p-6 bg-mist/30 rounded-sm">
            <p className="text-sm font-medium text-ink mb-2">今日自查</p>
            <p className="text-sm text-stone">{lesson.selfCheck}</p>
          </div>

          {lesson.day === 7 && (
            <div className="text-center pt-8 border-t border-mist/60">
              <p className="text-stone mb-4">
                7 天完成！准备好系统深入了吗？
              </p>
              <Link
                href="/courses/songshen-basic"
                className="inline-block px-6 py-3 bg-cinnabar text-paper text-sm rounded-sm hover:bg-cinnabar-hover transition-colors"
              >
                了解松身功基础班
              </Link>
            </div>
          )}
        </div>
      )}

      <div className="mt-16">
        <SafetyNotice
          items={[
            "急性损伤期（扭伤、拉伤 48 小时内）不练",
            "发热、急性感染期不练",
            "严重高血压未控制不练",
            "练习中如出现刺痛、麻、放射痛，立即停止",
          ]}
        />
      </div>
    </div>
  );
}
