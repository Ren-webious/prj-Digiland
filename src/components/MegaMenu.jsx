import { useState } from "react";
import mobilelogo from '../assets/media/mobile.png';
import Boxlogo from '../assets/media/battery.png';
import HeadPhonelogo from '../assets/media/handsfree.png';
import LabtopLogo from '../assets/media/labtop.png';
import Watchlogo from '../assets/media/watch.png';
import BandLogo from '../assets/media/band.png';
import DeskLogo from '../assets/media/desktop.png';
import GameLogo from '../assets/media/game.png';

export default function MegaMenu() {
  const [open, setOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("موبایل");

  // Menu structure
const menuData = {
  موبایل: [
    {
      title: "گوشی بر اساس برند",
      items: ["سامسونگ", "اپل", "شیائومی", "نوکیا", "آنر"],
    },
    {
      title: "گوشی بر اساس قیمت",
      items: ["زیر ۵ میلیون", "۵ تا ۱۰ میلیون", "بالای ۱۰ میلیون"],
    },
    {
      title: "گوشی بر اساس کاربری",
      items: ["پرچمدار", "میان‌رده", "اقتصادی"],
    },
  ],

  "لوازم جانبی موبایل": [
    {
      title: "شارژر و پاوربانک",
      items: ["شارژر دیواری", "شارژر بی‌سیم", "پاوربانک"],
    },
    {
      title: "کابل و مبدل",
      items: ["کابل تایپ‌سی", "کابل لایتنینگ", "مبدل HDMI", "جک ۳.۵mm"],
    },
    {
      title: "کیف و کاور",
      items: ["کاور ژله‌ای", "کاور چرمی", "گلس محافظ صفحه"],
    },
  ],

  "هدفون و هندزفری": [
    {
      title: "بر اساس نوع",
      items: ["هندزفری بی‌سیم", "هندزفری سیمی", "هدفون روگوشی"],
    },
    {
      title: "بر اساس برند",
      items: ["سونی", "سامسونگ", "اپل", "انکر"],
    },
  ],

  کامپیوتر: [
    {
      title: "دسته‌بندی کامپیوتر",
      items: ["آل این وان", "مانیتور", "کیس", "مادربرد", "پرینتر", "اسکنر"],
    },
    {
      title: "مانیتور بر اساس برند",
      items: ["ایسوس", "MSI", "ال جی", "لنوو", "سامسونگ", "جی‌پلاس"],
    },
    {
      title: "ماوس و کیبورد",
      items: ["ماوس", "کیبورد", "کمبو ماوس و کیبورد"],
    },
  ],

  "ساعت هوشمند": [
    {
      title: "ساعت هوشمند",
      items: ["ساعت هوشمند سامسونگ", "ساعت هوشمند شیائومی", "ساعت هوشمند اپل"],
    },
    {
      title: "ساعت هوشمند بر اساس برند",
      items: ["ساعت هوشمند سونی", "ساعت هوشمند اسپرت", "ساعت هوشمند جابلو"],
    },
    {
      title: "لوازم جانبی ساعت هوشمند",
      items: ["بند ساعت هوشمند", "محافظ و گلس ساعت هوشمند"],
    },
  ],

  "صوتی و تصویری": [
    {
      title: "تلویزیون بر اساس برند",
      items: ["استوا", "دوو", "جی پلاس"],
    },
    {
      title: "اسپیکر بر اساس برند",
      items: ["جی بی ال", "انکر", "تیکنیک استار", "رامکس"],
    },
    {
      title: "صوتی و تصویری",
      items: ["تلویزیون", "ساندبار", "اسپیکر", "میکروفون", "لوازم جانبی صوتی و تصویری"],
    },
  ],

  "تجهیزات ذخیره‌سازی": [
    {
      title: "فلش مموری بر اساس ظرفیت",
      items: ["فلش مموری 32 گیگ", "فلش مموری 64 گیگ", "فلش مموری 128 گیگ", "فلش مموری 256 گیگ"],
    },
    {
      title: "فلش مموری بر اساس برند",
      items: ["فلش مموری سیلیکون پاور", "فلش مموری آی دیتا", "فلش مموری ریمکس", "فلش مموری سن دیسک"],
    },
    {
      title: "کارت حافظه بر اساس برند",
      items: ["کارت حافظه کینگ استار", "کارت حافظه ای دیتا", "کارت حافظه اپیسر", "کارت حافظه سیلیکون پاور"],
    },
    {
      title: "هارد اکسترنال بر اساس برند",
      items: ["توشیبا", "سیلیکون پاور", "آی دیتا"],
    },
    {
      title: "هارد اکسترنال بر اساس ظرفیت",
      items: ["هارد اکسترنال 1 ترابایت", "هارد اکسترنال 2 ترابایت"],
    },
    {
      title: "هارد اینترنال و SSD بر اساس ظرفیت",
      items: ["هارد اینترنال 128 گیگ", "هارد اینترنال 256 گیگ", "هارد اینترنال 512 گیگ"],
    },
    {
      title: "هارد اینترنال و SSD بر اساس برند",
      items: ["آی دیتا", "اپیسر"],
    },
  ],

  گیمینگ: [
    {
      title: "کنسول و تجهیزات گیمینگ",
      items: ["پلی استیشن ۴", "پلی استیشن ۵", "ایکس باکس"],
    },
    {
      title: "لوازم جانبی گیمینگ",
      items: ["دسته PS4", "دسته PS5", "فرمان بازی", "صندلی گیمینگ", "مانیتور گیمینگ", "هدفون گیمینگ"],
    },
  ],
};


  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Menu Trigger */}
      <div className="flex cursor-pointer items-center gap-[4px]">
        <span
          className="text-text-40 duration-300 group-hover:text-red-500"
          style={{ color: "#6b6b6b" }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M4.16 15.94C4 16.33 4 16.82 4 17.81c0 .99 0 1.48.16 1.88.22.52.63.94 1.15 1.16.39.16.88.16 1.88.16s1.48 0 1.88-.16c.52-.22.94-.64 1.15-1.16.16-.39.16-.89.16-1.88 0-.99 0-1.48-.16-1.87a1.94 1.94 0 0 0-1.15-1.16c-.4-.17-.89-.17-1.88-.17s-1.48 0-1.88.17c-.52.22-.94.64-1.15 1.16ZM14.63 15.94c-.16.39-.16.88-.16 1.88 0 .99 0 1.48.16 1.88.22.52.64.94 1.15 1.16.39.16.88.16 1.88.16s1.48 0 1.88-.16c.52-.22.94-.64 1.15-1.16.16-.4.16-.89.16-1.88 0-.99 0-1.48-.16-1.87a1.94 1.94 0 0 0-1.15-1.16c-.4-.17-.89-.17-1.88-.17s-1.48 0-1.88.17c-.52.22-.94.64-1.15 1.16Z" />
          </svg>
        </span>
        <span
          className="font-bold text-text-40 duration-300 group-hover:text-red-500"
          style={{ color: "#6b6b6b" }}
        >
          دسته‌بندی کالاها
        </span>
      </div>

      {/* Mega Menu */}
      {open && (
        <div className="absolute top-[22px] z-50 flex h-[480px] max-h-[560px] min-w-[1143px] overflow-hidden rounded-b-[8px] bg-white shadow-2xl">
          {/* Left Column */}
          <div
            className="max-h-[542px] w-[232px] overflow-auto bg-white pt-5 shadow-lg"
            dir="rtl"
          >
            {Object.keys(menuData).map((item) => (
              <div
                key={item}
                onMouseEnter={() => setActiveCategory(item)}
                className={`flex cursor-pointer items-center py-3 pr-6 text-[14px] font-bold ${
                  activeCategory === item
                    ? "bg-[#FFFAFA] text-primary-normal"
                    : "text-gray-700"
                }`}
              >
                 {item === "موبایل" && (
               <div className="ml-1 w-[28px] h-[28px]  rounded flex items-center justify-center">
                <img src={mobilelogo} alt="logmobile" className="w-[28px] h-[28px]" />
                </div>
                      )}
                        {item ===  "لوازم جانبی موبایل" && (
              <div className="ml-1 w-[28px] h-[28px]  rounded flex items-center justify-center">
             <img src={Boxlogo} alt="logmobile" className="w-[28px] h-[28px]" />
              </div>
                    )}

                     {item ===   "هدفون و هندزفری" && (
              <div className="ml-1 w-[28px] h-[28px]  rounded flex items-center justify-center">
             <img src={HeadPhonelogo} alt="logmobile" className="w-[28px] h-[28px]" />
              </div>
                    )}
                            {item ===   "کامپیوتر" && (
              <div className="ml-1 w-[28px] h-[28px] rounded flex items-center justify-center">
             <img src={LabtopLogo} alt="logmobile" className="w-[28px] h-[28px]" />
              </div>
                    )}

                            {item ===   "ساعت هوشمند" && (
              <div className="ml-1 w-[28px] h-[28px]  rounded flex items-center justify-center">
             <img src={Watchlogo} alt="logmobile" className="w-[28px] h-[28px]" />
              </div>
                    )}
                                         {item ===  "صوتی و تصویری" && (
              <div className="ml-1 w-[28px] h-[28px]  rounded flex items-center justify-center">
             <img src={BandLogo} alt="logmobile" className="w-[28px] h-[28px]" />
              </div>
                    )}
                                                      {item ===    "تجهیزات ذخیره‌سازی" && (
              <div className="ml-1 w-[28px] h-[28px]  rounded flex items-center justify-center">
             <img src={DeskLogo} alt="logmobile" className="w-[28px] h-[28px]" />
              </div>
              
                    )}
                                                                 {item ===   "گیمینگ" && (
              <div className="ml-1 w-[28px] h-[28px]  rounded flex items-center justify-center">
             <img src={GameLogo} alt="logmobile" className="w-[28px] h-[28px]" />
              </div>
              
                    )}

                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Right Panel */}
          <div className="flex-1 overflow-y-auto px-6 py-5" dir="rtl">
            <h2 className="text-[12px] font-bold text-blue-500 mb-4 flex items-center gap-1">
              <span>همه محصولات {activeCategory}</span>
              <svg
                width="16"
                height="16"
                fill="#0085FF"
                viewBox="0 0 24 24"
              >
                <path d="M15.41 16.59 10.83 12l4.58-4.59L14 6l-6 6 6 6z" />
              </svg>
            </h2>
            <div className="flex flex-wrap gap-6">
              {menuData[activeCategory].map((section, idx) => (
                <div
                  key={idx}
                  className="min-w-[154px] max-w-[270px]"
                >
                  <p className="text-[14px] font-bold text-gray-800 mb-2 border-r-2 border-primary-normal pr-2">
                    {section.title}
                  </p>
                  {section.items.map((subitem, subidx) => (
                    <p
                      key={subidx}
                      className="text-[12px] text-gray-600 hover:text-primary-normal mb-2 cursor-pointer"
                    >
                      {subitem}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
