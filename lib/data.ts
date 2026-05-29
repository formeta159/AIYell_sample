// ─────────────────────────────────────────────────────────────
// 데모용 목(mock) 데이터 + 타입 정의
// 실제 서비스에서는 FastAPI/DB 응답으로 교체합니다.
// ─────────────────────────────────────────────────────────────

export type CycleStatus = "안정 순환" | "순환 안착 중" | "신규 제작";

export interface Maker {
  id: string;
  name: string;
  handle: string; // @핸들
  avatar: string;
  bio: string;
  location: string;
  story: string;
  followers: number;
  rating: number; // 0~5
  reviewCount: number;
  joinedAt: string; // YYYY-MM
}

export interface Work {
  id: string;
  title: string;
  price: number;
  images: string[];
  makerId: string;
  category: "이끼 테라리움" | "다육 테라리움" | "우림 비바리움" | "미니 정원";
  size: string; // 유리 사이즈
  description: string;
  plants: string[]; // 식물 정보
  craftedAt: string; // 제작일 YYYY-MM-DD
  cycleStatus: CycleStatus;
  verified: boolean; // 식물 상태 검증 완료 여부
  likes: number;
  tags: string[];
}

// ── 메이커(판매자) ───────────────────────────────────────────
export const makers: Maker[] = [
  {
    id: "m1",
    name: "이수린",
    handle: "@moss_lab",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=240&q=80",
    bio: "5년 차 이끼 테라리움 메이커. 폐쇄 생태계의 자생 순환을 연구합니다.",
    location: "서울 성수",
    story:
      "데스크 위 작은 숲이 주는 위안을 믿습니다. 모든 작품은 최소 4주간 순환을 관찰한 뒤에만 판매대에 올립니다. 식물의 시간을 존중하는 거래를 지향해요.",
    followers: 1240,
    rating: 4.9,
    reviewCount: 87,
    joinedAt: "2023-03",
  },
  {
    id: "m2",
    name: "박건우",
    handle: "@green_desk",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240&q=80",
    bio: "개발자 출신 식집사. 번아웃을 정원으로 치료 중.",
    location: "경기 판교",
    story:
      "온종일 모니터 앞에 앉아 있던 제가 살아난 건 책상 위 우림 비바리움 덕분이었어요. 같은 위안을 더 많은 직장인에게 전하고 싶습니다.",
    followers: 880,
    rating: 4.8,
    reviewCount: 52,
    joinedAt: "2023-09",
  },
  {
    id: "m3",
    name: "정하늬",
    handle: "@haneul_garden",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=240&q=80",
    bio: "다육 & 미니 정원 전문. 빛과 물의 균형을 디자인합니다.",
    location: "부산 해운대",
    story:
      "취미로 시작한 다육이 가드닝이 어느새 베란다를 가득 채웠습니다. 공간의 한계를 만난 식집사들이 자연스럽게 모이는 곳을 꿈꿔요.",
    followers: 2030,
    rating: 5.0,
    reviewCount: 134,
    joinedAt: "2022-11",
  },
];

// ── 작품 ─────────────────────────────────────────────────────
export const works: Work[] = [
  {
    id: "w1",
    title: "안개 낀 이끼 숲, 클로즈드 글라스",
    price: 128000,
    images: [
      "https://images.unsplash.com/photo-1545241047-6083a3684587?w=900&q=80",
      "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=900&q=80",
    ],
    makerId: "m1",
    category: "이끼 테라리움",
    size: "지름 18cm · 높이 24cm",
    description:
      "스코틀랜드 이끼와 자생 양치류를 배치한 폐쇄형 생태계입니다. 한 번 세팅 후 2~3주에 한 번 가벼운 환기만으로 유지됩니다. 내부 결로를 통해 물이 자체 순환합니다.",
    plants: ["쿠션모스", "서리이끼", "프테리스 양치류"],
    craftedAt: "2026-04-12",
    cycleStatus: "안정 순환",
    verified: true,
    likes: 312,
    tags: ["데스크테리어", "초보추천", "저관리"],
  },
  {
    id: "w2",
    title: "책상 위 우림 비바리움 — 미니 정글",
    price: 219000,
    images: [
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=900&q=80",
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=900&q=80",
    ],
    makerId: "m2",
    category: "우림 비바리움",
    size: "가로 30cm · 세로 30cm · 높이 45cm",
    description:
      "고온다습 환경을 좋아하는 열대 식물로 구성한 우림형 비바리움입니다. 자동 분무 노즐 장착, 코르크 백월에 착생식물을 배치했습니다.",
    plants: ["네오레겔리아", "필레아", "착생 난초", "프테리스"],
    craftedAt: "2026-03-28",
    cycleStatus: "안정 순환",
    verified: true,
    likes: 256,
    tags: ["프리미엄", "자동분무", "열대"],
  },
  {
    id: "w3",
    title: "사막의 오후 — 다육 미니 정원",
    price: 74000,
    images: [
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=900&q=80",
      "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=900&q=80",
    ],
    makerId: "m3",
    category: "다육 테라리움",
    size: "가로 22cm · 높이 12cm",
    description:
      "건조한 환경을 좋아하는 다육식물 5종을 모래와 화산석으로 연출했습니다. 햇빛 잘 드는 창가에 두고 3주에 한 번 소량 급수하면 됩니다.",
    plants: ["에케베리아", "립살리스", "하워시아"],
    craftedAt: "2026-04-30",
    cycleStatus: "순환 안착 중",
    verified: true,
    likes: 198,
    tags: ["저관리", "햇빛", "입문"],
  },
  {
    id: "w4",
    title: "이끼 정원 큐브 — 화이트 데스크 에디션",
    price: 96000,
    images: [
      "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=900&q=80",
      "https://images.unsplash.com/photo-1545241047-6083a3684587?w=900&q=80",
    ],
    makerId: "m1",
    category: "이끼 테라리움",
    size: "정육면체 15cm",
    description:
      "미니멀한 큐브 글라스에 이끼와 작은 돌을 배치한 데스크 전용 사이즈입니다. 화이트 톤 인테리어와 잘 어울립니다.",
    plants: ["쿠션모스", "우산이끼"],
    craftedAt: "2026-05-05",
    cycleStatus: "순환 안착 중",
    verified: true,
    likes: 174,
    tags: ["데스크테리어", "미니멀", "선물추천"],
  },
  {
    id: "w5",
    title: "달빛 양치 우림 — 라지 글라스돔",
    price: 287000,
    images: [
      "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=900&q=80",
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=900&q=80",
    ],
    makerId: "m2",
    category: "우림 비바리움",
    size: "지름 28cm · 높이 40cm",
    description:
      "대형 글라스돔에 양치식물과 이끼를 풍성하게 연출한 시그니처 작품입니다. 거실 포인트 인테리어로 추천합니다.",
    plants: ["아디안텀", "후마타", "쿠션모스", "싱고니움"],
    craftedAt: "2026-03-15",
    cycleStatus: "안정 순환",
    verified: true,
    likes: 421,
    tags: ["프리미엄", "거실", "시그니처"],
  },
  {
    id: "w6",
    title: "초록 물방울 — 행잉 미니 테라리움",
    price: 52000,
    images: [
      "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=900&q=80",
      "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=900&q=80",
    ],
    makerId: "m3",
    category: "미니 정원",
    size: "지름 10cm 행잉볼",
    description:
      "공중에 매달아 즐기는 행잉형 미니 테라리움입니다. 가벼운 무게로 창가나 책상 위 어디든 연출할 수 있습니다.",
    plants: ["틸란드시아", "미니 이끼"],
    craftedAt: "2026-05-10",
    cycleStatus: "신규 제작",
    verified: true,
    likes: 143,
    tags: ["행잉", "입문", "선물추천"],
  },
];

// ── 조회 헬퍼 ────────────────────────────────────────────────
export function getWorkById(id: string): Work | undefined {
  return works.find((w) => w.id === id);
}

export function getMakerById(id: string): Maker | undefined {
  return makers.find((m) => m.id === id);
}

export function getWorksByMaker(makerId: string): Work[] {
  return works.filter((w) => w.makerId === makerId);
}

export function getRelatedWorks(work: Work, limit = 3): Work[] {
  return works
    .filter((w) => w.id !== work.id && w.category === work.category)
    .concat(works.filter((w) => w.id !== work.id && w.category !== work.category))
    .slice(0, limit);
}

// 가격 포맷 (원)
export function formatKRW(n: number): string {
  return n.toLocaleString("ko-KR") + "원";
}
