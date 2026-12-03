export default function SectionTitle({
  children,
  as: Tag = "h2",
  id,
}: {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  id?: string;
}) {
  return (
    <Tag id={id} className="flex scroll-mt-24 items-center gap-3 text-xl font-bold tracking-tight text-ink sm:text-2xl">
      <span aria-hidden className="pill-marker" />
      <span>{children}</span>
    </Tag>
  );
}
