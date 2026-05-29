import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Quote, Sprout, Heart, Clock } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "브랜드 스토리",
  description: "초록빛 예술의 가치를 알아보는 곳 — 초록빛의 비전과 철학.",
};

export default function StoryPage() {
  return (
    <div>
      {/* Hero (영상/이미지) */}
      <section className="relative flex h-[80svh] min-h-[520px] items-center overflow-hidden">
        <video
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=1600&q=80"
        >
          <source
            src="https://cdn2.deevid.ai/user-video/v2_42bd464e-2561-4831-8c99-3c31fcb35900.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-forest/65" />
        <div className="container-px relative z-10">
          <p className="font-serif text-sm uppercase tracking-[0.3em] text-leaf">
            OUR STORY
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-bold leading-tight text-sand md:text-6xl">
            식물에는 시간이,
            <br />
            정성에는 가치가 있습니다
          </h1>
          <p className="mt-6 max-w-xl text-lg text-sand/80">
            초록빛은 중고품으로 취급받던 식집사의 시간을 ‘예술’로 다시 정의합니다.
          </p>
        </div>
      </section>

      {/* 플랫폼 비전 */}
      <section className="container-px py-20 md:py-28">
        <SectionHeading
          eyebrow="VISION"
          title="생태계의 불균형을 바로잡습니다"
          description="기존 중고거래에서 식물과 테라리움은 ‘쓰던 물건’이었습니다. 우리는 메이커의 시간과 정성이 정당하게 인정받고, 구매자는 실패 없이 완성형 작품을 만나는 가치 중심 마켓을 만듭니다."
          align="center"
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-3">
          {[
            { icon: Clock, title: "시간의 가치", desc: "최소 수 주간 순환을 관찰한 작품만 거래합니다." },
            { icon: Sprout, title: "생명의 정직함", desc: "식물 상태 검증으로 ‘건강함’을 보증합니다." },
            { icon: Heart, title: "공간의 위안", desc: "번아웃 직장인에게 데스크 위 작은 숲을 전합니다." },
          ].map((v) => (
            <div key={v.title} className="rounded-2xl bg-white p-7 text-center shadow-card">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-moss/10 text-moss">
                <v.icon size={22} />
              </span>
              <h3 className="mt-4 font-serif text-lg font-bold text-ink">{v.title}</h3>
              <p className="mt-2 text-sm text-ink/60">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 테라리움 예술의 가치 (비주얼) */}
      <section className="grid items-stretch md:grid-cols-2">
        <div className="relative min-h-[360px]">
          <Image
            src="https://images.unsplash.com/photo-1545241047-6083a3684587?w=1200&q=80"
            alt="이끼 테라리움"
            fill
            className="object-cover"
          />
        </div>
        <div className="flex items-center bg-moss px-8 py-16 text-sand md:px-14">
          <div>
            <h2 className="font-serif text-3xl font-bold">유리 속의 완결된 세계</h2>
            <p className="mt-5 leading-relaxed text-sand/80">
              테라리움은 단순한 화분이 아닙니다. 빛과 물, 미생물과 식물이 스스로
              순환하는 작은 생태계이자, 만든 이의 미감이 응축된 예술 작품입니다.
              초록빛은 그 완결된 세계가 깨지지 않고 당신에게 닿도록 합니다.
            </p>
            <Link
              href="/search"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-leaf px-7 py-3.5 font-semibold text-forest transition hover:bg-leaf/90"
            >
              작품 만나러 가기 <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 메이커 인터뷰 (발췌) */}
      <section className="container-px py-20 md:py-28">
        <SectionHeading eyebrow="MAKER INTERVIEW" title="메이커의 목소리" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[
            {
              q: "“하나의 작품을 올리기까지 한 달을 기다려요. 순환이 안정됐다는 확신이 들 때만요.”",
              who: "이수린 · @moss_lab",
            },
            {
              q: "“번아웃으로 무너졌던 제가 작은 정글 덕분에 다시 일어섰어요. 그 위안을 팝니다.”",
              who: "박건우 · @green_desk",
            },
          ].map((m) => (
            <figure key={m.who} className="rounded-2xl border border-ink/5 bg-white p-8 shadow-card">
              <Quote size={28} className="text-leaf" />
              <blockquote className="mt-4 font-serif text-xl font-bold leading-snug text-ink">
                {m.q}
              </blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-ink/50">{m.who}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 성공 사례 (구매자 후기) */}
      <section className="bg-sand">
        <div className="container-px py-20 md:py-28">
          <SectionHeading eyebrow="SUCCESS STORIES" title="구매자가 찾은 초록빛" align="center" />
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            {[
              { name: "직장인 5년차 · 도현", text: "퇴근 후 책상 위 숲을 바라보는 게 하루의 끝 의식이 됐어요." },
              { name: "디자이너 · 서연", text: "선물로 받은 행잉 테라리움, 받은 사람이 더 좋아하더라고요." },
              { name: "개발자 · 민재", text: "관리가 거의 필요 없는데도 살아있다는 감각이 좋아요." },
            ].map((r) => (
              <figure key={r.name} className="rounded-2xl bg-white p-7 shadow-card">
                <p className="text-sm leading-relaxed text-ink/75">“{r.text}”</p>
                <figcaption className="mt-4 text-xs font-semibold text-moss-600">
                  {r.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-forest text-center text-sand">
        <div className="container-px py-20">
          <h2 className="font-serif text-3xl font-bold md:text-4xl">
            초록빛과 함께하기
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sand/70">
            구매자로, 혹은 메이커로. 초록빛 예술의 가치를 함께 알아봐요.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/search" className="rounded-full bg-leaf px-8 py-4 font-semibold text-forest hover:bg-leaf/90">
              작품 둘러보기
            </Link>
            <Link href="/makers/register" className="rounded-full border border-sand/30 px-8 py-4 font-semibold text-sand hover:bg-sand/10">
              메이커 시작하기
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
