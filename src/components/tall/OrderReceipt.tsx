import { BUN } from '@/app/api/elementApi';
import React from 'react';

type OrderLine = {
  id: string | number;
  name: string;
  qty: number;
  price: number;
};

type OrderReceiptProps = {
  orderNo: number;
  money: (value: number) => string;
  lines: OrderLine[];
  removeOne: (id: string | number) => void;
  setSides: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  picked: Array<{ id: string; name: string; price: number }>;
  shownCm: number;
  shownTotal: number;
  crowned: boolean;
  again: () => void;
  crown: () => void;
  reset: () => void;
  live: unknown[];
};

const OrderReceipt = ({orderNo,money,lines,removeOne,setSides,picked,shownCm,shownTotal,crowned,again,crown,reset,live}: OrderReceiptProps) => {
    return (
        <div>
            <aside className="to-bill" aria-label="Your order">
                    <div className="to-bill-in">
                      <p className="to-bill-brand">
                        Tall <i>Order</i>
                      </p>
            
                      <p className="to-bill-meta">
                        Order n° {String(orderNo).padStart(3, "0")} · pick-up
                      </p>
            
                      <ul className="to-lines">
                        {/* BUN PRICE */}
            
                        <li>
                          <span>{BUN.name}</span>
            
                          <b>{money(BUN.price)}</b>
                        </li>
            
                        {/* LAYER PRICES */}
            
                        {lines.map((l) => (
                          <li key={l.id}>
                            <span>
                              {l.name}
            
                              {l.qty > 1 ? <em> ×{l.qty}</em> : null}
                            </span>
            
                            <button
                              type="button"
                              onClick={() => removeOne(l.id)}
                              disabled={crowned}
                              aria-label={`Take off one ${l.name}`}
                            >
                              −
                            </button>
            
                            <b>{money(l.qty * l.price)}</b>
                          </li>
                        ))}
            
                        {/* SELECTED SIDES */}
            
                        {picked.map((s) => (
                          <li key={s.id}>
                            <span>{s.name}</span>
            
                            <button
                              type="button"
                              onClick={() =>
                                setSides((v) => ({
                                  ...v,
                                  [s.id]: false,
                                }))
                              }
                              disabled={crowned}
                              aria-label={`Take off ${s.name}`}
                            >
                              −
                            </button>
            
                            <b>{money(s.price)}</b>
                          </li>
                        ))}
                      </ul>
            
                      {lines.length === 0 ? (
                        <p className="to-empty">Just a bun so far. Pick a layer below.</p>
                      ) : null}
            
                      {/* STACK HEIGHT */}
            
                      <p className="to-stat">
                        <span>Stack height</span>
            
                        <b>{shownCm.toFixed(1)} cm</b>
                      </p>
            
                      {/* TOTAL */}
            
                      <p className="to-total">
                        <span>Total</span>
            
                        <b>{money(shownTotal)}</b>
                      </p>
                    </div>
            
                    {/* RECEIPT ACTIONS */}
            
                    <div className="to-actions">
                      {crowned ? (
                        <button type="button" className="to-go" onClick={again}>
                          Build another
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="to-go"
                          onClick={crown}
                          disabled={live.length === 0}
                        >
                          Crown it <span aria-hidden="true">↓</span>
                        </button>
                      )}
            
                      <button type="button" className="to-over" onClick={reset}>
                        Start over
                      </button>
                    </div>
                  </aside>
        </div>
    );
};

export default OrderReceipt;