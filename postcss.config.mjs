import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const config = {
  plugins: {
    "@tailwindcss/postcss": {
      // Evita o plugin usar a home (/Users/rafael) como base por causa do
      // package.json pai — isso varre todos os projetos e estoura a RAM.
      base: projectRoot,
    },
  },
};

export default config;
