"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search as SearchIcon, SlidersHorizontal, Leaf } from "lucide-react";
import WorkCard from "@/components/work/WorkCard";
import { works } from "@/lib/data";

const CATEGORIES = [
  "전체",
  "이끼 테라리움",
  "다육 테라리움",
  "우림 비바리움",
  "미니 정원",
] as const;

const SORTS = [
  { key: "recent", label: "최신순" },
  { key: "popular", label: "인기순" },
  { key: "low", label: "낮은 가격순" },
  { key: "high", label: "높은 가격순" },
] as const;

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("전체");
  const [sort, setSort] = useState<(typeof SORTS)[number]["key"]>("recent");
  const [maxPrice, setMaxPrice] = useState(300000);

  // 필터링 + 정렬
  const results = useMemo(() => {
    let list = works.filter((w) => {
      const matchQuery =
        !query ||
        w.title.includes(query) ||
        w.tags.some((t) => t.includes(query)) ||
        w.category.includes(query);
      const matchCat = category === "전체" || w.category === category;
      const matchPrice = w.price <= maxPrice;
      return matchQuery && matchCat && matchPrice;
    });

    list = [...list].sort((a, b) => {
      if (sort === "popular") return b.likes - a.likes;
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return b.craftedAt.localeCompare(a.craftedAt); // recent
    });
    return list;
  }, [query, category, sort, maxPrice]);

  return (
    <div className="pt-16">
      {/* 검색 헤더 */}
      <div className="border-b border-ink/5 bg-white/60">
        <div className="container-px py-10">
          <h1 className="font-serif text-3xl font-bold text-ink">작품 둘러보기</h1>
          <div className="relative mt-5 max-w-xl">
            <SearchIcon
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="작품명, 태그, 카테고리로 검색"
              className="input pl-11"
            />
          </div>
        </div>
      </div>

      <div className="container-px grid gap-10 py-10 lg:grid-cols-[240px_1fr]">
        {/* 필터 사이드바 */}
        <aside className="space-y-8">
          <div>
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink">
              <SlidersHorizontal size={15} /> 카테고리
            </p>
            <ul className="space-y-1">
              {CATEGORIES.map((c) => (
                <li key={c}>
                  <button
                    onClick={() => setCategory(c)}
                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                      category === c
                        ? "bg-moss text-sand"
                        : "text-ink/70 hover:bg-ink/5"
                    }`}
                  >
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-ink">최대 가격</p>
            <input
              type="range"
              min={50000}
              max={300000}
              step={10000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-moss"
            />
            <p className="mt-1 text-sm text-ink/60">
              ~ {maxPrice.toLocaleString("ko-KR")}원
            </p>
          </div>
        </aside>

        {/* 결과 영역 */}
        <div>
          {/* 정렬 + 카운트 */}
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-ink/60">
              총 <strong className="text-ink">{results.length}</strong>개 작품
              {query && (
                <span className="ml-1">
                  · ‘<span className="text-moss">{query}</span>’ 검색 결과
                </span>
              )}
            </p>
            <div className="flex gap-1">
              {SORTS.map((s) => (
                <button
                  key={s.key}
                  onClick={() => setSort(s.key)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    sort === s.key
                      ? "bg-ink text-sand"
                      : "text-ink/50 hover:bg-ink/5"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* 카드 그리드 (Masonry 느낌의 반응형 그리드) */}
          {results.length > 0 ? (
            <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
              {results.map((w) => (
                <WorkCard key={w.id} work={w} />
              ))}
            </div>
          ) : (
            // Empty State
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink/15 py-24 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-moss/10 text-moss">
                <Leaf size={28} />
              </span>
              <p className="mt-5 font-serif text-lg font-bold text-ink">
                조건에 맞는 작품이 없어요
              </p>
              <p className="mt-1 text-sm text-ink/50">
                검색어나 필터를 바꿔보세요.
              </p>
              <button
                onClick={() => {
                  setQuery("");
                  setCategory("전체");
                  setMaxPrice(300000);
                }}
                className="btn-ghost mt-6"
              >
                필터 초기화
              </button>
            </div>
          )}

          {/* 페이지네이션 (데모) */}
          {results.length > 0 && (
            <div className="mt-12 flex justify-center gap-1">
              {[1, 2, 3].map((n) => (
                <button
                  key={n}
                  className={`h-9 w-9 rounded-full text-sm font-medium transition ${
                    n === 1 ? "bg-moss text-sand" : "text-ink/50 hover:bg-ink/5"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          )}

          {/* 등록 유도 */}
          <p className="mt-10 text-center text-sm text-ink/50">
            찾는 작품이 없나요?{" "}
            <Link href="/makers/register" className="font-semibold text-moss">
              직접 메이커가 되어보세요 →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
