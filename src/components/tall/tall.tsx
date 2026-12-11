/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";

import {
  BRAND,
  BUN,
  BUN_CM,
  Layer,
  LAYERS,
  LID_GAP,
  MAX_LAYERS,
  SIDES,
  START,
} from "@/app/api/elementApi";
import Image from "next/image";
import Ingredient from "./Ingredient";
import Navbar from "../header/Navbar";
import OrderReceipt from "./OrderReceipt";
import OrderConfirmaition from "./OrderConfirmaition";


const TOP_H = BUN.top.w * BUN.top.ratio;

const money = (n: number) => `${BRAND.currency}${n.toFixed(2)}`;

const BY_ID: Record<string, Layer> = Object.fromEntries(
  LAYERS.map((layer) => [layer.id, layer]),
);

// ==========================================
// TYPES
// ==========================================

type Piece = {
  key: number;
  id: string;
  delay: number;
  leaving?: boolean;
};

// ==========================================
// BURGER STACK POSITION
// ==========================================

function arrange(pieces: Piece[]) {
  let top = BUN.bottom.ratio * BUN.bottom.rise;

  const at = pieces.map((p) => {
    const d = BY_ID[p.id];

    const h = d.w * d.ratio;

    const bottom = top - d.sink * h;

    if (!p.leaving) {
      top += d.rise * h;
    }

    return bottom;
  });

  return { at, top };
}

// ==========================================
// ANIMATED NUMBER
// ==========================================

function useCount(target: number) {
  const [shown, setShown] = useState(target);

  const from = useRef(target);

  useEffect(() => {
    const start = from.current;

    if (start === target) return;

    const t0 = performance.now();

    let raf = 0;

    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / 420);

      const v = start + (target - start) * (1 - Math.pow(1 - k, 3));

      from.current = v;

      setShown(v);

      if (k < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [target]);

  return shown;
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export function Tall() {
  const nextKey = useRef(START.length + 1);

  const [pieces, setPieces] = useState<Piece[]>(() =>
    START.map((id, i) => ({
      key: i + 1,
      id,
      delay: 250 + i * 170,
    })),
  );

  const [sides, setSides] = useState<Record<string, boolean>>({});

  const [crowned, setCrowned] = useState(false);

  const [card, setCard] = useState(false);

  const [orderNo, setOrderNo] = useState(42);

  const [last, setLast] = useState<string | null>(null);

  const stackRef = useRef<HTMLDivElement>(null);

  const timers = useRef<number[]>([]);

  // ========================================
  // DELAY HELPER
  // ========================================

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  useEffect(() => {
    return () => {
      timers.current.forEach(clearTimeout);
    };
  }, []);

  // ========================================
  // LIVE PIECES
  // ========================================

  const live = useMemo(() => pieces.filter((p) => !p.leaving), [pieces]);

  const { at, top } = useMemo(() => arrange(pieces), [pieces]);

  const full = live.length >= MAX_LAYERS;

  // ========================================
  // STACK IMPACT ANIMATION
  // ========================================

  const thud = useCallback((strength = 1) => {
    stackRef.current?.animate(
      [
        {
          transform: "scale(1, 1)",
        },
        {
          transform: `scale(
            ${1 + 0.025 * strength},
            ${1 - 0.05 * strength}
          )`,
          offset: 0.35,
        },
        {
          transform: `scale(
            ${1 - 0.008 * strength},
            ${1 + 0.015 * strength}
          )`,
          offset: 0.7,
        },
        {
          transform: "scale(1, 1)",
        },
      ],
      {
        duration: 360,
        easing: "ease-out",
      },
    );
  }, []);

  // ========================================
  // ADD LAYER
  // ========================================

  const add = useCallback(
    (value: string | number) => {
      if (crowned || full) return;

      const id = String(value);

      setPieces((list) => [
        ...list,
        {
          key: nextKey.current++,
          id,
          delay: 0,
        },
      ]);

      setLast(id);

      later(() => thud(), 330);
    },
    [crowned, full, later, thud],
  );

  // ========================================
  // REMOVE LAYER
  // ========================================

  const remove = useCallback(
    (key: number) => {
      if (crowned) return;

      setPieces((list) =>
        list.map((p) => (p.key === key ? { ...p, leaving: true } : p)),
      );

      later(() => {
        setPieces((list) => list.filter((p) => p.key !== key));
      }, 340);
    },
    [crowned, later],
  );

  // ========================================
  // REMOVE ONE LAYER BY ID
  // ========================================

  const removeOne = useCallback(
    (id: string | number) => {
      const hit = [...live].reverse().find((p) => p.id === String(id));

      if (hit) {
        remove(hit.key);
      }
    },
    [live, remove],
  );

  // ========================================
  // CROWN BURGER
  // ========================================

  const crown = useCallback(() => {
    if (crowned || live.length === 0) return;

    setCrowned(true);

    if (window.scrollY > 0) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }

    later(() => thud(1.6), 300);

    later(() => thud(0.7), 760);

    later(() => setCard(true), 1500);
  }, [crowned, live.length, later, thud]);

  // ========================================
  // RESET BURGER
  // ========================================

  const reset = useCallback(() => {
    setCard(false);

    setCrowned(false);

    setLast(null);

    setSides({});

    setPieces((list) =>
      list.map((p) => ({
        ...p,
        leaving: true,
      })),
    );

    later(() => {
      setPieces([]);
    }, 340);
  }, [later]);

  // ========================================
  // BUILD ANOTHER
  // ========================================

  const again = useCallback(() => {
    reset();

    setOrderNo((n) => n + 1);
  }, [reset]);

  // ========================================
  // ESCAPE KEY
  // ========================================

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCard(false);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // ========================================
  // RECEIPT LINES
  // ========================================

  const lines = useMemo(() => {
    const out: {
      id: string;
      name: string;
      qty: number;
      price: number;
    }[] = [];

    for (const p of live) {
      const d = BY_ID[p.id];

      const line = out.find((l) => l.id === p.id);

      if (line) {
        line.qty += 1;
      } else {
        out.push({
          id: d.id,
          name: d.name,
          qty: 1,
          price: d.price,
        });
      }
    }

    return out;
  }, [live]);

  // ========================================
  // SELECTED SIDES
  // ========================================

  const picked = SIDES.filter((s) => sides[s.id]);

  // ========================================
  // TOTAL PRICE
  // ========================================

  const total =
    BUN.price +
    lines.reduce((sum, l) => sum + l.qty * l.price, 0) +
    picked.reduce((sum, s) => sum + s.price, 0);

  const shownTotal = useCount(total);

  // ========================================
  // BURGER DIMENSIONS
  // ========================================

  const lidAt = crowned ? top - BUN.top.sink * TOP_H : top + LID_GAP;

  const height = top + TOP_H * 0.93;

  const shownCm = useCount(height * BUN_CM);

  // ========================================
  // LAYER COUNTS
  // ========================================

  const counts = useMemo(() => {
    const c: Record<string, number> = {};

    for (const p of live) {
      c[p.id] = (c[p.id] || 0) + 1;
    }

    return c;
  }, [live]);

  const lastLayer = last ? BY_ID[last] : null;

  // ========================================
  // STAGE CSS VARIABLES
  // ========================================

  const stageVars = {
    "--H": (top + LID_GAP + TOP_H + 0.34).toFixed(3),

    "--top": height.toFixed(3),
  } as CSSProperties;



  return (
    <section
      className={`tall${
        crowned ? " is-crowned" : ""
      }${card ? " has-card" : ""}`}
    >
      <div className="to-grain" aria-hidden="true" />

      {/* HEADER */}
      <Navbar />

      {/* INTRODUCTION */}

      <div className="to-copy">
        <p className="to-eyebrow">
          <span />
          Burger bar · open 11 to 11
        </p>

        <h1 className="to-title">
          Stack it <em>your</em> way.
        </h1>

        <p className="to-sub">
          Pick your layers from the tray. We grill it, stack it and have it
          ready in {BRAND.ready}.
        </p>

        <div className="to-last" aria-live="polite">
          {lastLayer ? (
            <p key={pieces.length + lastLayer.id}>
              <b>Just added · {lastLayer.name}</b>

              {lastLayer.note}
            </p>
          ) : (
            <p>
              <b>How it works</b>
              Tap a layer below to drop it on. Tap anything in the stack to take
              it off.
            </p>
          )}
        </div>
      </div>

      {/* BURGER STAGE */}

      <div className="to-stage" style={stageVars}>
        <div className="to-disc" aria-hidden="true" />

        <div className="to-floor" aria-hidden="true" />

        <div className="to-ruler" aria-hidden="true">
          <span>{shownCm.toFixed(1)} cm</span>
        </div>

        {/* SIDES ON STAGE */}

        {SIDES.map((s) => (
          <Image
            key={s.id}
            className={`to-side to-side-${s.id}${sides[s.id] ? " is-on" : ""}`}
            src={s.img}
            alt=""
            width={s.id === "fries" ? 0.5 : 0.4}
            height={s.id === "fries" ? 0.5 : 0.4}
            draggable={false}
          />
        ))}

        {/* BURGER STACK */}

        <div className="to-stack" ref={stackRef}>
          {/* BOTTOM BUN */}

          <div
            className="to-piece to-bun"
            style={
              {
                "--w": BUN.bottom.w,
                "--b": 0,
                "--z": 0,
              } as CSSProperties
            }
          >
            <Image
              src={BUN.bottom.img}
              alt=""
              width={500}
              height={500}
              draggable={false}
            />
          </div>

          {/* INGREDIENT LAYERS */}

          {pieces.map((p, i) => {
            const d = BY_ID[p.id];

            const vars = {
              "--w": d.w,
              "--b": at[i].toFixed(4),
              "--z": i + 1,

              "--tilt": `${((p.key * 37) % 9) - 4}deg`,

              "--x": ((((p.key * 53) % 5) - 2) * 0.008).toFixed(3),

              "--d": `${p.delay}ms`,
            } as CSSProperties;

            return (
              <button
                key={p.key}
                type="button"
                className={`to-piece${p.leaving ? " is-leaving" : ""}`}
                style={vars}
                onClick={() => remove(p.key)}
                disabled={crowned || p.leaving}
                aria-label={`Take off ${d.name}`}
              >
                <Image
                  src={d.img}
                  alt=""
                  width={500}
                  height={500}
                  draggable={false}
                />
              </button>
            );
          })}

          {/* TOP BUN */}

          <div
            className="to-piece to-lid"
            style={
              {
                "--w": BUN.top.w,
                "--b": lidAt.toFixed(4),
                "--z": 60,
              } as CSSProperties
            }
          >
            <Image
              src={BUN.top.img}
              alt=""
              width={500}
              height={500}
              draggable={false}
            />

            <span className="to-pick" aria-hidden="true">
              <i />
            </span>
          </div>
        </div>
      </div>

      {/* ORDER RECEIPT */}
      <OrderReceipt
        orderNo={orderNo}
        money={money}
        lines={lines}
        removeOne={removeOne}
        setSides={setSides}
        picked={picked}
        shownCm={shownCm}
        shownTotal={shownTotal}
        crowned={crowned}
        again={again}
        crown={crown}
        reset={reset}
        live={live}
      />

      {/* INGREDIENT TRAY */}

      <Ingredient
        crowned={crowned}
        full={full}
        add={add}
        money={money}
        counts={counts}
        sides={sides}
        setSides={setSides}
      />

      {/* ORDER CONFIRMATION */}

      <OrderConfirmaition
        card={card}
        setCard={setCard}
        orderNo={orderNo}
        lines={lines}
        height={height}
        BUN_CM={BUN_CM}
        total={total}
        money={money}
        again={again}
        BRAND={BRAND}
      />
    </section>
  );
}
