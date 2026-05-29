import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Truck,
  Sparkles,
  ArrowRight,
  Quote,
  Star,
} from "lucide-react";
import HeroVideo from "@/components/home/HeroVideo";
import SectionHeading from "@/components/ui/SectionHeading";
import WorkCard from "@/components/work/WorkCard";
import { works, makers } from "@/lib/data";

// 핵심 가치 3가지
const VALUES = [
  {
    icon: ShieldCheck,
    title: "식물 상태 검증",
    desc: "제작일과 순환 상태를 표준 폼으로 인증합니다. 건강한 작품만 판매대에 오릅니다.",
  },
  {
    icon: Truck,
    title: "파손 보장 특송",
    desc: "유리 파손·흙 쏟아짐을 막는 전용 포장 가이드와 보장 특송으로 안전하게 배송됩니다.",
  },
  {
    icon: Sparkles,
    title: "가치 중심 마켓",
    desc: "시간과 정성을 단순 중고품이 아닌 '초록빛 예술'로 정당하게 인정받습니다.",
  },
];

// 소셜 증거 (언론 노출)
const PRESS = ["가든저널", "ITEC Daily", "리빙센스", "스타트업위클리", "Plant Mag"];

// 구매자 후기
const REVIEWS = [
  {
    name: "김도현 · 개발자",
    text: "책상 위에 작은 숲이 생기니 번아웃이 한결 가벼워졌어요. 받았을 때 이미 안정된 상태라 손이 거의 안 가요.",
  },
  {
    name: "이서연 · 마케터",
    text: "유리 깨질까 걱정했는데 포장이 정말 견고했어요. 검증 정보 덕분에 믿고 구매했습니다.",
  },
];

export default function HomePage() {
  const recent = works.slice(0, 4);
  const topMakers = makers.slice(0, 3);

  return (
    <>
      {/* 1. Hero 영상 */}
      <HeroVideo />

      {/* 2. 핵심 가치 3개 */}
      <section className="container-px py-20 md:py-28">
        <SectionHeading
          eyebrow="WHY 초록빛"
          title="식물 거래의 가장 큰 벽을 해결합니다"
          description="신뢰성과 배송. C2C 식물 거래에서 가장 불안한 두 가지를 표준화된 절차로 풀어냅니다."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {VALUES.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-ink/5 bg-white p-8 shadow-card"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-moss/10 text-moss">
                <v.icon size={24} />
              </span>
              <h3 className="mt-5 font-serif text-xl font-bold text-ink">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 소셜 증거 (언론 노출) */}
      <section className="border-y border-ink/5 bg-white/60">
        <div className="container-px flex flex-col items-center gap-6 py-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-ink/40">
            이런 곳에서 소개되었습니다
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {PRESS.map((p) => (
              <span key={p} className="font-serif text-lg font-bold text-ink/30">
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 최근 작품 미리보기 */}
      <section className="container-px py-20 md:py-28">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading
            eyebrow="NEW ARRIVALS"
            title="최근 등록된 작품"
            description="방금 순환 검증을 마치고 새 주인을 기다리는 작품들."
          />
          <Link
            href="/search"
            className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-moss hover:gap-2 md:inline-flex"
          >
            전체 보기 <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">
          {recent.map((w) => (
            <WorkCard key={w.id} work={w} />
          ))}
        </div>
        <div className="mt-10 text-center md:hidden">
          <Link href="/search" className="btn-ghost">
            전체 작품 보기 <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* 5. 메이커 소개 (간략) */}
      <section className="bg-forest text-sand">
        <div className="container-px py-20 md:py-28">
          <SectionHeading
            eyebrow="MAKERS"
            title="작품 뒤의 식집사들"
            description="공간의 한계를 넘어 자신만의 초록빛을 짓는 메이커를 소개합니다."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {topMakers.map((m) => (
              <Link
                key={m.id}
                href={`/makers/${m.id}`}
                className="group rounded-2xl border border-sand/10 bg-sand/5 p-6 transition hover:bg-sand/10"
              >
                <div className="flex items-center gap-4">
                  <Image
                    src={m.avatar}
                    alt={m.name}
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-serif text-lg font-bold text-sand">{m.name}</p>
                    <p className="text-xs text-sand/50">{m.handle} · {m.location}</p>
                  </div>
                </div>
                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-sand/70">
                  {m.bio}
                </p>
                <div className="mt-4 flex items-center gap-1 text-xs text-clay">
                  <Star size={13} className="fill-clay" /> {m.rating} · 리뷰 {m.reviewCount}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 구매자 후기 */}
      <section className="container-px py-20 md:py-28">
        <SectionHeading eyebrow="REVIEWS" title="구매자의 이야기" align="center" />
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          {REVIEWS.map((r) => (
            <figure
              key={r.name}
              className="rounded-2xl border border-ink/5 bg-white p-8 shadow-card"
            >
              <Quote size={28} className="text-leaf" />
              <blockquote className="mt-4 text-base leading-relaxed text-ink/80">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-ink/60">
                {r.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 7. 하단 CTA */}
      <section className="container-px pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-moss px-8 py-16 text-center text-sand md:py-20">
          <h2 className="font-serif text-3xl font-bold md:text-4xl">
            당신의 초록빛도, 누군가의 힐링이 됩니다
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sand/80">
            취미를 수익으로. 식물 상태 검증부터 안전 정산까지, 메이커가 되는 모든
            과정을 함께합니다.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/makers/register"
              className="inline-flex items-center gap-2 rounded-full bg-leaf px-8 py-4 font-semibold text-forest transition hover:bg-leaf/90"
            >
              메이커로 작품 등록 <ArrowRight size={18} />
            </Link>
            <Link
              href="/search"
              className="inline-flex items-center gap-2 rounded-full border border-sand/30 px-6 py-4 font-semibold text-sand hover:bg-sand/10"
            >
              먼저 둘러보기
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
