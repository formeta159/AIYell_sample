import Link from "next/link";
import { Leaf, Home, Search, LifeBuoy } from "lucide-react";

// 404 — 존재하지 않는 페이지 안내
export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-forest px-5 py-24 text-center">
      <div className="max-w-md">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-sand/10 text-leaf">
          <Leaf size={36} />
        </span>
        <p className="mt-8 font-serif text-7xl font-bold text-sand">404</p>
        <h1 className="mt-3 font-serif text-2xl font-bold text-sand">
          이 화분은 비어 있어요
        </h1>
        <p className="mt-3 text-sand/60">
          찾으시는 페이지가 사라졌거나 주소가 바뀐 것 같습니다. 다른 초록빛을
          둘러보세요.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-leaf px-6 py-3 font-semibold text-forest transition hover:bg-leaf/90"
          >
            <Home size={17} /> 홈으로 이동
          </Link>
          <Link
            href="/search"
            className="inline-flex items-center gap-2 rounded-full border border-sand/30 px-6 py-3 font-semibold text-sand hover:bg-sand/10"
          >
            <Search size={17} /> 작품 둘러보기
          </Link>
        </div>

        {/* 관련 페이지 추천 */}
        <div className="mt-8 flex justify-center gap-5 text-sm text-sand/50">
          <Link href="/story" className="hover:text-sand">브랜드 스토리</Link>
          <Link href="/support" className="inline-flex items-center gap-1 hover:text-sand">
            <LifeBuoy size={14} /> 고객센터
          </Link>
          <Link href="/makers/register" className="hover:text-sand">작품 등록</Link>
        </div>
      </div>
    </div>
  );
}
