import React from 'react';

type OrderConfirmationProps = {
  card: boolean;
  setCard: React.Dispatch<React.SetStateAction<boolean>>;
  orderNo: number;
  lines: unknown[];
  height: number;
  BUN_CM: number;
  total: number;
  money: (amount: number) => string;
  again: () => void;
  BRAND: { ready: string };
};

const OrderConfirmaition = ({ card, setCard, orderNo, lines, height, BUN_CM, total, money, again, BRAND }: OrderConfirmationProps) => {
    return (
       <div
        className="to-veil"
        onClick={() => setCard(false)}
        aria-hidden={!card}
      >
        <div
          className="to-card"
          role="dialog"
          aria-modal="true"
          aria-label="Order placed"
          onClick={(e) => e.stopPropagation()}
        >
          <p className="to-card-eye">
            Order n° {String(orderNo).padStart(3, "0")}
          </p>

          <h2>
            It is on the <em>grill.</em>
          </h2>

          <p>
            {lines.length} {lines.length === 1 ? "layer" : "kinds of layer"},{" "}
            {(height * BUN_CM).toFixed(1)} cm tall, {money(total)}. Ready for
            pick-up in {BRAND.ready}.
          </p>

          <div className="to-card-row">
            <button
              type="button"
              className="to-go"
              onClick={again}
              tabIndex={card ? 0 : -1}
            >
              Build another
            </button>

            <button
              type="button"
              className="to-over"
              onClick={() => setCard(false)}
              tabIndex={card ? 0 : -1}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
};

export default OrderConfirmaition;