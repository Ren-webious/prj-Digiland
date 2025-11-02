import React, { useState } from "react";
import Hamburger from "./hamburger.svg"; // your icon path
import Logo from "./logo.svg"; // your logo path

const MobileHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile Header */}
      <section className="visible lg:hidden flex h-[73px] w-full flex-col p-[10px] searching">
        <header className="flex w-full items-center justify-between">
          {/* Hamburger icon - toggles menu */}
          <div
            className="flex cursor-pointer items-center p-1 pb-[13px]"
            onClick={() => setIsMenuOpen(true)}
          >
            <img
              alt="hamburger icon"
              id="mobile_phablet_header_hamburger_icon"
              loading="lazy"
              width="24"
              height="24"
              src={Hamburger}
            />
          </div>

          {/* Search bar area */}
          <div className="flex w-full justify-center">
            {/* your search bar JSX unchanged */}
          </div>
        </header>
      </section>

      {/* Overlay (darker background when open) */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Slide-in Menu */}
      <aside
        className={`fixed top-0 right-0 h-full w-[280px] bg-white z-50 shadow-lg transform transition-transform duration-300 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 flex items-center justify-between border-b">
          <img src={Logo} alt="Logo" className="h-8" />
          <button onClick={() => setIsMenuOpen(false)}>✕</button>
        </div>

        <nav className="flex flex-col p-4 space-y-3">
          <a href="#">پیشنهاد ویژه</a>
          <a href="#">مجله دی‌جی‌لند</a>
          <a href="#">شعب دی‌جی‌لند</a>
          <a href="#">پرسش‌های متداول</a>
          <a href="#">راهنمای خرید</a>
          <a href="#">شرایط بازگشت کالا</a>
          <a href="#">حریم خصوصی</a>
          <a href="#">شرایط و قوانین</a>
          <a href="#">خرید اقساطی</a>
          <a href="#">خرید بیمه موبایل</a>
          <a href="#">فرصت‌های شغلی</a>
        </nav>
      </aside>
    </>
  );
};

export default MobileHeader;
