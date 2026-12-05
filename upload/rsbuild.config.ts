import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";

const backend = process.env.BACKEND ?? "http://127.0.0.1:8000";

export default defineConfig({
    plugins: [
        pluginReact({
            reactCompiler: {
                // fail the build if a component can't be compiled, rather than
                // silently shipping it un-optimised
                panicThreshold: "all_errors",
            },
        }),
    ],
    source: {
        entry: { index: "./frontend/index.tsx" },
    },
    html: {
        title: "KaraKara Uploader",
        favicon: "frontend/static/favicon.svg",
    },
    server: {
        proxy: {
            "/api/upload": { target: backend },
        },
    },
});
