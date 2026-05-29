import Link from "next/link";
import { ArrowRight, ShieldCheck, Play } from "lucide-react";

// 랜딩 Hero — 영상 풀-블리드 배경 + 어두운 그라데이션 오버레이 + 짧은 카피 + CTA 1개
export default function HeroVideo() {
  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      {/* 배경 영상 (자동재생/음소거/루프, 배경 전용 — 클릭 비활성) */}
      <video
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        // 모바일 자동재생/데이터 제약 대비 poster 썸네일 fallback
        poster="https://images.unsplash.com/photo-1545241047-6083a3684587?w=1600&q=80"
      >
        <source
          src="https://cdn2.deevid.ai/user-video/v2_42bd464e-2561-4831-8c99-3c31fcb35900.mp4"
          type="video/mp4"
        />
      </video>

      {/* 어두운 그라데이션 오버레이 (가독성 확보) */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest/70 via-forest/40 to-forest/85" />

      {/* 카피 + CTA */}
      <div className="container-px relative z-10 flex h-full flex-col justify-center">
        <div className="max-w-2xl animate-fade-up">
          <span className="chip border border-sand/20 bg-sand/10 text-sand">
            <ShieldCheck size={14} /> 식물 상태 검증 · 파손 보장 특송
          </span>

          <h1 className="mt-6 font-serif text-4xl font-bold leading-tight text-sand sm:text-5xl md:text-6xl">
            내가 키운
            <br />
            <span className="text-leaf">초록빛 예술</span>의 가치를
            <br />
            알아보는 곳
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-sand/80 sm:text-lg">
            실패 없는 완성형 테라리움 전문 C2C 마켓. 전문가 수준으로 안착된 작품을
            안전하게 만나보세요.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            {/* 핵심 CTA 1개 */}
            <Link
              href="/search"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-leaf px-8 py-4 text-base font-semibold text-forest transition hover:bg-leaf/90"
            >
              작품 둘러보기 <ArrowRight size={18} />
            </Link>
            <Link
              href="/story"
              className="inline-flex items-center gap-2 rounded-full border border-sand/30 px-6 py-4 text-sm font-semibold text-sand transition hover:bg-sand/10"
            >
              <Play size={16} /> 브랜드 스토리
            </Link>
          </div>
        </div>
      </div>

      {/* 하단 스크롤 힌트 */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-xs text-sand/60">
        스크롤하여 더 보기
      </div>
    </section>
  );
}
