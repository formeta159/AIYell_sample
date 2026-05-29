import Link from "next/link";
import { Leaf, Instagram, Youtube, Mail } from "lucide-react";

// 푸터 링크 그룹
const GROUPS = [
  {
    title: "마켓",
    links: [
      { href: "/search", label: "작품 둘러보기" },
      { href: "/makers/register", label: "작품 등록하기" },
      { href: "/makers/m1", label: "메이커 찾기" },
    ],
  },
  {
    title: "서비스",
    links: [
      { href: "/story", label: "브랜드 스토리" },
      { href: "/support", label: "고객센터 / FAQ" },
      { href: "/mypage", label: "마이페이지" },
    ],
  },
  {
    title: "정책",
    links: [
      { href: "/support#refund", label: "환불 / 교환 정책" },
      { href: "/support#terms", label: "이용약관" },
      { href: "/support#privacy", label: "개인정보 처리방침" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-sand/80">
      <div className="container-px grid gap-10 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        {/* 브랜드 */}
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-moss text-sand">
              <Leaf size={18} />
            </span>
            <span className="font-serif text-lg font-bold text-sand">초록빛</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-sand/60">
            내가 키운 초록빛 예술의 가치를 알아보는 곳. 식물 상태 검증과 파손 보장
            특송으로 실패 없는 완성형 테라리움을 거래합니다.
          </p>
          <div className="mt-5 flex gap-3">
            <a href="#" aria-label="인스타그램" className="rounded-full bg-sand/10 p-2 hover:bg-sand/20">
              <Instagram size={18} />
            </a>
            <a href="#" aria-label="유튜브" className="rounded-full bg-sand/10 p-2 hover:bg-sand/20">
              <Youtube size={18} />
            </a>
            <a href="#" aria-label="이메일" className="rounded-full bg-sand/10 p-2 hover:bg-sand/20">
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* 링크 그룹 */}
        {GROUPS.map((g) => (
          <div key={g.title}>
            <h3 className="font-serif text-sm font-bold text-sand">{g.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {g.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-sand/60 transition hover:text-sand"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* 사업자 정보 (통신판매업 신고 등) */}
      <div className="border-t border-sand/10">
        <div className="container-px flex flex-col gap-2 py-6 text-xs text-sand/40 md:flex-row md:items-center md:justify-between">
          <p>
            (주)초록빛 · 대표 1인 메이커 · 사업자등록번호 000-00-00000 ·
            통신판매업신고 2026-서울성수-0000
          </p>
          <p>© 2026 Chorokbit. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
