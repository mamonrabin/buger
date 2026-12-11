import { BRAND, NAV } from "@/app/api/elementApi";
import React from "react";

const Navbar = () => {
  return (
    <div className="">
      <div className="flex items-center justify-between md:px-12 px-4 py-4">
        {/* BRAND */}
        <a
          className="flex items-baseline gap-[5px] text-inherit no-underline font-extrabold text-[22px] tracking-[-0.03em]"
          href="#"
          aria-label={BRAND.name}
        >
          <span className="text-white">Tall</span>
          <i className="font-serif font-normal text-[26px] text-[var(--mustard)] not-italic tracking-normal">
            Order
          </i>
        </a>

        {/* NAVIGATION */}
        <nav className="md:flex hidden gap-[34px] text-white opacity-75" aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n}
              href="#"
              className="text-inherit no-underline text-[14px] opacity-[0.72] transition-opacity duration-200 hover:opacity-100"
            >
              {n}
            </a>
          ))}
        </nav>

        {/* CTA BUTTON */}
        <a
          href="#"
          className="rounded-full bg-[var(--tomato)] px-[18px] py-[11px] text-[13.5px] font-semibold text-white no-underline transition-transform duration-[250ms] ease-[var(--ease)] hover:-translate-y-[2px]"
        >
          Find a table
        </a>
      </div>
    </div>
  );
};

export default Navbar;
