"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import styles from "./ProjectDemo.module.css";

function subscribeToMotion(change: () => void) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  motion.addEventListener("change", change);
  return () => motion.removeEventListener("change", change);
}

function autoplayAllowed() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !connection?.saveData && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function playerLinks(src: string, autoplay: boolean) {
  const url = new URL(src);
  const params = url.searchParams;
  if (url.hostname === "www.tella.tv") {
    params.set("b", "0");
    params.set("title", "0");
    params.set("a", "0");
    params.set("muted", autoplay ? "1" : "0");
    if (autoplay) params.set("autoPlay", "true");
    return { name: "Tella", embed: url.href, watch: url.origin + url.pathname.replace(/\/embed$/, "/view") };
  }
  if (url.hostname === "www.loom.com") {
    params.set("hide_owner", "true");
    params.set("hide_title", "true");
    if (autoplay) {
      params.set("autoplay", "1");
      params.set("muted", "1");
    }
    return { name: "Loom", embed: url.href, watch: url.origin + url.pathname.replace("/embed/", "/share/") };
  }
  if (url.hostname === "www.youtube.com") {
    params.set("playsinline", "1");
    params.set("rel", "0");
    if (autoplay) {
      params.set("autoplay", "1");
      params.set("mute", "1");
    }
    return {
      name: "YouTube",
      embed: url.href,
      watch: "https://www.youtube.com/watch?v=" + url.pathname.split("/").pop(),
    };
  }
  return { name: url.hostname, embed: src, watch: src };
}

export default function ProjectDemo({
  src,
  title,
  poster,
  children,
}: {
  src: string;
  title: string;
  poster: string;
  children: ReactNode;
}) {
  // Wait for browser preferences before requesting the player, so it only loads once.
  const autoplay = useSyncExternalStore(subscribeToMotion, autoplayAllowed, () => null);
  const { embed, watch, name } = playerLinks(src, !!autoplay);
  const player = useRef<HTMLIFrameElement>(null);
  const [frameLoaded, setFrameLoaded] = useState("");
  const [loomReady, setLoomReady] = useState("");
  const ready = name === "Loom" ? loomReady === embed : frameLoaded === embed;

  useEffect(() => {
    const frame = player.current;
    if (!frame || name !== "Loom" || ready) return;

    // Loom's iframe loads before its player paints a usable preview.
    function onMessage(event: MessageEvent) {
      if (event.origin !== "https://www.loom.com" || event.source !== frame?.contentWindow) return;
      let message = event.data;
      if (typeof message === "string") {
        try {
          message = JSON.parse(message);
        } catch {
          return;
        }
      }
      if (message?.context === "player.js" && message.event === "ready") setLoomReady(embed);
    }

    window.addEventListener("message", onMessage);
    // Still reveal the player if Loom doesn't send its ready event.
    const fallback = frameLoaded === embed ? window.setTimeout(() => setLoomReady(embed), 1800) : undefined;
    return () => {
      window.removeEventListener("message", onMessage);
      window.clearTimeout(fallback);
    };
  }, [autoplay, embed, frameLoaded, name, ready]);

  return (
    <figure id="demo-video" className="scroll-mt-20 lg:scroll-mt-6">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-black shadow-xl ring-1 ring-white/10 @xl:rounded-[20px]">
        <div className={styles.preview} data-ready={ready} aria-hidden={ready} role="status">
          <Image
            src={poster}
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 976px"
            className={styles.artwork}
          />
          <div className={styles.wave} aria-hidden="true">
            {Array.from({ length: 9 }, (_, index) => (
              <span
                key={index}
                style={{ height: `${100 - index * 11}%`, animationDelay: `${index * 65}ms` }}
              />
            ))}
          </div>
          <div className={styles.timeline}>
            Loading demo
            <div className={styles.track} aria-hidden="true" />
          </div>
        </div>
        {autoplay !== null && (
          <iframe
            key={embed}
            ref={player}
            title={`${title} demo`}
            src={embed}
            onLoad={() => setFrameLoaded(embed)}
            className="absolute inset-0 size-full border-0 opacity-0 motion-safe:transition-opacity motion-safe:duration-300 data-[ready=false]:pointer-events-none data-[ready=true]:opacity-100"
            data-ready={ready}
            tabIndex={ready ? 0 : -1}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          />
        )}
      </div>
      <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-x-3 text-sm text-stone-400">
        {children}
        <a
          href={watch}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto inline-flex min-h-10 items-center gap-1 text-xs hover:text-primary @xl:text-sm"
        >
          Watch on {name} <ArrowUpRight size={14} />
        </a>
      </figcaption>
    </figure>
  );
}
