import Link from "next/link";
import { disclaimer, siteConfig } from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-mist/60 bg-paper">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <p className="font-serif text-lg text-ink mb-3">{siteConfig.name}</p>
            <p className="text-sm text-stone leading-relaxed">{siteConfig.tagline}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-ink mb-3">快速链接</p>
            <div className="flex flex-col gap-2 text-sm text-stone">
              <Link href="/system" className="hover:text-bamboo transition-colors">
                功法体系
              </Link>
              <Link href="/courses" className="hover:text-bamboo transition-colors">
                课程
              </Link>
              <Link href="/free-7days" className="hover:text-bamboo transition-colors">
                免费七日课
              </Link>
              <Link href="/about" className="hover:text-bamboo transition-colors">
                关于
              </Link>
              <Link href="/contact" className="hover:text-bamboo transition-colors">
                联系
              </Link>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-ink mb-3">联系我们</p>
            <p className="text-sm text-stone">微信：{siteConfig.wechat}</p>
            <p className="text-sm text-stone">{siteConfig.email}</p>
          </div>
        </div>

        <div className="border-t border-mist/60 pt-8">
          <p className="text-xs text-stone leading-relaxed max-w-3xl">{disclaimer}</p>
          <p className="text-xs text-stone/60 mt-4">
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
