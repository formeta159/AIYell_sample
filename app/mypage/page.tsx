"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Package,
  Store,
  Heart,
  Star,
  Bell,
  Settings,
  CreditCard,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { works, formatKRW } from "@/lib/data";

const TABS = [
  { key: "orders", label: "주문/배송", icon: Package },
  { key: "sales", label: "판매 내역", icon: Store },
  { key: "wishlist", label: "위시리스트", icon: Heart },
  { key: "activity", label: "나의 활동", icon: Star },
  { key: "notify", label: "알림 설정", icon: Bell },
] as const;

type TabKey = (typeof TABS)[number]["key"];

// 데모 주문 데이터
const ORDERS = [
  { id: "o1", work: works[0], status: "배송 중", date: "2026-05-25", tracking: "에스크로 보관 중" },
  { id: "o2", work: works[2], status: "배송 완료", date: "2026-05-18", tracking: "구매 확정 완료" },
];

export default function MyPage() {
  const [tab, setTab] = useState<TabKey>("orders");

  return (
    <div className="pt-16">
      <div className="container-px py-10">
        {/* 프로필 요약 헤더 */}
        <div className="flex flex-col gap-5 rounded-2xl bg-forest p-6 text-sand md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&q=80"
              alt="내 프로필"
              width={64}
              height={64}
              className="h-16 w-16 rounded-full object-cover ring-2 ring-leaf"
            />
            <div>
              <p className="font-serif text-xl font-bold text-sand">초록지기님</p>
              <p className="text-sm text-sand/60">구매 4 · 판매 2 · 팔로잉 12</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link href="/mypage/profile" className="rounded-full border border-sand/30 px-4 py-2 text-sm font-medium text-sand hover:bg-sand/10">
              프로필 편집
            </Link>
            <Link href="/mypage/billing" className="rounded-full bg-leaf px-4 py-2 text-sm font-semibold text-forest hover:bg-leaf/90">
              결제/정산 관리
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[220px_1fr]">
          {/* 탭 메뉴 */}
          <aside>
            <ul className="space-y-1">
              {TABS.map((t) => (
                <li key={t.key}>
                  <button
                    onClick={() => setTab(t.key)}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      tab === t.key ? "bg-moss text-sand" : "text-ink/70 hover:bg-ink/5"
                    }`}
                  >
                    <t.icon size={17} /> {t.label}
                  </button>
                </li>
              ))}
              <li className="mt-2 border-t border-ink/10 pt-2">
                <Link href="/mypage/profile" className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-ink/70 hover:bg-ink/5">
                  <Settings size={17} /> 회원 정보 수정
                </Link>
              </li>
              <li>
                <Link href="/mypage/billing" className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-ink/70 hover:bg-ink/5">
                  <CreditCard size={17} /> 결제 정보 관리
                </Link>
              </li>
            </ul>
          </aside>

          {/* 탭 콘텐츠 */}
          <div className="min-h-[400px]">
            {tab === "orders" && (
              <Panel title="주문 / 배송 현황">
                <div className="space-y-4">
                  {ORDERS.map((o) => (
                    <div key={o.id} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-card">
                      <Image src={o.work.images[0]} alt="" width={72} height={72} className="h-[72px] w-[72px] rounded-xl object-cover" />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-ink">{o.work.title}</p>
                        <p className="mt-0.5 text-xs text-ink/50">주문일 {o.date} · {formatKRW(o.work.price)}</p>
                        <p className="mt-1 flex items-center gap-1 text-xs text-moss">
                          <Truck size={12} /> {o.tracking}
                        </p>
                      </div>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        o.status === "배송 완료" ? "bg-moss/10 text-moss" : "bg-clay/15 text-clay"
                      }`}>
                        {o.status}
                      </span>
                    </div>
                  ))}
                </div>
              </Panel>
            )}

            {tab === "sales" && (
              <Panel title="판매 내역">
                <div className="space-y-4">
                  {works.slice(3, 5).map((w) => (
                    <div key={w.id} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-card">
                      <Image src={w.images[0]} alt="" width={72} height={72} className="h-[72px] w-[72px] rounded-xl object-cover" />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-ink">{w.title}</p>
                        <p className="mt-0.5 text-xs text-ink/50">{formatKRW(w.price)} · 좋아요 {w.likes}</p>
                      </div>
                      <span className="rounded-full bg-leaf/15 px-3 py-1 text-xs font-semibold text-moss-600">판매 중</span>
                    </div>
                  ))}
                </div>
                <Link href="/makers/register" className="btn-primary mt-6">새 작품 등록하기</Link>
              </Panel>
            )}

            {tab === "wishlist" && (
              <Panel title="위시리스트">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {works.slice(0, 3).map((w) => (
                    <Link key={w.id} href={`/works/${w.id}`} className="card">
                      <div className="relative aspect-[4/5]">
                        <Image src={w.images[0]} alt="" fill sizes="33vw" className="object-cover" />
                      </div>
                      <div className="p-3">
                        <p className="line-clamp-1 text-sm font-semibold text-ink">{w.title}</p>
                        <p className="mt-1 text-sm font-bold text-ink">{formatKRW(w.price)}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </Panel>
            )}

            {tab === "activity" && (
              <Panel title="나의 활동">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Stat label="찜한 작품" value="8" icon={Heart} />
                  <Stat label="작성한 리뷰" value="3" icon={Star} />
                  <Stat label="팔로잉 메이커" value="12" icon={Store} />
                  <Stat label="구매 확정" value="4" icon={Package} />
                </div>
              </Panel>
            )}

            {tab === "notify" && (
              <Panel title="알림 설정">
                <ul className="divide-y divide-ink/5 rounded-2xl bg-white px-5 shadow-card">
                  {[
                    "주문 / 배송 상태 변경 알림",
                    "위시리스트 작품 가격 변동",
                    "팔로우 메이커 신규 작품",
                    "이벤트 및 혜택 소식",
                  ].map((label, i) => (
                    <li key={label} className="flex items-center justify-between py-4">
                      <span className="text-sm text-ink/80">{label}</span>
                      <Toggle defaultOn={i < 3} />
                    </li>
                  ))}
                </ul>
              </Panel>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h1 className="mb-5 font-serif text-2xl font-bold text-ink">{title}</h1>
      {children}
    </section>
  );
}

function Stat({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-card">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-moss/10 text-moss">
        <Icon size={20} />
      </span>
      <div>
        <p className="text-2xl font-bold text-ink">{value}</p>
        <p className="text-xs text-ink/50">{label}</p>
      </div>
    </div>
  );
}

// 토글 스위치 (데모)
function Toggle({ defaultOn }: { defaultOn?: boolean }) {
  const [on, setOn] = useState(!!defaultOn);
  return (
    <button
      onClick={() => setOn((v) => !v)}
      className={`relative h-6 w-11 rounded-full transition ${on ? "bg-moss" : "bg-ink/15"}`}
      aria-pressed={on}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${
          on ? "left-[22px]" : "left-0.5"
        }`}
      />
    </button>
  );
}
