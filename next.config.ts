import type { NextConfig } from "next";

const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1] || "ShubhAarambh";
const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isGitHubPages ? `/${repoName}` : "",
  env: { NEXT_PUBLIC_BASE_PATH: isGitHubPages ? `/${repoName}` : "" },
};

export default nextConfig;
