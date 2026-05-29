"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Leaf,
  Mail,
  ShieldCheck,
  Lock,
  ArrowLeft,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";

// 비밀번호 재설정: 이메일 입력 → 인증코드 → 새 비밀번호 → 완료
type Step = "email" | "code" | "password" | "done";

export default function ResetPasswordPage() {
  const [step, setStep] = useState<Step>("email");

  const next = (s: Step) => () => setStep(s);

  return (
    <div className="flex min-h-screen items-center justify-center bg-forest px-5 py-24">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-leaf text-forest">
            <Leaf size={20} />
          </span>
          <span className="font-serif text-xl font-bold text-sand">초록빛</span>
        </Link>

        <div className="rounded-2xl bg-sand p-8 shadow-soft">
          {/* 진행 표시 */}
          {step !== "done" && (
            <div className="mb-6 flex items-center gap-2">
              {(["email", "code", "password"] as Step[]).map((s, i) => (
                <span
                  key={s}
                  className={`h-1.5 flex-1 rounded-full ${
                    ["email", "code", "password"].indexOf(step) >= i
                      ? "bg-moss"
                      : "bg-ink/10"
                  }`}
                />
              ))}
            </div>
          )}

          {step === "email" && (
            <Step
              title="비밀번호 재설정"
              desc="가입하신 이메일로 인증 코드를 보내드립니다."
            >
              <FieldIcon icon={Mail} label="이메일" type="email" placeholder="you@example.com" />
              <button onClick={next("code")} className="btn-primary w-full py-3.5">
                인증 코드 받기
              </button>
            </Step>
          )}

          {step === "code" && (
            <Step
              title="인증 코드 입력"
              desc="이메일로 받은 6자리 코드를 입력하세요."
            >
              <FieldIcon icon={ShieldCheck} label="인증 코드" type="text" placeholder="6자리 숫자" />
              <button onClick={next("password")} className="btn-primary w-full py-3.5">
                코드 확인
              </button>
              <button onClick={next("email")} className="text-xs text-ink/50 hover:underline">
                코드를 받지 못하셨나요? 다시 보내기
              </button>
            </Step>
          )}

          {step === "password" && (
            <Step title="새 비밀번호 설정" desc="안전한 새 비밀번호를 입력하세요.">
              <FieldIcon icon={Lock} label="새 비밀번호" type="password" placeholder="••••••••" />
              <FieldIcon icon={Lock} label="새 비밀번호 확인" type="password" placeholder="••••••••" />
              <button onClick={next("done")} className="btn-primary w-full py-3.5">
                비밀번호 재설정
              </button>
            </Step>
          )}

          {step === "done" && (
            <div className="py-6 text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-moss/10 text-moss">
                <CheckCircle2 size={32} />
              </span>
              <h1 className="mt-5 font-serif text-2xl font-bold text-ink">
                재설정 완료
              </h1>
              <p className="mt-2 text-sm text-ink/50">
                새 비밀번호로 다시 로그인해주세요.
              </p>
              <Link href="/login" className="btn-primary mt-6 w-full py-3.5">
                로그인하러 가기
              </Link>
            </div>
          )}

          {step !== "done" && (
            <Link
              href="/login"
              className="mt-6 flex items-center justify-center gap-1 text-xs text-ink/50 hover:underline"
            >
              <ArrowLeft size={13} /> 로그인으로 돌아가기
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

function Step({
  title,
  desc,
  children,
}: {
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-ink">{title}</h1>
      <p className="mt-1 text-sm text-ink/50">{desc}</p>
      <div className="mt-6 space-y-4">{children}</div>
    </div>
  );
}

function FieldIcon({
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
        <input type={type} placeholder={placeholder} className="input pl-11" />
      </div>
    </div>
  );
}
