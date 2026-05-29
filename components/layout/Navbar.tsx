"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Leaf, Search, Menu, X, User, PlusCircle } from "lucide-react";

// 상단 네비게이션 메뉴 정의
const NAV = [
  { href: "/search", label: "작품 둘러보기" },
  { href: "/makers/m1", label: "메이커" },
  { href: "/story", label: "브랜드 스토리" },
  { href: "/support", label: "고객센터" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // 모바일 메뉴
  const [scrolled, setScrolled] = useState(false); // 스크롤 시 배경 처리

  // 상단이 영상 Hero인 페이지(홈/스토리)에서는 투명, 스크롤되면 불투명 처리
  const isHome = pathname === "/" || pathname === "/story";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 라우트 변경 시 모바일 메뉴 닫기
  useEffect(() => setOpen(false), [pathname]);

  const solid = !isHome || scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "bg-sand/95 shadow-sm backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav className="container-px flex h-16 items-center justify-between">
        {/* 로고 */}
        <Link href="/" className="flex items-center gap-2">
          <span
            className={`grid h-9 w-9 place-items-center rounded-full ${
              solid ? "bg-moss text-sand" : "bg-sand/20 text-sand"
            }`}
          >
            <Leaf size={18} />
          </span>
          <span
            className={`font-serif text-lg font-bold tracking-tight ${
              solid ? "text-ink" : "text-sand"
            }`}
          >
            초록빛
          </span>
        </Link>

        {/* 데스크톱 메뉴 */}
        <ul className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`text-sm font-medium transition hover:opacity-70 ${
                  solid ? "text-ink/80" : "text-sand/90"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* 우측 액션 */}
        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/search"
            aria-label="검색"
            className={`grid h-10 w-10 place-items-center rounded-full transition hover:bg-ink/5 ${
              solid ? "text-ink/70" : "text-sand"
            }`}
          >
            <Search size={18} />
          </Link>
          <Link
            href="/mypage"
            aria-label="마이페이지"
            className={`grid h-10 w-10 place-items-center rounded-full transition hover:bg-ink/5 ${
              solid ? "text-ink/70" : "text-sand"
            }`}
          >
            <User size={18} />
          </Link>
          <Link href="/makers/register" className="btn-primary">
            <PlusCircle size={16} /> 작품 등록
          </Link>
        </div>

        {/* 모바일 토글 */}
        <button
          className={`grid h-10 w-10 place-items-center rounded-full md:hidden ${
            solid ? "text-ink" : "text-sand"
          }`}
          onClick={() => setOpen((v) => !v)}
          aria-label="메뉴 열기"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* 모바일 드롭다운 */}
      {open && (
        <div className="border-t border-ink/10 bg-sand md:hidden">
          <ul className="container-px flex flex-col gap-1 py-4">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-3 py-3 text-sm font-medium text-ink/80 hover:bg-ink/5"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 flex gap-2 px-1">
              <Link href="/login" className="btn-ghost flex-1">
                로그인
              </Link>
              <Link href="/makers/register" className="btn-primary flex-1">
                작품 등록
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
