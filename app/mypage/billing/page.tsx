"use client";

import Link from "next/link";
import { ArrowLeft, CreditCard, Plus, Landmark, Trash2, Receipt } from "lucide-react";
import { formatKRW } from "@/lib/data";

// 데모 거래 내역
const TX = [
  { id: "t1", label: "안개 낀 이끼 숲 — 구매", amount: -128000, date: "2026-05-25", type: "결제" },
  { id: "t2", label: "이끼 정원 큐브 — 판매 정산", amount: 88800, date: "2026-05-20", type: "정산" },
  { id: "t3", label: "사막의 오후 — 구매", amount: -74000, date: "2026-05-18", type: "결제" },
];

export default function BillingPage() {
  return (
    <div className="pt-16">
      <div className="container-px max-w-4xl py-10">
        <Link href="/mypage" className="mb-6 inline-flex items-center gap-1 text-sm text-ink/50 hover:text-moss">
          <ArrowLeft size={15} /> 마이페이지
        </Link>

        <h1 className="font-serif text-3xl font-bold text-ink">결제 / 정산 관리</h1>
        <p className="mt-2 text-sm text-ink/50">
          결제 수단과 정산 계좌를 관리하고 거래 내역을 확인하세요.
        </p>

        {/* 결제 수단 */}
        <section className="mt-8">
          <h2 className="mb-3 flex items-center gap-2 font-serif text-lg font-bold text-ink">
            <CreditCard size={18} className="text-moss" /> 결제 수단
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-2xl bg-white p-5 shadow-card">
              <div className="flex items-center gap-4">
                <span className="grid h-10 w-14 place-items-center rounded-lg bg-gradient-to-br from-moss to-forest text-xs font-bold text-sand">
                  VISA
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">신한카드 •••• 4821</p>
                  <p className="text-xs text-ink/50">기본 결제 수단</p>
                </div>
              </div>
              <button aria-label="삭제" className="text-ink/30 hover:text-rose-500">
                <Trash2 size={18} />
              </button>
            </div>
            <button className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-ink/15 py-4 text-sm font-medium text-ink/60 hover:border-moss hover:text-moss">
              <Plus size={16} /> 카드 등록하기
            </button>
          </div>
        </section>

        {/* 정산 계좌 */}
        <section className="mt-10">
          <h2 className="mb-3 flex items-center gap-2 font-serif text-lg font-bold text-ink">
            <Landmark size={18} className="text-moss" /> 정산 계좌 (메이커)
          </h2>
          <div className="rounded-2xl bg-white p-5 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-ink">국민은행 •••• 0142</p>
                <p className="text-xs text-ink/50">예금주: 김초록 · 판매 대금 입금 계좌</p>
              </div>
              <button className="btn-ghost px-4 py-2 text-xs">변경</button>
            </div>
            <p className="mt-4 rounded-xl bg-moss/5 p-3 text-xs text-ink/60">
              구매 확정 후 영업일 기준 2~3일 내 정산됩니다. 거래 건당 수수료가
              차감된 금액이 입금됩니다.
            </p>
          </div>
        </section>

        {/* 거래 내역 */}
        <section className="mt-10">
          <h2 className="mb-3 flex items-center gap-2 font-serif text-lg font-bold text-ink">
            <Receipt size={18} className="text-moss" /> 거래 내역
          </h2>
          <div className="overflow-hidden rounded-2xl bg-white shadow-card">
            <ul className="divide-y divide-ink/5">
              {TX.map((t) => (
                <li key={t.id} className="flex items-center justify-between px-5 py-4">
                  <div>
                    <p className="text-sm font-medium text-ink">{t.label}</p>
                    <p className="text-xs text-ink/40">{t.date} · {t.type}</p>
                  </div>
                  <span className={`text-sm font-bold ${t.amount > 0 ? "text-moss" : "text-ink"}`}>
                    {t.amount > 0 ? "+" : ""}
                    {formatKRW(Math.abs(t.amount))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-3 text-center text-xs text-ink/40">
            현금영수증 · 카드 매출전표는 각 거래 상세에서 발급/조회할 수 있습니다.
          </p>
        </section>
      </div>
    </div>
  );
}
