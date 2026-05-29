"use client";

import { useState } from "react";
import {
  Search,
  ChevronDown,
  LifeBuoy,
  RefreshCw,
  FileText,
  Shield,
  type LucideIcon,
} from "lucide-react";

// FAQ 데이터
const FAQS = [
  {
    q: "식물 상태 검증은 어떻게 이루어지나요?",
    a: "메이커가 등록 시 제작일, 순환 상태, 최근 7일 이내 촬영한 인증 사진을 제출합니다. 플랫폼이 검토 후 승인된 작품만 마켓에 노출됩니다. 사진과 실제 상태가 다를 경우 판매 제한 및 환불 책임이 발생할 수 있습니다.",
  },
  {
    q: "배송 중 유리가 깨지거나 흙이 쏟아지면 어떻게 하나요?",
    a: "파손 보장 특송으로 배송된 작품은, 수령 후 48시간 이내에 증빙 사진과 함께 신고하시면 재배송 또는 전액 환불을 진행합니다. 배송사 귀책 여부에 따라 처리 절차가 달라질 수 있습니다.",
  },
  {
    q: "안전결제(에스크로)는 무엇인가요?",
    a: "구매 대금을 플랫폼이 보관하다가, 구매자가 작품을 수령하고 상태를 확인한 뒤 구매 확정을 해야 판매자에게 정산됩니다. 확정 전 환불 요청 시 대금은 즉시 구매자에게 돌아갑니다.",
  },
  {
    q: "단순 변심으로 환불이 가능한가요?",
    a: "수령일로부터 7일 이내 청약철회가 가능합니다. 단, 개봉 후 식물 상태가 변하거나 가치가 현저히 감소한 경우 제한될 수 있습니다. 단순 변심 시 왕복 배송비는 구매자 부담입니다.",
  },
  {
    q: "메이커 정산은 언제 받나요?",
    a: "구매 확정 후 영업일 기준 2~3일 이내에 등록하신 정산 계좌로 입금됩니다. 거래 건당 수수료가 차감됩니다(구독료 없음).",
  },
];

export default function SupportPage() {
  const [open, setOpen] = useState<number | null>(0);
  const [keyword, setKeyword] = useState("");

  const filtered = FAQS.filter(
    (f) => f.q.includes(keyword) || f.a.includes(keyword)
  );

  return (
    <div className="pt-16">
      {/* 헤더 */}
      <div className="bg-forest text-sand">
        <div className="container-px py-16 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-sand/10 text-leaf">
            <LifeBuoy size={26} />
          </span>
          <h1 className="mt-5 font-serif text-3xl font-bold md:text-4xl">고객센터</h1>
          <p className="mt-2 text-sand/70">무엇을 도와드릴까요?</p>
          {/* 검색 가능한 FAQ */}
          <div className="relative mx-auto mt-6 max-w-lg">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" />
            <input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="궁금한 점을 검색해보세요"
              className="input pl-11"
            />
          </div>
        </div>
      </div>

      <div className="container-px grid gap-12 py-14 lg:grid-cols-[1.6fr_1fr]">
        {/* FAQ */}
        <section>
          <h2 className="font-serif text-2xl font-bold text-ink">자주 묻는 질문</h2>
          <div className="mt-6 space-y-3">
            {filtered.length === 0 && (
              <p className="rounded-xl bg-white p-6 text-sm text-ink/50 shadow-card">
                ‘{keyword}’에 대한 결과가 없어요. 아래 1:1 문의를 이용해주세요.
              </p>
            )}
            {filtered.map((f, i) => (
              <div key={f.q} className="overflow-hidden rounded-2xl bg-white shadow-card">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-ink">{f.q}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-ink/40 transition ${open === i ? "rotate-180" : ""}`}
                  />
                </button>
                {open === i && (
                  <p className="border-t border-ink/5 px-5 py-4 text-sm leading-relaxed text-ink/60">
                    {f.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 1:1 문의 폼 */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl bg-white p-6 shadow-card">
            <h2 className="font-serif text-lg font-bold text-ink">1:1 문의</h2>
            <p className="mt-1 text-xs text-ink/50">영업일 기준 24시간 내 답변드립니다.</p>
            <form className="mt-5 space-y-3" onSubmit={(e) => e.preventDefault()}>
              <select className="input" defaultValue="">
                <option value="" disabled>문의 유형 선택</option>
                <option>주문 / 배송</option>
                <option>환불 / 교환</option>
                <option>결제 / 정산</option>
                <option>작품 등록 / 검증</option>
                <option>기타</option>
              </select>
              <input className="input" placeholder="이메일" type="email" />
              <textarea className="input min-h-28" placeholder="문의 내용을 적어주세요." />
              <button className="btn-primary w-full">문의 보내기</button>
            </form>
            <button className="mt-3 w-full text-center text-xs text-ink/50 hover:underline">
              내 문의 내역 확인하기
            </button>
          </div>
        </aside>
      </div>

      {/* 정책 섹션 (앵커) */}
      <section className="border-t border-ink/5 bg-white/60">
        <div className="container-px grid gap-6 py-14 md:grid-cols-3">
          <PolicyCard
            id="refund"
            icon={RefreshCw}
            title="환불 / 교환 정책"
            points={[
              "수령 후 7일 이내 청약철회 (전자상거래법 기준)",
              "배송 파손: 48시간 내 사진 신고 → 재배송/환불",
              "식물 상태 불량: 메이커 귀책 시 전액 환불·교환",
              "단순 변심: 왕복 배송비 구매자 부담",
            ]}
          />
          <PolicyCard
            id="terms"
            icon={FileText}
            title="이용약관"
            points={[
              "C2C 중개 플랫폼으로서의 역할과 책임 범위",
              "거래 건당 수수료 정책 (구독료 없음)",
              "에스크로 정산 및 분쟁 중재 절차",
              "금지 행위 및 계정 제재 기준",
            ]}
          />
          <PolicyCard
            id="privacy"
            icon={Shield}
            title="개인정보 처리방침"
            points={[
              "수집 항목: 이메일, 결제·정산 정보, 배송지",
              "이용 목적: 거래 중개, 정산, 고객 응대",
              "보유 기간 및 파기 절차",
              "제3자 제공(PG사·배송사) 범위 안내",
            ]}
          />
        </div>
      </section>
    </div>
  );
}

function PolicyCard({
  id,
  icon: Icon,
  title,
  points,
}: {
  id: string;
  icon: LucideIcon;
  title: string;
  points: string[];
}) {
  return (
    <div id={id} className="scroll-mt-24 rounded-2xl bg-white p-6 shadow-card">
      <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-ink">
        <Icon size={18} className="text-moss" /> {title}
      </h3>
      <ul className="mt-4 space-y-2 text-sm text-ink/60">
        {points.map((p) => (
          <li key={p} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-moss" /> {p}
          </li>
        ))}
      </ul>
    </div>
  );
}
