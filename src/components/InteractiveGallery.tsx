"use client";

import { Dialog } from "@base-ui/react/dialog";
import { ArrowLeft, ArrowRight, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const control =
  "inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-primary";

function MediaDialog({
  title,
  children,
  controls,
  onStep,
}: {
  title: string;
  children: ReactNode;
  controls?: ReactNode;
  onStep?: (delta: number) => void;
}) {
  return (
    <Dialog.Portal>
      <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm" />
      <Dialog.Popup
        className="fixed top-1/2 left-1/2 z-50 w-[94vw] max-w-6xl -translate-x-1/2 -translate-y-1/2 outline-none"
        onKeyDown={(event) => {
          if (!onStep) return;
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            onStep(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <div className="mb-3 flex items-center gap-2">
          <Dialog.Title
            className={cn("mr-auto truncate text-sm font-semibold text-white", onStep && "max-sm:sr-only")}
          >
            {title}
          </Dialog.Title>
          {controls}
          <Dialog.Close className={control} aria-label="Close preview">
            <X size={18} />
          </Dialog.Close>
        </div>
        {children}
      </Dialog.Popup>
    </Dialog.Portal>
  );
}

interface InteractiveGalleryProps {
  images: string[];
  projectTitle: string;
  cover?: boolean;
}

export default function InteractiveGallery({
  images: paths,
  projectTitle,
  cover = false,
}: InteractiveGalleryProps) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  if (!paths.length) return null;

  // Next's image optimizer expects URL paths, including for filenames containing arrows.
  const images = paths.map((path) => encodeURI(path));
  const multiple = images.length > 1;
  const step = (delta: number) => {
    setZoomed(false);
    setIndex((current) => (current + delta + images.length) % images.length);
  };
  const alt = cover ? `${projectTitle} cover` : `${projectTitle} screenshot ${index + 1}`;
  const previous = (
    <button type="button" className={control} onClick={() => step(-1)} aria-label="Previous image">
      <ArrowLeft size={17} />
    </button>
  );
  const next = (
    <button type="button" className={control} onClick={() => step(1)} aria-label="Next image">
      <ArrowRight size={17} />
    </button>
  );

  return (
    <div className="@container min-w-0">
      <Dialog.Root
        onOpenChange={(open) => {
          if (!open) setZoomed(false);
        }}
      >
        <Dialog.Trigger
          aria-label={`Expand ${alt}`}
          className={cn(
            "group relative block w-full cursor-zoom-in overflow-hidden bg-surface-container-lowest ring-1 ring-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
            cover ? "rounded-[20px] shadow-2xl shadow-black/35" : "aspect-[1.95] rounded-xl",
          )}
        >
          <Image
            src={images[index]}
            alt={alt}
            width={1536}
            height={1024}
            priority={cover}
            sizes={cover ? "(max-width: 768px) 100vw, 520px" : "(max-width: 1024px) 100vw, 976px"}
            className={cn("w-full", cover ? "h-auto" : "h-full object-cover object-top")}
          />
          <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-sm transition-transform group-hover:scale-110">
            <Maximize2 size={15} />
          </span>
        </Dialog.Trigger>
        <MediaDialog
          title={projectTitle}
          onStep={multiple ? step : undefined}
          controls={
            <>
              {multiple && (
                <>
                  {previous}
                  <span aria-live="polite" className="shrink-0 text-xs text-white tabular-nums">
                    {index + 1} / {images.length}
                  </span>
                  {next}
                </>
              )}
              <button
                type="button"
                className={cn(control, "max-sm:ml-auto")}
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
                onClick={() => setZoomed(!zoomed)}
              >
                {zoomed ? <ZoomOut size={17} /> : <ZoomIn size={17} />}
              </button>
            </>
          }
        >
          <div key={index} className="flex max-h-[78dvh] overflow-auto rounded-xl bg-black/30">
            <Image
              src={images[index]}
              alt={alt}
              width={1920}
              height={1080}
              unoptimized
              className={cn(
                "mx-auto h-auto self-start",
                zoomed ? "w-auto min-w-full max-w-none shrink-0" : "max-h-[78dvh] w-full object-contain",
              )}
            />
          </div>
        </MediaDialog>
      </Dialog.Root>

      {multiple && (
        <div className="mt-3 flex items-center justify-between gap-3">
          {previous}
          <span aria-live="polite" className="text-xs font-medium text-stone-300 tabular-nums @xl:sr-only">
            Screenshot {index + 1} of {images.length}
          </span>
          <div className="hidden min-w-0 justify-center gap-2 @xl:flex">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Show screenshot ${i + 1}`}
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
                className="relative aspect-video w-16 cursor-pointer overflow-hidden rounded-md opacity-55 ring-primary ring-offset-2 ring-offset-surface transition-opacity hover:opacity-100 aria-pressed:opacity-100 aria-pressed:ring-2"
              >
                <Image src={src} alt="" fill sizes="64px" className="object-cover object-top" />
              </button>
            ))}
          </div>
          {next}
        </div>
      )}
    </div>
  );
}
