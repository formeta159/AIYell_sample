"use client";

import { useState } from "react";
import Link from "next/link";
import { Leaf, Mail, Lock, User, type LucideIcon } from "lucide-react";

type Mode = "login" | "signup";

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("login");

  return (
    <div className="flex min-h-screen items-center justify-center bg-forest px-5 py-24">
      <div className="w-full max-w-md">
        {/* 로고 */}
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-leaf text-forest">
            <Leaf size={20} />
          </span>
          <span className="font-serif text-xl font-bold text-sand">초록빛</span>
        </Link>

        <div className="rounded-2xl bg-sand p-8 shadow-soft">
          {/* 탭 */}
          <div className="mb-7 grid grid-cols-2 rounded-full bg-ink/5 p-1">
            <button
              onClick={() => setMode("login")}
              className={`rounded-full py-2.5 text-sm font-semibold transition ${
                mode === "login" ? "bg-white text-ink shadow-sm" : "text-ink/50"
              }`}
            >
              로그인
            </button>
            <button
              onClick={() => setMode("signup")}
              className={`rounded-full py-2.5 text-sm font-semibold transition ${
                mode === "signup" ? "bg-white text-ink shadow-sm" : "text-ink/50"
              }`}
            >
              회원가입
            </button>
          </div>

          <h1 className="font-serif text-2xl font-bold text-ink">
            {mode === "login" ? "다시 만나 반가워요" : "초록빛에 합류하세요"}
          </h1>
          <p className="mt-1 text-sm text-ink/50">
            {mode === "login"
              ? "내 작품과 주문을 한 곳에서 관리하세요."
              : "구매자도, 메이커도 가입은 한 번이면 충분합니다."}
          </p>

          {/* 폼 */}
          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => e.preventDefault()}
          >
            {mode === "signup" && (
              <Field icon={User} label="닉네임" type="text" placeholder="식집사 닉네임" />
            )}
            <Field icon={Mail} label="이메일" type="email" placeholder="you@example.com" />
            <Field icon={Lock} label="비밀번호" type="password" placeholder="••••••••" />

            {mode === "login" && (
              <div className="flex justify-end">
                <Link href="/login/reset" className="text-xs font-medium text-moss hover:underline">
                  비밀번호를 잊으셨나요?
                </Link>
              </div>
            )}

            <button className="btn-primary w-full py-3.5">
              {mode === "login" ? "로그인" : "가입하고 시작하기"}
            </button>
          </form>

          {/* 구분선 */}
          <div className="my-6 flex items-center gap-3 text-xs text-ink/40">
            <span className="h-px flex-1 bg-ink/10" /> 또는{" "}
            <span className="h-px flex-1 bg-ink/10" />
          </div>

          {/* SNS 로그인 */}
          <div className="space-y-2.5">
            <button className="flex w-full items-center justify-center gap-2 rounded-full border border-ink/15 bg-white py-3 text-sm font-medium text-ink/80 transition hover:bg-ink/5">
              <span className="font-bold text-[#4285F4]">G</span> Google로 계속하기
            </button>
            <button className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FEE500] py-3 text-sm font-medium text-[#191919] transition hover:opacity-90">
              카카오로 계속하기
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-ink/40">
            계속 진행하면 <Link href="/support#terms" className="underline">이용약관</Link> 및{" "}
            <Link href="/support#privacy" className="underline">개인정보 처리방침</Link>에
            동의하게 됩니다.
          </p>
        </div>
      </div>
    </div>
  );
}

// 아이콘 + 입력 필드
function Field({
  icon: Icon,
  label,
  type,
  placeholder,
}: {
  icon: LucideIcon;
  label: string;
  type: string;
  placeholder: string;
}) {
  return (
    <div>
      <label className="label">{label}</label>
      <div className="relative">
        <Icon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" />
        <input type={type} placeholder={placeholder} className="input pl-11" required />
      </div>
    </div>
  );
}
