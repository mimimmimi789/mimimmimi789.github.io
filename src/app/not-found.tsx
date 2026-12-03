import Link from "next/link";

export default function NotFound() {
  return (
    <div className="glass mx-auto max-w-md p-10 text-center">
      <p className="text-5xl font-medium text-brand-300">404</p>
      <p className="mt-3 text-slate-600">페이지를 찾을 수 없습니다.</p>
      <Link href="/" className="mt-6 inline-block text-brand-600 underline">Home</Link>
    </div>
  );
}
