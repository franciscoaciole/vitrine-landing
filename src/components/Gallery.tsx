// src/components/Gallery.tsx
"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useItem, useProductChoice, useSite } from "@/components/ProductContext";
import SectionTitle from "@/components/SectionTitle";
import type { GalleryImage } from "@/config/product";
import { cardPose, fillRing, ringOffset } from "@/lib/galeria";

const STAY = 3400; // milissegundos que cada foto fica na frente
const FIRST_STAY = 1300; // a primeira troca vem logo, para o movimento ser notado
const DRAG_START = 8; // pixels até um toque virar arrasto

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function prefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION).matches;
}

export default function Gallery() {
  const item = useItem();
  const { ui } = useSite();
  const { index } = useProductChoice();

  // Créditos da foto do topo e das fotos da galeria, numa linha só, sem repetir
  const credits = [item.image, ...item.gallery].filter(
    (image, position, list) =>
      image.credit && list.findIndex((other) => other.credit?.href === image.credit?.href) === position,
  );

  return (
    <section id="galeria" className="overflow-x-clip py-16 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionTitle title={ui.gallery.title} accent={ui.gallery.accent} intro={ui.gallery.intro} />
      </div>

      <CoverFlow key={index} photos={item.gallery} />

      {credits.length > 0 && (
        <p className="max-w-6xl mx-auto px-6 md:px-12 mt-8 text-center text-sm text-muted">
          {ui.gallery.creditsPrefix}{" "}
          {credits.map((image, position, list) => (
            <span key={image.src}>
              <a
                href={image.credit!.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1.5 underline decoration-line underline-offset-4 hover:text-foreground"
              >
                {image.credit!.name}
              </a>
              {position < list.length - 1 ? ", " : ` ${ui.gallery.creditsSuffix}`}
            </span>
          ))}
        </p>
      )}
    </section>
  );
}

/**
 * Fotos em leque 3D, no estilo Cover Flow: a da frente fica grande e reta, as
 * vizinhas viram de lado. O leque abre quando a seção aparece e depois troca de
 * foto sozinho. Clicar numa foto do lado, arrastar, usar os botões ou as setas
 * do teclado também troca. Quem pediu menos movimento só vê trocas manuais.
 */
function CoverFlow({ photos }: { photos: GalleryImage[] }) {
  const { ui } = useSite();
  const stageRef = useRef<HTMLDivElement>(null);
  const press = useRef<{ x: number; width: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const [active, setActive] = useState(0);
  const [drag, setDrag] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [opened, setOpened] = useState(false);
  const [paused, setPaused] = useState(false);
  const [touched, setTouched] = useState(false);

  const reduceMotion = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => true);
  const playing = !paused && !reduceMotion && photos.length > 1;
  const running = playing && visible && drag === null;
  const stay = active === 0 && !touched ? FIRST_STAY : STAY;

  const ring = fillRing(photos);
  const current = ((active % photos.length) + photos.length) % photos.length;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setOpened(true);
      },
      { threshold: 0.35 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setActive((value) => value + 1), stay);
    return () => window.clearTimeout(timer);
  }, [running, active, stay]);

  function go(step: number) {
    setTouched(true);
    setActive((value) => value + step);
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    dragged.current = false;
    if (event.button !== 0) return;
    press.current = { x: event.clientX, width: event.currentTarget.clientWidth, moved: false };
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const start = press.current;
    if (!start) return;
    const distance = event.clientX - start.x;
    if (!start.moved) {
      if (Math.abs(distance) < DRAG_START) return;
      start.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    // Arrastar meia largura do palco equivale a uma foto
    setDrag(Math.max(-2, Math.min(2, distance / (start.width / 2))));
  }

  function onPointerEnd() {
    const moved = press.current?.moved;
    press.current = null;
    if (!moved) return;
    dragged.current = true;
    const amount = drag ?? 0;
    setDrag(null);
    if (Math.abs(amount) > 0.15) go(-Math.sign(amount) * Math.max(1, Math.round(Math.abs(amount))));
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    go(event.key === "ArrowRight" ? 1 : -1);
  }

  const control =
    "glass grid size-11 place-items-center rounded-full text-foreground transition-colors hover:border-accent hover:text-accent";

  return (
    <div role="group" aria-roledescription="carousel" aria-label={ui.gallery.stripAria} onKeyDown={onKeyDown}>
      <div
        ref={stageRef}
        className={`cover-stage ${drag !== null ? "is-dragging" : ""}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        {ring.map((image, position) => {
          const offset = ringOffset(position, active, ring.length);
          const pose = cardPose(opened ? offset + (drag ?? 0) : offset * 0.12);
          const front = offset === 0;
          return (
            <figure
              key={position}
              aria-hidden={!front || undefined}
              onClick={() => {
                if (!front && !dragged.current) go(offset);
              }}
              className={`cover-card ${front ? "is-front" : ""}`}
              style={{
                transform: `translate3d(${pose.x}%, 0, ${pose.z}px) rotateY(${pose.rotate}deg)`,
                opacity: pose.opacity,
                zIndex: pose.layer,
                pointerEvents: pose.opacity === 0 ? "none" : undefined,
              }}
            >
              <Image
                src={image.src}
                alt={front ? image.alt : ""}
                fill
                draggable={false}
                // No celular o cartão é em pé e corta a foto deitada, que fica com até 150vw de largura
                sizes="(min-width: 768px) 1200px, 150vw"
                quality={100}
                className="cover-photo object-cover"
              />
              <span aria-hidden="true" className="cover-shade" style={{ opacity: pose.shade }} />
              <figcaption className="cover-caption absolute left-3 bottom-3 max-w-[calc(100%-1.5rem)] rounded-xl border border-line bg-background/85 px-3 py-1.5 text-foreground t-label leading-snug">
                {image.alt}
              </figcaption>
            </figure>
          );
        })}
      </div>

      {photos.length > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button type="button" className={control} aria-label={ui.gallery.prev} onClick={() => go(-1)}>
            <Icon d="M15 5l-7 7 7 7" />
          </button>
          <div aria-hidden="true" className="flex items-center gap-2 px-2">
            {photos.map((photo, position) => (
              <span
                key={photo.src}
                className={`relative h-1 overflow-hidden rounded-full bg-foreground/20 transition-[width] duration-500 ${
                  position === current ? "w-10" : "w-3"
                }`}
              >
                {position === current && (
                  <span
                    key={`${active}-${running}`}
                    className={`absolute inset-0 origin-left rounded-full bg-accent ${running ? "cover-progress" : ""}`}
                    style={{ animationDuration: `${stay}ms` }}
                  />
                )}
              </span>
            ))}
          </div>
          <button type="button" className={control} aria-label={ui.gallery.next} onClick={() => go(1)}>
            <Icon d="M9 5l7 7-7 7" />
          </button>
          {!reduceMotion && (
            <button
              type="button"
              className={control}
              aria-label={paused ? ui.gallery.play : ui.gallery.pause}
              onClick={() => setPaused((value) => !value)}
            >
              <Icon d={paused ? "M8 5l11 7-11 7z" : "M9 5v14M15 5v14"} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
