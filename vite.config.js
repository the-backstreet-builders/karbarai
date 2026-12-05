import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" keeps the build deployable on Vercel, Netlify or GitHub Pages sub-paths.
export default defineConfig({ base: "./", plugins: [react()] });
