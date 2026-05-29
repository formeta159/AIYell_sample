import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import { MapPin, Star, Users, CalendarDays, MessageCircle, Quote } from "lucide-react";
import {
  getMakerById,
  getWorksByMaker,
  makers,
} from "@/lib/data";
import WorkCard from "@/components/work/WorkCard";

export function generateStaticParams() {
  return makers.map((m) => ({ id: m.id }));
}

export function generateMetadata({
  params,
}: {
  params: { id: string };
}): Metadata {
  const maker = getMakerById(params.id);
  if (!maker) return { title: "메이커를 찾을 수 없습니다" };
  return { title: `${maker.name} (${maker.handle})`, description: maker.bio };
}

// 데모용 메이커 리뷰
const MAKER_REVIEWS = [
  { name: "구매자 J", text: "포장이 정말 꼼꼼해요. 식물 상태도 사진 그대로였습니다." },
  { name: "구매자 S", text: "관리법까지 손편지로 동봉해주셔서 감동했어요." },
];

export default function MakerDetailPage({ params }: { params: { id: string } }) {
  const maker = getMakerById(params.id);
  if (!maker) notFound();

  const works = getWorksByMaker(maker.id);

  return (
    <div className="pt-16">
      {/* 커버 + 프로필 */}
      <div className="relative h-56 bg-forest md:h-64">
        <Image
          src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=1600&q=80"
          alt=""
          fill
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest to-transparent" />
      </div>

      <div className="container-px">
        <div className="-mt-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex items-end gap-5">
            <Image
              src={maker.avatar}
              alt={maker.name}
              width={120}
              height={120}
              className="h-28 w-28 rounded-2xl border-4 border-sand object-cover shadow-soft md:h-32 md:w-32"
            />
            <div className="pb-1">
              <h1 className="font-serif text-2xl font-bold text-ink md:text-3xl">
                {maker.name}
              </h1>
              <p className="text-sm text-ink/50">{maker.handle}</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink/60">
                <span className="flex items-center gap-1">
                  <MapPin size={13} /> {maker.location}
                </span>
                <span className="flex items-center gap-1">
                  <Star size={13} className="fill-clay text-clay" /> {maker.rating} ·
                  리뷰 {maker.reviewCount}
                </span>
                <span className="flex items-center gap-1">
                  <Users size={13} /> 팔로워 {maker.followers.toLocaleString()}
                </span>
                <span className="flex items-center gap-1">
                  <CalendarDays size={13} /> {maker.joinedAt} 가입
                </span>
              </div>
            </div>
          </div>

          {/* CTA: 팔로우 / 문의 */}
          <div className="flex gap-3">
            <button className="btn-primary">
              <Users size={16} /> 팔로우
            </button>
            <button className="btn-ghost">
              <MessageCircle size={16} /> 문의하기
            </button>
          </div>
        </div>

        {/* 메이커 스토리 */}
        <section className="mt-12 rounded-2xl bg-white p-8 shadow-card">
          <h2 className="font-serif text-xl font-bold text-ink">메이커 스토리</h2>
          <p className="mt-2 text-sm text-ink/60">{maker.bio}</p>
          <p className="mt-4 leading-relaxed text-ink/75">{maker.story}</p>
        </section>

        {/* 판매 중인 작품 */}
        <section className="mt-12">
          <div className="flex items-end justify-between">
            <h2 className="font-serif text-2xl font-bold text-ink">
              판매 중인 작품 <span className="text-moss">{works.length}</span>
            </h2>
            {/* 간단 필터 (데모) */}
            <div className="hidden gap-1 text-xs md:flex">
              {["전체", "이끼", "다육", "우림"].map((f, i) => (
                <span
                  key={f}
                  className={`rounded-full px-3 py-1.5 font-medium ${
                    i === 0 ? "bg-ink text-sand" : "text-ink/50"
                  }`}
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
            {works.map((w) => (
              <WorkCard key={w.id} work={w} />
            ))}
          </div>
        </section>

        {/* 포트폴리오 (과거 작품) */}
        <section className="mt-16">
          <h2 className="font-serif text-2xl font-bold text-ink">포트폴리오</h2>
          <p className="mt-1 text-sm text-ink/50">판매 완료된 과거 작품 기록</p>
          <div className="mt-6 grid grid-cols-3 gap-3 md:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="relative aspect-square overflow-hidden rounded-xl bg-moss/5 grayscale"
              >
                <Image
                  src={works[i % works.length].images[0]}
                  alt=""
                  fill
                  sizes="16vw"
                  className="object-cover"
                />
                <span className="absolute inset-0 grid place-items-center bg-forest/40 text-xs font-semibold text-sand">
                  판매완료
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 소셜 리뷰 */}
        <section className="my-16">
          <h2 className="font-serif text-2xl font-bold text-ink">구매자 리뷰</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {MAKER_REVIEWS.map((r) => (
              <figure key={r.name} className="rounded-2xl bg-white p-6 shadow-card">
                <Quote size={24} className="text-leaf" />
                <blockquote className="mt-3 text-sm leading-relaxed text-ink/80">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-3 text-xs font-semibold text-ink/50">
                  {r.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
