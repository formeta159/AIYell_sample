"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Upload,
  Sprout,
  CalendarDays,
  Truck,
  CheckCircle2,
  Info,
} from "lucide-react";

export default function MakerRegisterPage() {
  const [submitted, setSubmitted] = useState(false);

  // 데모: 실제 제출 대신 완료 화면 전환
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (submitted) {
    return (
      <div className="pt-16">
        <div className="container-px flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-moss/10 text-moss">
            <CheckCircle2 size={40} />
          </span>
          <h1 className="mt-6 font-serif text-3xl font-bold text-ink">
            검증 요청이 접수되었습니다
          </h1>
          <p className="mt-3 max-w-md text-ink/60">
            제출하신 식물 상태 정보를 검토한 뒤 24시간 이내에 판매 승인 결과를
            알려드립니다. 승인 후 작품이 마켓에 노출됩니다.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/mypage" className="btn-primary">
              내 판매 내역 보기
            </Link>
            <Link href="/search" className="btn-ghost">
              마켓 둘러보기
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* 등록 폼 헤더 */}
      <div className="bg-forest text-sand">
        <div className="container-px py-14">
          <span className="chip border border-sand/20 bg-sand/10 text-sand">
            <ShieldCheck size={14} /> 식물 상태 검증 기반 등록
          </span>
          <h1 className="mt-4 font-serif text-3xl font-bold md:text-4xl">
            작품 등록하기
          </h1>
          <p className="mt-3 max-w-2xl text-sand/70">
            제작일과 순환 상태를 표준 폼으로 인증하면, 구매자는 ‘실패 없는 완성형
            테라리움’을 믿고 만날 수 있습니다.
          </p>
        </div>
      </div>

      <div className="container-px grid gap-10 py-12 lg:grid-cols-[1fr_320px]">
        {/* 좌: 폼 */}
        <form onSubmit={handleSubmit} className="space-y-10">
          {/* 1. 작품 정보 */}
          <FormSection step={1} title="작품 정보" desc="구매자에게 보여질 기본 정보예요.">
            <div className="grid gap-4">
              <div>
                <label className="label">작품 제목</label>
                <input className="input" placeholder="예) 안개 낀 이끼 숲, 클로즈드 글라스" required />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label">판매 가격 (원)</label>
                  <input type="number" className="input" placeholder="128000" min={0} required />
                </div>
                <div>
                  <label className="label">카테고리</label>
                  <select className="input" required defaultValue="">
                    <option value="" disabled>선택하세요</option>
                    <option>이끼 테라리움</option>
                    <option>다육 테라리움</option>
                    <option>우림 비바리움</option>
                    <option>미니 정원</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="label">작품 설명 · 제작 과정</label>
                <textarea
                  className="input min-h-32"
                  placeholder="식물 구성, 관리 방법, 제작 의도 등을 적어주세요."
                  required
                />
              </div>
            </div>
          </FormSection>

          {/* 2. 식물 상태 검증 */}
          <FormSection
            step={2}
            title="식물 상태 검증"
            desc="플랫폼 신뢰의 핵심입니다. 정확히 입력할수록 빠르게 승인돼요."
            accent
          >
            <div className="grid gap-4">
              <div>
                <label className="label flex items-center gap-1">
                  <Sprout size={14} className="text-moss" /> 포함된 식물 (쉼표로 구분)
                </label>
                <input className="input" placeholder="쿠션모스, 서리이끼, 프테리스 양치류" required />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label flex items-center gap-1">
                    <CalendarDays size={14} className="text-moss" /> 제작일
                  </label>
                  <input type="date" className="input" required />
                </div>
                <div>
                  <label className="label flex items-center gap-1">
                    <Sprout size={14} className="text-moss" /> 순환 상태
                  </label>
                  <select className="input" required defaultValue="">
                    <option value="" disabled>선택하세요</option>
                    <option>안정 순환 (4주 이상 관찰)</option>
                    <option>순환 안착 중 (2~4주)</option>
                    <option>신규 제작 (2주 미만)</option>
                  </select>
                </div>
              </div>
              {/* 상태 인증 사진 업로드 */}
              <div>
                <label className="label">식물 상태 인증 사진</label>
                <UploadBox hint="최근 7일 이내 촬영한 사진 · 최소 3장 (전체/근접/측면)" />
              </div>
              <p className="flex items-start gap-2 rounded-xl bg-moss/5 p-3 text-xs text-ink/60">
                <Info size={14} className="mt-0.5 shrink-0 text-moss" />
                업로드된 사진과 실제 작품 상태가 현저히 다를 경우, 구매자 보호를 위해
                판매가 제한되거나 환불 책임이 발생할 수 있습니다.
              </p>
            </div>
          </FormSection>

          {/* 3. 작품 이미지/영상 */}
          <FormSection step={3} title="작품 이미지 · 영상" desc="첫 번째 이미지가 대표 썸네일이 됩니다.">
            <UploadBox hint="JPG·PNG·MP4 · 최대 8개 · 16:9 또는 4:5 권장" />
          </FormSection>

          {/* 4. 배송 정보 */}
          <FormSection step={4} title="배송 정보" desc="파손 보장 특송 기준에 맞춰 설정해주세요.">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label">배송 방식</label>
                <select className="input" defaultValue="">
                  <option value="" disabled>선택하세요</option>
                  <option>파손 보장 특송 (권장)</option>
                  <option>일반 택배</option>
                  <option>직거래 / 방문 수령</option>
                </select>
              </div>
              <div>
                <label className="label">배송비 (원)</label>
                <input type="number" className="input" placeholder="9000" min={0} />
              </div>
              <div className="sm:col-span-2">
                <label className="label">포장 방식 메모</label>
                <input className="input" placeholder="예) 완충 폼 2겹 + 흙 고정 랩 + 파손주의 라벨" />
              </div>
            </div>
            <label className="mt-4 flex items-start gap-2 text-sm text-ink/70">
              <input type="checkbox" className="mt-1 accent-moss" required />
              <span>
                <Truck size={14} className="mr-1 inline text-moss" />
                파손 보장 특송 가이드라인 및 환불 정책에 동의합니다.
              </span>
            </label>
          </FormSection>

          {/* CTA */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="submit" className="btn-primary flex-1 py-4 text-base">
              검증 요청하고 등록하기
            </button>
            <button type="button" className="btn-ghost py-4">
              임시 저장
            </button>
          </div>
        </form>

        {/* 우: 등록 가이드라인 */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-ink/5 bg-white p-6 shadow-card">
            <h3 className="font-serif text-lg font-bold text-ink">등록 가이드라인</h3>
            <ul className="mt-4 space-y-3 text-sm text-ink/70">
              {[
                "순환이 안정된 작품일수록 검증 통과가 빠릅니다.",
                "사진은 자연광에서, 보정 없이 촬영해주세요.",
                "식물 학명/통칭을 정확히 기재하면 신뢰도가 올라갑니다.",
                "파손 보장 특송 선택 시 노출 우선순위가 높아집니다.",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-leaf" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl bg-moss/5 p-4 text-xs text-ink/60">
              수수료는 거래 건당 부과됩니다(구독료 없음). 정산은 구매 확정 후
              영업일 기준 2~3일 내 등록 계좌로 입금됩니다.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

// ── 폼 섹션 래퍼 ──────────────────────────────────────────────
function FormSection({
  step,
  title,
  desc,
  accent,
  children,
}: {
  step: number;
  title: string;
  desc: string;
  accent?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      className={`rounded-2xl border p-6 ${
        accent ? "border-moss/30 bg-moss/5" : "border-ink/5 bg-white"
      }`}
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-moss text-sm font-bold text-sand">
          {step}
        </span>
        <div>
          <h2 className="font-serif text-lg font-bold text-ink">{title}</h2>
          <p className="text-xs text-ink/50">{desc}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

// ── 업로드 박스 (데모 UI) ─────────────────────────────────────
function UploadBox({ hint }: { hint: string }) {
  return (
    <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink/15 bg-sand/40 px-6 py-10 text-center transition hover:border-moss hover:bg-moss/5">
      <Upload size={24} className="text-moss" />
      <span className="text-sm font-medium text-ink/70">
        클릭하거나 파일을 끌어다 놓으세요
      </span>
      <span className="text-xs text-ink/40">{hint}</span>
      <input type="file" multiple accept="image/*,video/*" className="hidden" />
    </label>
  );
}
