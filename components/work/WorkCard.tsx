import Link from "next/link";
import Image from "next/image";
import { Heart, ShieldCheck } from "lucide-react";
import { type Work, getMakerById, formatKRW } from "@/lib/data";

// 작품 카드 — 홈/검색/메이커 페이지에서 공용 사용
export default function WorkCard({ work }: { work: Work }) {
  const maker = getMakerById(work.makerId);

  return (
    <Link href={`/works/${work.id}`} className="group block">
      <article className="card hover:-translate-y-1 hover:shadow-soft">
        {/* 썸네일 */}
        <div className="relative aspect-[4/5] overflow-hidden bg-moss/5">
          <Image
            src={work.images[0]}
            alt={work.title}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          {/* 검증 배지 */}
          {work.verified && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-forest/85 px-2.5 py-1 text-[11px] font-semibold text-leaf backdrop-blur">
              <ShieldCheck size={12} /> 검증 완료
            </span>
          )}
          {/* 좋아요 */}
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/85 px-2 py-1 text-[11px] font-medium text-ink/70 backdrop-blur">
            <Heart size={12} className="fill-rose-400 text-rose-400" /> {work.likes}
          </span>
        </div>

        {/* 정보 */}
        <div className="p-4">
          <p className="text-xs font-medium text-moss-500">{work.category}</p>
          <h3 className="mt-1 line-clamp-2 font-serif text-base font-bold leading-snug text-ink">
            {work.title}
          </h3>
          <p className="mt-1 text-xs text-ink/50">{maker?.name} · {maker?.handle}</p>
          <p className="mt-3 text-lg font-bold text-ink">{formatKRW(work.price)}</p>
        </div>
      </article>
    </Link>
  );
}
