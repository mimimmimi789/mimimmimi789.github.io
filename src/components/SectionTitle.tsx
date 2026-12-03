/** 섹션 제목: 얇은 큰 제목 + (선택) 오른쪽 설명 또는 가운데 정렬 */
export default function SectionTitle({
  children,
  as: Tag = "h2",
  id,
  description,
  align = "left",
}: {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  id?: string;
  description?: React.ReactNode;
  align?: "left" | "center";
}) {
  if (align === "center") {
    return (
      <div className="mx-auto max-w-2xl text-center">
        <Tag id={id} className="scroll-mt-24 text-3xl font-medium tracking-tight text-ink sm:text-4xl">{children}</Tag>
        {description && <p className="mt-3 text-sm leading-6 text-slate-500">{description}</p>}
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
      <Tag id={id} className="scroll-mt-24 text-3xl font-medium tracking-tight text-ink sm:text-4xl">{children}</Tag>
      {description && <p className="max-w-sm text-sm leading-6 text-slate-500 md:text-right">{description}</p>}
    </div>
  );
}
