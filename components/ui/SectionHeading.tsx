// 섹션 공통 헤딩 (eyebrow 라벨 + 제목 + 설명)
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-wider text-moss-500">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-ink/60">{description}</p>
      )}
    </div>
  );
}
