import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

// Há um package.json / package-lock.json em /Users/rafael (home). Sem isso,
// o Next.js assume a home como workspace root, o watcher varre o disco
// inteiro (estoura a RAM) e o webpack resolve módulos a partir de
// /Users/rafael/programming/front em vez de node_modules deste projeto.
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
  },
  webpack: (config) => {
    const projectModules = path.join(projectRoot, "node_modules");
    const existingModules = config.resolve?.modules ?? ["node_modules"];
    config.context = projectRoot;
    config.resolve = {
      ...config.resolve,
      modules: [
        projectModules,
        ...existingModules.filter((dir) => dir !== projectModules),
      ],
    };
    return config;
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
  },
};

export default nextConfig;
