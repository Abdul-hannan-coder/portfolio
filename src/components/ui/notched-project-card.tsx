"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * NotchedProjectCard, ported from the amna-portfolio.
 *
 * A project card whose cover has a rounded notch bitten out of its bottom-right
 * corner, with the "open" arrow nested inside it. The notch is painted in the
 * colour of the surface BEHIND the card (`surface`), so pass the background the
 * card sits on (the homepage section uses surface-container-low).
 */

export interface NotchedProjectCardProps {
  href: string;
  title: string;
  description?: string;
  image: string;
  /** shown if `image` fails to load */
  fallbackImage?: string;
  imageAlt?: string;
  /** a pill at the top of the cover, e.g. the date */
  badge?: string;
  tags?: string[];
  /** the colour behind the card; the notch is painted in it */
  surface?: string;
  /** Tailwind aspect-ratio class for the cover */
  aspect?: string;
  priority?: boolean;
  className?: string;
}

const DISC = 64; // the arrow disc, px
const BLOCK = 80; // the notch block, px (radius = BLOCK - DISC / 2)
const FILLET = 28; // the curve where the cut meets the cover's edges, px

export function NotchedProjectCard({
  href,
  title,
  description,
  image,
  fallbackImage = "/abdul-hannan-portrait.png",
  imageAlt = "",
  badge,
  tags = [],
  surface = "var(--color-surface-container-low)",
  aspect = "aspect-[3/2]",
  priority = false,
  className,
}: NotchedProjectCardProps) {
  const [failed, setFailed] = React.useState(false);

  return (
    <Link
      href={href}
      className={cn(
        "group flex flex-col rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-surface-container-low",
        className,
      )}
    >
      <div className="relative">
        {/* the cover */}
        <div className={cn("@container relative overflow-hidden rounded-[28px] bg-surface-container", aspect)}>
          <Image
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 50vw"
            src={failed ? fallbackImage : image}
            alt={imageAlt}
            onError={() => setFailed(true)}
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          />
          {badge && (
            <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center pt-4 @max-sm:pt-1">
              <span className="rounded-full border border-white/40 bg-black/30 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md @max-sm:px-2 @max-sm:py-0.5 @max-sm:text-[10px]/3">
                {badge}
              </span>
            </div>
          )}
        </div>

        {/* the notch: a block with a concave corner, and a fillet at each end
            where the cut meets the cover's right and bottom edges */}
        <div
          aria-hidden
          className="absolute bottom-0 right-0"
          style={{ width: BLOCK, height: BLOCK, borderTopLeftRadius: BLOCK - DISC / 2, background: surface }}
        />
        {[
          { bottom: BLOCK, right: 0 },
          { bottom: 0, right: BLOCK },
        ].map((pos, i) => (
          <div
            key={i}
            aria-hidden
            className="absolute"
            style={{
              ...pos,
              width: FILLET,
              height: FILLET,
              background: `radial-gradient(circle at top left, transparent ${FILLET - 0.5}px, ${surface} ${FILLET}px)`,
            }}
          />
        ))}

        {/* the arrow, nested in the notch */}
        <span
          aria-hidden
          className="absolute bottom-0 right-0 flex items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant transition-[background-color,color,scale] duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-on-primary"
          style={{ width: DISC, height: DISC }}
        >
          <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>

      <h3 className="mt-5 font-headline text-xl font-bold tracking-tight text-on-surface line-clamp-2">{title}</h3>
      {description && (
        <p className="mt-2 text-sm leading-relaxed text-on-surface-variant line-clamp-3">{description}</p>
      )}
      {tags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((t, i) => (
            <li
              key={`${t}-${i}`}
              className="rounded-md bg-surface-container-high px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant"
            >
              {t}
            </li>
          ))}
        </ul>
      )}
    </Link>
  );
}

export default NotchedProjectCard;
