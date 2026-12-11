import { LAYERS, SIDES } from '@/app/api/elementApi';
import Image from 'next/image';
import React from 'react';

interface IngredientProps {
  crowned: boolean;
  full: boolean;
  add: (id: string | number) => void;
  money: (price: number) => string;
  counts: Record<string, number>;
  sides: Record<string, boolean>;
  setSides: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
}

const Ingredient = ({crowned,full,add,money,counts,sides,setSides}: IngredientProps) => {
    return (
         <div
        className="to-tray"
        role="group"
        aria-label="Layers and sides"
      >
        <div className="to-tray-in">
          {/* INGREDIENTS */}

          {LAYERS.map((l) => (
            <button
              key={l.id}
              type="button"
              className="to-tile"
              onClick={() => add(l.id)}
              disabled={crowned || full}
            >
              <span className="to-thumb">
                <Image
                  src={l.img}
                  alt=""
                  width={500}
                  height={500}
                />
              </span>

              <span className="to-name">
                {l.name}
              </span>

              <span className="to-price">
                {money(l.price)}
              </span>

              {counts[l.id] ? (
                <span className="to-count">
                  {counts[l.id]}
                </span>
              ) : null}
            </button>
          ))}

          <span
            className="to-split"
            aria-hidden="true"
          />

          {/* SIDES */}

          {SIDES.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`to-tile to-tile-side${
                sides[s.id] ? " is-on" : ""
              }`}
              onClick={() =>
                setSides((v) => ({
                  ...v,
                  [s.id]: !v[s.id],
                }))
              }
              disabled={crowned}
              aria-pressed={!!sides[s.id]}
            >
              <span className="to-thumb">
                <Image
                  width={500}
                  height={500}
                  src={s.img}
                  alt=""
                  draggable={false}
                />
              </span>

              <span className="to-name">
                {s.name}
              </span>

              <span className="to-price">
                {money(s.price)}
              </span>

              {sides[s.id] ? (
                <span className="to-count">
                  ✓
                </span>
              ) : null}
            </button>
          ))}
        </div>

        <p className="to-note">
          {full
            ? "That is as tall as we go."
            : "Tap to add · tap the stack to remove"}
        </p>
      </div>
    );
};

export default Ingredient;