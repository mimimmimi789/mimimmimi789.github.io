import Link from "next/link";

export default function NotFound() {
  return (
    <div className="glass mx-auto max-w-md p-10 text-center">
      <p className="text-5xl font-medium text-brand-300">404</p>
      <p className="mt-3 text-slate-600">Page not found. · 페이지를 찾을 수 없습니다.</p>
      <div className="mt-6 flex justify-center gap-4">
        <Link href="/" className="text-brand-600 underline">Home</Link>
        <Link href="/ko/" className="text-brand-600 underline">홈</Link>
      </div>
    </div>
  );
}
