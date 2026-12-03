import type { NextConfig } from "next";

// GitHub Pages(프로젝트 페이지)에 배포할 때는 NEXT_PUBLIC_BASE_PATH=/<repo-name> 으로 빌드합니다.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export", // 정적 HTML을 out/ 에 생성 (서버 불필요)
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
};

export default nextConfig;
