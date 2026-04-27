import esbuild from "esbuild";

const watch = process.argv.includes("--watch");

const ctx = await esbuild.context({
  entryPoints: ["src/index.ts"],
  bundle: true,
  format: "iife",
  target: ["es2020"],
  outfile: "dist/lingvo.js",
  minify: true,
  sourcemap: true,
  define: {
    "process.env.NODE_ENV": '"production"',
  },
});

if (watch) {
  await ctx.watch();
  console.log("watching...");
} else {
  await ctx.rebuild();
  await ctx.dispose();
  console.log("built dist/lingvo.js");
}
