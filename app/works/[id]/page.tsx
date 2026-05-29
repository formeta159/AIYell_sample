import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ShieldCheck,
  CalendarDays,
  Sprout,
  Ruler,
  Truck,
  Lock,
  Heart,
  Share2,
  Star,
  ArrowRight,
} from "lucide-react";
import {
  getWorkById,
  getMakerById,
  getRelatedWorks,
  formatKRW,
  works,
} from "@/lib/data";
import WorkCard from "@/components/work/WorkCard";

// 정적 경로 생성 (SSG)
export function generateStaticParams() {
  return works.map((w) => ({ id: w.id }));
}

// 동적 메타데이터 (SEO)
export function generateMetadata({
  params,
}: {
  params: { id: string };
}): Metadata {
  const work = getWorkById(params.id);
  if (!work) return { title: "작품을 찾을 수 없습니다" };
  return {
    title: work.title,
    description: work.description.slice(0, 120),
    openGraph: { images: [work.images[0]] },
  };
}

export default function WorkDetailPage({ params }: { params: { id: string } }) {
  const work = getWorkById(params.id);
  if (!work) notFound();

  const maker = getMakerById(work.makerId);
  const related = getRelatedWorks(work);

  return (
    <div className="pt-16">
      <div className="container-px py-10">
        {/* 브레드크럼 */}
        <nav className="mb-6 text-xs text-ink/40">
          <Link href="/" className="hover:text-moss">홈</Link> /{" "}
          <Link href="/search" className="hover:text-moss">작품</Link> /{" "}
          <span className="text-ink/70">{work.category}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* 좌: 갤러리 */}
          <div>
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-moss/5">
              <Image
                src={work.images[0]}
                alt={work.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="mt-3 grid grid-cols-4 gap-3">
              {work.images.concat(work.images).slice(0, 4).map((src, i) => (
                <div
                  key={i}
                  className="relative aspect-square overflow-hidden rounded-xl bg-moss/5 ring-1 ring-ink/5"
                >
                  <Image src={src} alt="" fill sizes="20vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* 우: 정보 + 구매 */}
          <div>
            <div className="flex items-center gap-2">
              <span className="chip">{work.category}</span>
              {work.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-moss/10 px-3 py-1 text-xs font-semibold text-moss">
                  <ShieldCheck size={13} /> 식물 상태 검증 완료
                </span>
              )}
            </div>

            <h1 className="mt-4 font-serif text-3xl font-bold leading-snug text-ink">
              {work.title}
            </h1>

            {/* 메이커 */}
            <Link
              href={`/makers/${maker?.id}`}
              className="mt-4 inline-flex items-center gap-3 rounded-xl border border-ink/5 bg-white p-3 pr-5 transition hover:shadow-card"
            >
              <Image
                src={maker!.avatar}
                alt={maker!.name}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-ink">{maker?.name}</p>
                <p className="flex items-center gap-1 text-xs text-ink/50">
                  <Star size={11} className="fill-clay text-clay" /> {maker?.rating} ·
                  팔로워 {maker?.followers.toLocaleString()}
                </p>
              </div>
            </Link>

            <p className="mt-6 text-3xl font-bold text-ink">{formatKRW(work.price)}</p>

            {/* 검증 정보 카드 */}
            <dl className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-sand p-5 text-sm">
              <div className="flex items-center gap-2">
                <CalendarDays size={16} className="text-moss" />
                <span className="text-ink/50">제작일</span>
                <span className="ml-auto font-medium text-ink">{work.craftedAt}</span>
              </div>
              <div className="flex items-center gap-2">
                <Sprout size={16} className="text-moss" />
                <span className="text-ink/50">순환 상태</span>
                <span className="ml-auto font-medium text-ink">{work.cycleStatus}</span>
              </div>
              <div className="col-span-2 flex items-center gap-2">
                <Ruler size={16} className="text-moss" />
                <span className="text-ink/50">사이즈</span>
                <span className="ml-auto font-medium text-ink">{work.size}</span>
              </div>
            </dl>

            {/* 구매 CTA */}
            <div className="mt-6 flex gap-3">
              <button className="btn-primary flex-1 py-4 text-base">
                <Lock size={18} /> 안전결제로 구매하기
              </button>
              <button
                aria-label="장바구니"
                className="grid w-14 place-items-center rounded-full border border-moss/30 text-moss hover:bg-moss/5"
              >
                <Heart size={20} />
              </button>
              <button
                aria-label="공유"
                className="grid w-14 place-items-center rounded-full border border-moss/30 text-moss hover:bg-moss/5"
              >
                <Share2 size={20} />
              </button>
            </div>

            {/* 안전결제 / 배송 안내 */}
            <div className="mt-5 space-y-2 rounded-2xl border border-moss/15 bg-moss/5 p-5 text-sm">
              <p className="flex items-start gap-2 text-ink/70">
                <Lock size={16} className="mt-0.5 shrink-0 text-moss" />
                <span>
                  <strong className="text-ink">에스크로 안전결제</strong> — 작품 수령 및
                  상태 확인 전까지 대금은 플랫폼이 안전하게 보관합니다.
                </span>
              </p>
              <p className="flex items-start gap-2 text-ink/70">
                <Truck size={16} className="mt-0.5 shrink-0 text-moss" />
                <span>
                  <strong className="text-ink">파손 보장 특송</strong> — 유리 파손·흙
                  쏟아짐 발생 시 사진 신고로 재배송 또는 전액 환불.
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* 작품 설명 + 식물 정보 */}
        <div className="mt-16 grid gap-10 lg:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="font-serif text-xl font-bold text-ink">작품 이야기</h2>
            <p className="mt-4 whitespace-pre-line leading-relaxed text-ink/70">
              {work.description}
            </p>
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-ink">식물 정보</h2>
            <ul className="mt-4 space-y-2">
              {work.plants.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm shadow-card"
                >
                  <Sprout size={16} className="text-leaf" /> {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 관련 작품 추천 */}
      <section className="border-t border-ink/5 bg-white/60">
        <div className="container-px py-16">
          <div className="flex items-end justify-between">
            <h2 className="font-serif text-2xl font-bold text-ink">관련 작품 추천</h2>
            <Link
              href="/search"
              className="inline-flex items-center gap-1 text-sm font-semibold text-moss hover:gap-2"
            >
              더 보기 <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3">
            {related.map((w) => (
              <WorkCard key={w.id} work={w} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
