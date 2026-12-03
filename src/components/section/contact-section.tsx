"use client";

import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";
import { useLang } from "@/lib/i18n";
import { Check, Copy, Mail, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function ContactSection() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  const copyWechat = async () => {
    try {
      await navigator.clipboard.writeText(DATA.contact.wechat);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable (e.g. http): the ID is visible on the button anyway
    }
  };

  return (
    <div className="border rounded-xl p-10 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">
          {t({ zh: "联系我", en: "Contact" })}
        </span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          {t({ zh: "保持联系", en: "Get in Touch" })}
        </h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          {t({
            zh: "欢迎聊大模型应用、Agent、AIGC，或者一起做点好玩的东西。",
            en: "Happy to chat about LLM applications, agents, AIGC, or building something fun together.",
          })}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mt-2">
          <a
            href={`mailto:${DATA.contact.email}`}
            className="inline-flex items-center gap-2 rounded-xl border bg-background px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
          >
            <Mail className="size-4" />
            {DATA.contact.email}
          </a>
          <button
            type="button"
            onClick={copyWechat}
            className="inline-flex items-center gap-2 rounded-xl border bg-background px-4 py-2 text-sm font-medium hover:bg-muted transition-colors cursor-pointer"
            title={t({ zh: "点击复制微信号", en: "Click to copy WeChat ID" })}
          >
            <MessageCircle className="size-4" />
            {t({ zh: "微信", en: "WeChat" })}: {DATA.contact.wechat}
            {copied ? (
              <Check className="size-3.5 text-green-600" />
            ) : (
              <Copy className="size-3.5 text-muted-foreground" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
