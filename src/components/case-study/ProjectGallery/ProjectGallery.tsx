
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface GalleryImage {
  src: string;
  alt: string;
  title: string;
  description?: string;
}

interface ProjectGalleryProps {
  images: GalleryImage[];
}

export function ProjectGallery({ images }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null;
  const activeImage = activeIndex !== null ? images[activeIndex] : undefined;

  function openLightbox(index: number) {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    setActiveIndex(index);
  }

  function closeLightbox() {
    setActiveIndex(null);
  }

  function showPrevious() {
    setActiveIndex((current) => {
      if (current === null || images.length === 0) return current;
      return (current - 1 + images.length) % images.length;
    });
  }

  function showNext() {
    setActiveIndex((current) => {
      if (current === null || images.length === 0) return current;
      return (current + 1) % images.length;
    });
  }

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex((current) => {
          if (current === null || images.length === 0) return current;
          return (current - 1 + images.length) % images.length;
        });
      }

      if (event.key === "ArrowRight") {
        setActiveIndex((current) => {
          if (current === null || images.length === 0) return current;
          return (current + 1) % images.length;
        });
      }

      if (event.key === "Tab") {
        const modal = closeButtonRef.current?.closest('[role="dialog"]');

        if (!(modal instanceof HTMLElement)) return;

        const focusable = Array.from(
          modal.querySelectorAll<HTMLButtonElement>(
            'button:not([disabled])'
          )
        );

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, images.length]);

  return (
    <>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {images.map((image, index) => (
          <article key={image.src} className="group">
            <button
              type="button"
              onClick={() => openLightbox(index)}
              aria-label={`Ampliar imagen: ${image.title}`}
              className="
                block w-full cursor-zoom-in overflow-hidden
                rounded-[2rem] border border-border bg-card p-2
                text-left shadow-lg transition-all duration-300
                hover:-translate-y-1 hover:border-blue-500/40
                focus-visible:outline-2 focus-visible:outline-offset-4
                focus-visible:outline-blue-500
              "
            >
              <div className="overflow-hidden rounded-[1.6rem] bg-zinc-950">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="
                    aspect-[9/19] w-full object-contain
                    transition-transform duration-500
                    group-hover:scale-[1.02]
                  "
                />
              </div>
            </button>

            <div className="mt-4">
              <h3 className="font-semibold text-foreground">
                {image.title}
              </h3>

              {image.description && (
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {image.description}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>

      {isOpen && activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Galería de imágenes: ${activeImage.title}`}
          className="
            fixed inset-0 z-[100] flex items-center justify-center
            bg-black/90 p-4 sm:p-8
          "
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeLightbox}
            aria-label="Cerrar galería"
            className="
              absolute right-4 top-4 z-10 flex h-11 w-11
              items-center justify-center rounded-full bg-white/10
              text-white transition-colors hover:bg-white/20
              focus-visible:outline-2 focus-visible:outline-white
            "
          >
            <X size={22} />
          </button>

          {images.length > 1 && (
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Imagen anterior"
              className="
                absolute left-2 top-1/2 z-10 flex h-11 w-11
                -translate-y-1/2 items-center justify-center
                rounded-full bg-white/10 text-white
                transition-colors hover:bg-white/20
                sm:left-6
              "
            >
              <ChevronLeft size={26} />
            </button>
          )}

          <div className="flex max-h-full max-w-5xl flex-col items-center gap-4 px-10 sm:px-16">
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-h-[75dvh] max-w-full rounded-xl object-contain"
            />

            <div className="text-center text-white">
              <h3 className="font-semibold">{activeImage.title}</h3>

              {activeImage.description && (
                <p className="mt-1 text-sm text-zinc-300">
                  {activeImage.description}
                </p>
              )}

              <p className="mt-2 text-xs text-zinc-400">
                {activeIndex! + 1} de {images.length}
              </p>
            </div>
          </div>

          {images.length > 1 && (
            <button
              type="button"
              onClick={showNext}
              aria-label="Imagen siguiente"
              className="
                absolute right-2 top-1/2 z-10 flex h-11 w-11
                -translate-y-1/2 items-center justify-center
                rounded-full bg-white/10 text-white
                transition-colors hover:bg-white/20
                sm:right-6
              "
            >
              <ChevronRight size={26} />
            </button>
          )}
        </div>
      )}
    </>
  );
}
