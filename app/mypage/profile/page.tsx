"use client";

import Link from "next/link";
import Image from "next/image";
import { Camera, ArrowLeft, Instagram, Youtube, Save } from "lucide-react";

export default function ProfileEditPage() {
  return (
    <div className="pt-16">
      <div className="container-px max-w-3xl py-10">
        <Link href="/mypage" className="mb-6 inline-flex items-center gap-1 text-sm text-ink/50 hover:text-moss">
          <ArrowLeft size={15} /> 마이페이지
        </Link>

        <h1 className="font-serif text-3xl font-bold text-ink">프로필 편집</h1>
        <p className="mt-2 text-sm text-ink/50">
          메이커 페이지와 리뷰에 노출되는 정보입니다.
        </p>

        <form className="mt-8 space-y-8" onSubmit={(e) => e.preventDefault()}>
          {/* 프로필 사진 */}
          <section className="rounded-2xl bg-white p-6 shadow-card">
            <p className="label">프로필 사진</p>
            <div className="mt-2 flex items-center gap-5">
              <div className="relative">
                <Image
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&q=80"
                  alt="프로필"
                  width={88}
                  height={88}
                  className="h-[88px] w-[88px] rounded-full object-cover"
                />
                <span className="absolute bottom-0 right-0 grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-moss text-sand">
                  <Camera size={15} />
                </span>
              </div>
              <div className="text-xs text-ink/50">
                JPG·PNG · 정사각형 권장 · 최대 5MB
              </div>
            </div>
          </section>

          {/* 기본 정보 */}
          <section className="space-y-4 rounded-2xl bg-white p-6 shadow-card">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label">닉네임</label>
                <input className="input" defaultValue="초록지기" />
              </div>
              <div>
                <label className="label">이름 (비공개)</label>
                <input className="input" defaultValue="김초록" />
              </div>
            </div>
            <div>
              <label className="label">자기소개</label>
              <textarea
                className="input min-h-28"
                defaultValue="데스크 위 작은 숲을 사랑하는 직장인. 주말마다 이끼를 다듬어요."
              />
            </div>
          </section>

          {/* SNS 연동 */}
          <section className="space-y-4 rounded-2xl bg-white p-6 shadow-card">
            <p className="label">SNS 연동</p>
            <div className="relative">
              <Instagram size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" />
              <input className="input pl-11" placeholder="instagram.com/내계정" />
            </div>
            <div className="relative">
              <Youtube size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" />
              <input className="input pl-11" placeholder="youtube.com/@내채널" />
            </div>
          </section>

          {/* 저장 */}
          <div className="flex gap-3">
            <button className="btn-primary flex-1 py-3.5">
              <Save size={16} /> 변경사항 저장
            </button>
            <Link href="/mypage" className="btn-ghost py-3.5">취소</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
