'use client';

import dynamic from "next/dynamic";

// The 3D experience (three.js/@react-three/fiber/@react-three/drei/gsap + all models) is
// code-split into its own chunk, separate from this page's core JS, so it doesn't have to
// be parsed before the rest of the app becomes interactive. ssr:false is safe here since
// Scene is a WebGL canvas - it has never rendered meaningful server-side markup anyway.
const Scene = dynamic(() => import("./components/Scene"), { ssr: false });

const Home = () => {
  return (
    <>
      {/* Preload the 3D canvas's custom fonts only on this route - /about and /work
          use standard system fonts & standard layout to stay SEO-friendly.
          Note: only the CSS-consumed MinecraftRegular file could be converted to WOFF2 -
          troika-three-text (the 3D <Text> mesh renderer) only supports WOFF1/OTF/TTF, so
          soria-font and Vercetti-Regular stay in their original formats. */}
      {/* Preload fonts and critical canvas textures so they download immediately in parallel */}
      <link rel="preload" href="/fonts/MinecraftRegular-Bmg3.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/soria-font.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
      <link rel="preload" href="/Vercetti-Regular.woff" as="font" type="font/woff" crossOrigin="anonymous" />
      <link rel="preload" href="/painting.webp" as="image" type="image/webp" />
      <link rel="preload" href="/painting_m.webp" as="image" type="image/webp" />
      <link rel="preload" href="/Enchanted_Book.webp" as="image" type="image/webp" />
      <link rel="preload" href="/Stone_Pickaxe.png" as="image" type="image/png" />
      <nav
        aria-label="Engineering Blog and Tools"
        className="fixed top-2 right-11 sm:top-6 sm:right-16 h-6 z-40 flex items-center translate-y-[2px] gap-2.5 sm:gap-4 text-[10px] sm:text-xs leading-none tracking-wider uppercase font-minecraft-regular text-white/60"
        style={{ textShadow: '1px 1px 0px #000000' }}
      >
        <a
          href="https://blog.deeptanil.in"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#ffff55] transition-colors"
        >
          Engineering Blog
        </a>
        <span className="text-white/25 select-none" aria-hidden="true">/</span>
        <a
          href="https://blog.deeptanil.in/tools"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#ffff55] transition-colors"
        >
          Tools
        </a>
        <span className="hidden sm:inline text-white/25 select-none" aria-hidden="true">/</span>
        <a
          href="https://blog.deeptanil.in/compare"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline hover:text-[#ffff55] transition-colors"
        >
          Compare
        </a>
        <span className="hidden sm:inline text-white/25 select-none" aria-hidden="true">/</span>
        <a
          href="https://blog.deeptanil.in/errors"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline hover:text-[#ffff55] transition-colors"
        >
          Errors
        </a>
      </nav>
      <main suppressHydrationWarning className="w-full h-full">
        <Scene />
      </main>
    </>
  );
};

export default Home;
