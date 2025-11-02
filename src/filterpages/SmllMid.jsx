 // its for small size for midrange product page 
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; 
import LstTxt from "../filterpages/LstTxt";
import AkInfo from "../components/mobile_size/AkInfo";
import FoBarr from "../components/mobile_size/foBarr";

// Filter Menu Component
function FilterMenu({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0  flex items-end justify-center bg-black bg-opacity-50 z-[1000]"
      onClick={onClose}
      dir="rtl"
    >
      <div 
        className="relative z-30 flex w-full justify-center bg-white px-[20px] py-[24px] pt-2 h-[80vh] rounded-t-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{ height: '80vh' }}
      >
        <section className="flex h-full w-full flex-col items-center overflow-scroll pb-[60px]">
          <div className="fixed z-30 flex h-[54px] w-full items-center justify-center bg-white px-[10px] font-semibold text-dark_grey">
            <span className="flex w-full items-center">
              <span className="line-clamp-1 w-full max-w-[calc(100%-20px)] break-all text-center">فیلتر ها</span>
            </span>
            <span 
              className="absolute left-0 mx-[10px] flex h-[50px] w-[50px] rotate-90 cursor-pointer items-center justify-center"
              onClick={onClose}
            >
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="text-xl" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path fill="none" d="M0 0h24v24H0z"></path>
                <path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path>
              </svg>
            </span>
          </div>
          
          <div className="w-full px-[10px] pt-[54px]">
            <article className="mb-[5px] mt-[20px] flex w-full">
              <div className="flex cursor-pointer flex-row w-full justify-between items-center gap-[5px]">
                <span className="text-sm text-black font-semibold">فقط کالاهای موجود</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked="false"
                  data-state="unchecked"
                  value="on"
                  className="peer inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-[#E10A0A] data-[state=unchecked]:bg-[#EDEDED] w-[45px] h-[25px]"
                >
                  <span
                    data-state="unchecked"
                    className="pointer-events-none block rounded-full bg-white shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-0 h-[20px] w-[20px] data-[state=unchecked]:-translate-x-5"
                  ></span>
                </button>
              </div>
            </article>
          </div>
          
          <div className="pt-[0px] flex w-full flex-col px-[10px]">
            <div className="flex h-[50px] w-full cursor-pointer flex-row items-center justify-between duration-200">
              <div>قیمت</div>
              <span className="rotate-0 text-black duration-500">
                <svg width="10" height="10" viewBox="0 0 5 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M3.57574 7.42426C3.81005 7.65858 4.18995 7.65858 4.42426 7.42426C4.65858 7.18995 4.65858 6.81005 4.42426 6.57574L3.57574 7.42426ZM1 4L0.575736 3.57574C0.341421 3.81005 0.341421 4.18995 0.575736 4.42426L1 4ZM4.42426 1.42426C4.65858 1.18995 4.65858 0.810051 4.42426 0.575736C4.18995 0.341421 3.81005 0.341421 3.57574 0.575736L4.42426 1.42426ZM4.42426 6.57574L1.42426 3.57574L0.575736 4.42426L3.57574 7.42426L4.42426 6.57574ZM1.42426 4.42426L4.42426 1.42426L3.57574 0.575736L0.575736 3.57574L1.42426 4.42426Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </span>
            </div>
          </div>
          
          <div className="false flex w-full flex-col px-[10px]">
            <div className="flex h-[50px] w-full cursor-pointer flex-row items-center justify-between duration-200 border-t">
              <div>برند</div>
              <span className="rotate-0 text-black duration-500">
                <svg width="10" height="10" viewBox="0 0 5 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M3.57574 7.42426C3.81005 7.65858 4.18995 7.65858 4.42426 7.42426C4.65858 7.18995 4.65858 6.81005 4.42426 6.57574L3.57574 7.42426ZM1 4L0.575736 3.57574C0.341421 3.81005 0.341421 4.18995 0.575736 4.42426L1 4ZM4.42426 1.42426C4.65858 1.18995 4.65858 0.810051 4.42426 0.575736C4.18995 0.341421 3.81005 0.341421 3.57574 0.575736L4.42426 1.42426ZM4.42426 6.57574L1.42426 3.57574L0.575736 4.42426L3.57574 7.42426L4.42426 6.57574ZM1.42426 4.42426L4.42426 1.42426L3.57574 0.575736L0.575736 3.57574L1.42426 4.42426Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </span>
            </div>
          </div>
          
          <div className="false flex w-full flex-col px-[10px]">
            <div className="flex h-[50px] w-full cursor-pointer flex-row items-center justify-between duration-200 border-t">
              <div>رنگ</div>
              <span className="rotate-0 text-black duration-500">
                <svg width="10" height="10" viewBox="0 0 5 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M3.57574 7.42426C3.81005 7.65858 4.18995 7.65858 4.42426 7.42426C4.65858 7.18995 4.65858 6.81005 4.42426 6.57574L3.57574 7.42426ZM1 4L0.575736 3.57574C0.341421 3.81005 0.341421 4.18995 0.575736 4.42426L1 4ZM4.42426 1.42426C4.65858 1.18995 4.65858 0.810051 4.42426 0.575736C4.18995 0.341421 3.81005 0.341421 3.57574 0.575736L4.42426 1.42426ZM4.42426 6.57574L1.42426 3.57574L0.575736 4.42426L3.57574 7.42426L4.42426 6.57574ZM1.42426 4.42426L4.42426 1.42426L3.57574 0.575736L0.575736 3.57574L1.42426 4.42426Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </span>
            </div>
          </div>
          
          <div className="false flex w-full flex-col px-[10px]">
            <div className="flex h-[50px] w-full cursor-pointer flex-row items-center justify-between duration-200 border-t">
              <div>تعداد سیم کارت</div>
              <span className="rotate-0 text-black duration-500">
                <svg width="10" height="10" viewBox="0 0 5 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M3.57574 7.42426C3.81005 7.65858 4.18995 7.65858 4.42426 7.42426C4.65858 7.18995 4.65858 6.81005 4.42426 6.57574L3.57574 7.42426ZM1 4L0.575736 3.57574C0.341421 3.81005 0.341421 4.18995 0.575736 4.42426L1 4ZM4.42426 1.42426C4.65858 1.18995 4.65858 0.810051 4.42426 0.575736C4.18995 0.341421 3.81005 0.341421 3.57574 0.575736L4.42426 1.42426ZM4.42426 6.57574L1.42426 3.57574L0.575736 4.42426L3.57574 7.42426L4.42426 6.57574ZM1.42426 4.42426L4.42426 1.42426L3.57574 0.575736L0.575736 3.57574L1.42426 4.42426Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </span>
            </div>
          </div>
          
          <div className="false flex w-full flex-col px-[10px]">
            <div className="flex h-[50px] w-full cursor-pointer flex-row items-center justify-between duration-200 border-t">
              <div>نوع پردازنده</div>
              <span className="rotate-0 text-black duration-500">
                <svg width="10" height="10" viewBox="0 0 5 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M3.57574 7.42426C3.81005 7.65858 4.18995 7.65858 4.42426 7.42426C4.65858 7.18995 4.65858 6.81005 4.42426 6.57574L3.57574 7.42426ZM1 4L0.575736 3.57574C0.341421 3.81005 0.341421 4.18995 0.575736 4.42426L1 4ZM4.42426 1.42426C4.65858 1.18995 4.65858 0.810051 4.42426 0.575736C4.18995 0.341421 3.81005 0.341421 3.57574 0.575736L4.42426 1.42426ZM4.42426 6.57574L1.42426 3.57574L0.575736 4.42426L3.57574 7.42426L4.42426 6.57574ZM1.42426 4.42426L4.42426 1.42426L3.57574 0.575736L0.575736 3.57574L1.42426 4.42426Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </span>
            </div>
          </div>
          
          <div className="false flex w-full flex-col px-[10px]">
            <div className="flex h-[50px] w-full cursor-pointer flex-row items-center justify-between duration-200 border-t">
              <div>نوع سیستم عامل</div>
              <span className="rotate-0 text-black duration-500">
                <svg width="10" height="10" viewBox="0 0 5 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M3.57574 7.42426C3.81005 7.65858 4.18995 7.65858 4.42426 7.42426C4.65858 7.18995 4.65858 6.81005 4.42426 6.57574L3.57574 7.42426ZM1 4L0.575736 3.57574C0.341421 3.81005 0.341421 4.18995 0.575736 4.42426L1 4ZM4.42426 1.42426C4.65858 1.18995 4.65858 0.810051 4.42426 0.575736C4.18995 0.341421 3.81005 0.341421 3.57574 0.575736L4.42426 1.42426ZM4.42426 6.57574L1.42426 3.57574L0.575736 4.42426L3.57574 7.42426L4.42426 6.57574ZM1.42426 4.42426L4.42426 1.42426L3.57574 0.575736L0.575736 3.57574L1.42426 4.42426Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </span>
            </div>
          </div>
          
          <div className="false flex w-full flex-col px-[10px]">
            <div className="flex h-[50px] w-full cursor-pointer flex-row items-center justify-between duration-200 border-t">
              <div>ظرفیت حافظه RAM</div>
              <span className="rotate-0 text-black duration-500">
                <svg width="10" height="10" viewBox="0 0 5 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M3.57574 7.42426C3.81005 7.65858 4.18995 7.65858 4.42426 7.42426C4.65858 7.18995 4.65858 6.81005 4.42426 6.57574L3.57574 7.42426ZM1 4L0.575736 3.57574C0.341421 3.81005 0.341421 4.18995 0.575736 4.42426L1 4ZM4.42426 1.42426C4.65858 1.18995 4.65858 0.810051 4.42426 0.575736C4.18995 0.341421 3.81005 0.341421 3.57574 0.575736L4.42426 1.42426ZM4.42426 6.57574L1.42426 3.57574L0.575736 4.42426L3.57574 7.42426L4.42426 6.57574ZM1.42426 4.42426L4.42426 1.42426L3.57574 0.575736L0.575736 3.57574L1.42426 4.42426Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </span>
            </div>
          </div>
          
          <div className="false flex w-full flex-col px-[10px]">
            <div className="flex h-[50px] w-full cursor-pointer flex-row items-center justify-between duration-200 border-t">
              <div>ظرفیت حافظه داخلی</div>
              <span className="rotate-0 text-black duration-500">
                <svg width="10" height="10" viewBox="0 0 5 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M3.57574 7.42426C3.81005 7.65858 4.18995 7.65858 4.42426 7.42426C4.65858 7.18995 4.65858 6.81005 4.42426 6.57574L3.57574 7.42426ZM1 4L0.575736 3.57574C0.341421 3.81005 0.341421 4.18995 0.575736 4.42426L1 4ZM4.42426 1.42426C4.65858 1.18995 4.65858 0.810051 4.42426 0.575736C4.18995 0.341421 3.81005 0.341421 3.57574 0.575736L4.42426 1.42426ZM4.42426 6.57574L1.42426 3.57574L0.575736 4.42426L3.57574 7.42426L4.42426 6.57574ZM1.42426 4.42426L4.42426 1.42426L3.57574 0.575736L0.575736 3.57574L1.42426 4.42426Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </span>
            </div>
          </div>
          
          <div className="fixed bottom-0 left-0 right-0 z-50 flex w-full flex-row items-center justify-between gap-2.5 border-t border-t-[#ECECEC] bg-white px-5 py-3">
            <button className="flex h-12 flex-1 items-center justify-center rounded-lg bg-[#E10A0A] px-6 py-4 text-white">مشاهده محصولات</button>
            <button className="flex h-12 flex-1 items-center justify-center gap-2.5 rounded-lg border border-solid border-[#E10A0A] py-3 text-[#E10A0A]">حذف فیلترها</button>
          </div>
        </section>
      </div>
    </div>
  );
}

// Mobile products data
const mobileProducts = [
  {
    id: 1,
    name: "گوشی موبایل سامسونگ مدل Galaxy A16 4G دو سیم کارت ظرفیت 128 گیگابایت و رم 6 گیگابایت - ویتنام",
    image: "https://storage.dgland.dev/api/file/PrdImages/PrdImages-b4e2fd4a-a493-43e0-8cdf-ec728a316132.jpg",
    price: "١۴،٧٩٠،٠٠٠",
    rating: 5.0,
    colors: [
      { name: "gray", color: "rgb(80, 80, 80)" },
      { name: "black", color: "rgb(0, 0, 0)" },
      { name: "green", color: "rgb(0, 128, 0)" }
    ],
    discount: 0,
  },
  {
    id: 2,
    name: "گوشی موبایل شیائومی مدل Redmi Note 13 4G دو سیمکارت با ظرفیت 256 گیگابایت و رم 8 گیگابایت-گلوبال",
    image: "https://storage.dgland.dev/api/file/PrdImages/PrdImages-b4e2fd4a-a493-43e0-8cdf-ec728a316132.jpg",
    price: "١٧،١٩٩،٠٠٠",
    rating: 4.8,
    colors: [
      { name: "black", color: "rgb(0, 0, 0)" },
      { name: "blue", color: "rgb(0, 0, 255)" }
    ],
    discount: 15,
  },
  {
    id: 3,
    name:"گوشی موبایل سامسونگ مدل Galaxy A16 4G دو سیم کارت ظرفیت 128 گیگابایت و رم 4 گیگابایت - ویتنام",
    image: "https://storage.dgland.dev/api/file/PrdImages/PrdImages-b4e2fd4a-a493-43e0-8cdf-ec728a316132.jpg",
    price: "١٣،۶۶٠،٠٠٠",
    rating: 4.8,
    colors: [
      { name: "black", color: "rgb(0, 0, 0)" },
      { name: "blue", color: "rgb(0, 0, 255)" }
    ],
    discount: 15,
  },
  {
    id: 4,
    name:"گوشی موبایل سامسونگ مدل Galaxy A16 4G دو سیم کارت ظرفیت 128 گیگابایت و رم 4 گیگابایت - ویتنام",
    image: "https://storage.dgland.dev/api/file/PrdImages/PrdImages-b4e2fd4a-a493-43e0-8cdf-ec728a316132.jpg",
    price: "١٣،۶۶٠،٠٠٠",
    rating: 4.8,
    colors: [
      { name: "black", color: "rgb(0, 0, 0)" },
      { name: "blue", color: "rgb(0, 0, 255)" }
    ],
    discount: 15,
  },
  {
    id: 5,
    name:"گوشی موبایل سامسونگ مدل Galaxy A16 4G دو سیم کارت ظرفیت 128 گیگابایت و رم 4 گیگابایت - ویتنام",
    image: "https://storage.dgland.dev/api/file/PrdImages/PrdImages-b4e2fd4a-a493-43e0-8cdf-ec728a316132.jpg",
    price: "١٣،۶۶٠،٠٠٠",
    rating: 4.8,
    colors: [
      { name: "black", color: "rgb(0, 0, 0)" },
      { name: "blue", color: "rgb(0, 0, 255)" }
    ],
    discount: 15,
  },
  {
    id: 6,
    name:"گوشی موبایل سامسونگ مدل Galaxy A16 4G دو سیم کارت ظرفیت 128 گیگابایت و رم 4 گیگابایت - ویتنام",
    image: "https://storage.dgland.dev/api/file/PrdImages/PrdImages-b4e2fd4a-a493-43e0-8cdf-ec728a316132.jpg",
    price: "١٣،۶۶٠،٠٠٠",
    rating: 4.8,
    colors: [
      { name: "black", color: "rgb(0, 0, 0)" },
      { name: "blue", color: "rgb(0, 0, 255)" }
    ],
    discount: 15,
  },
  {
    id: 7,
    name:"گوشی موبایل سامسونگ مدل Galaxy A16 4G دو سیم کارت ظرفیت 128 گیگابایت و رم 4 گیگابایت - ویتنام",
    image: "https://storage.dgland.dev/api/file/PrdImages/PrdImages-b4e2fd4a-a493-43e0-8cdf-ec728a316132.jpg",
    price: "١٣،۶۶٠،٠٠٠",
    rating: 4.8,
    colors: [
      { name: "black", color: "rgb(0, 0, 0)" },
      { name: "blue", color: "rgb(0, 0, 255)" }
    ],
    discount: 15,
  },
  {
    id: 8,
    name:"گوشی موبایل سامسونگ مدل Galaxy A16 4G دو سیم کارت ظرفیت 128 گیگابایت و رم 4 گیگابایت - ویتنام",
    image: "https://storage.dgland.dev/api/file/PrdImages/PrdImages-b4e2fd4a-a493-43e0-8cdf-ec728a316132.jpg",
    price: "١٣،۶۶٠،٠٠٠",
    rating: 4.8,
    colors: [
      { name: "black", color: "rgb(0, 0, 0)" },
      { name: "blue", color: "rgb(0, 0, 255)" }
    ],
    discount: 15,
  },
  {
    id: 9,
    name:"گوشی موبایل سامسونگ مدل Galaxy A16 4G دو سیم کارت ظرفیت 128 گیگابایت و رم 4 گیگابایت - ویتنام",
    image: "https://storage.dgland.dev/api/file/PrdImages/PrdImages-b4e2fd4a-a493-43e0-8cdf-ec728a316132.jpg",
    price: "١٣،۶۶٠،٠٠٠",
    rating: 4.8,
    colors: [
      { name: "black", color: "rgb(0, 0, 0)" },
      { name: "blue", color: "rgb(0, 0, 255)" }
    ],
    discount: 15,
  },
];

// Product Card Component
function ProductCard({ product }) {
  return (
    <Link 
      to={`/midrange/${product.id}`} 
      state={{ product }}
      className="group relative flex h-[170px] w-full flex-col items-center justify-between rounded-lg bg-white"
    >
      <div className="relative mt-[31px] flex h-fit max-h-[270px] w-full flex-row items-start justify-between gap-[14px]">
        {/* Image Section */}
        <div className="flex flex-col items-center">
          <div className="relative flex w-[106px] h-[106px]">
            <img 
              alt={product.name}
              loading="lazy"
              decoding="async"
              style={{ position: 'absolute', height: '100%', width: '100%', inset: '0px', color: 'transparent' }}
              src={product.image}
              className="object-contain"
            />
          </div>
          
          {/* Color Options */}
          <div className="flex h-[23px] flex-row w-fit items-center gap-1 rounded-[8px] px-[3px] py-[2px] pt-0">
            {product.colors.map((color, index) => (
              <div 
                key={index}
                style={{ backgroundColor: color.color }}
                className="h-[11px] w-[11px] rounded-full border-2 border-[#e0e0e2]"
              ></div>
            ))}
            <span className="text-dark_grey text-md flex items-center justify-center h-2 w-2 text-center">+</span>
          </div>
        </div>
        
        {/* Product Info Section */}
        <div className="flex flex-col justify-between h-full w-full">
          <div className="line-clamp-3 w-full px-[10px] font-mainEn text-[13px] font-medium text-bold">
            {product.name}
          </div>
          
          <div className="flex flex-col justify-end items-end">
            {/* Rating */}
            <div className="flex justify-center items-center gap-1 pl-[14px]">
              <span>{product.rating}</span>
              <svg 
                stroke="currentColor" 
                fill="currentColor" 
                strokeWidth="0" 
                viewBox="0 0 1024 1024" 
                className="text-[#f9bc00]" 
                height="1em" 
                width="1em" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M908.1 353.1l-253.9-36.9L540.7 86.1c-3.1-6.3-8.2-11.4-14.5-14.5-15.8-7.8-35-1.3-42.9 14.5L369.8 316.2l-253.9 36.9c-7 1-13.4 4.3-18.3 9.3a32.05 32.05 0 0 0 .6 45.3l183.7 179.1-43.4 252.9a31.95 31.95 0 0 0 46.4 33.7L512 754l227.1 119.4c6.2 3.3 13.4 4.4 20.3 3.2 17.4-3 29.1-19.5 26.1-36.9l-43.4-252.9 183.7-179.1c5-4.9 8.3-11.3 9.3-18.3 2.7-17.5-9.5-33.7-27-36.3z"></path>
              </svg>
            </div>
            
            {/* Price and Discount */}
            <div className="flex w-full items-center justify-between gap-[4px] px-[14px] pb-[10px]">
              <div className={`flex items-center justify-center rounded-2xl p-1 text-xs font-bold text-white w-[37px] h-fit ${product.discount > 0 ? 'bg-[#E10A0A]' : 'invisible'}`}>
                {product.discount > 0 ? `${product.discount} %` : '0 %'}
              </div>
              <div className="flex flex-col items-end gap-1 leading-none">
                <div className="flex flex-row items-center gap-[5px] text-[16px] font-bold text-red-600">
                  <span className="text-xl font-bold leading-[18px] text-red-500" dir="ltr">{product.price}</span>
                  <span className="text-[11px]">تومان</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function SmllMid() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
const [showSearch, setShowSearch] = useState(false);
  const navigate = useNavigate(); 
  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  const closeFilter = () => {
    setIsFilterOpen(false);
  };

  return (
    <div>
  {/*show*/}
  
  {!showSearch ? (
    <div className="flex w-full flex-row items-center justify-between p-4" dir="rtl">
      <svg
        stroke="currentColor"
        fill="none"
        strokeWidth="2"
        viewBox="0 0 24 24"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7 cursor-pointer text-[#6B6B6B]"
        height="1em"
        width="1em"
        xmlns="http://www.w3.org/2000/svg"
        onClick={() => setShowSearch(true)}
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>

      <h1 className="w-full px-[16px] text-center text-lg font-semibold text-black">
        گوشی موبایل
      </h1>

      <svg
        stroke="currentColor"
        fill="currentColor"
        strokeWidth="0"
        viewBox="0 0 24 24"
        className="h-8 w-8 cursor-pointer text-[#6B6B6B]"
        height="1em"
        width="1em"
        xmlns="http://www.w3.org/2000/svg"
        onClick={() => navigate(-1)}
      >
        <path fill="none" d="M0 0h24v24H0V0z" />
        <path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12l4.58-4.59z" />
      </svg>
    </div>
  ) : (
    <div className="flex w-full flex-row items-center justify-between gap-2 px-4 py-2" dir="rtl">
      <div className="flex w-full justify-center">
        <div className="w-full">
          <article className="z-10 flex h-[48px] w-full flex-row items-center gap-[6px] rounded-[22px] bg-light_grey px-1">
            <div className="rounded-full flex h-[36px] w-[36px] items-center justify-center">
              <div className="text-medium_grey">
                <span className="text-primary-normal">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M21 21L16.6588 16.6549C15.209 18.1187 13.223 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11C19 12.073 18.7888 13.0967 18.4056 14.0317"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </span>
              </div>
            </div>
            <div className="rounded-full flex h-[36px] w-full items-center justify-center">
              <div className="flex w-full justify-start text-medium_grey">
                <input
                  type="text"
                  placeholder="جستجو در گوشی موبایل"
                  className="w-full bg-transparent outline-none text-sm"
                  autoFocus
                />
              </div>
            </div>
          </article>
        </div>
      </div>
      <svg
        stroke="currentColor"
        fill="currentColor"
        strokeWidth="0"
        viewBox="0 0 24 24"
        className="h-6 w-6 cursor-pointer text-[#6B6B6B]"
        height="1em"
        width="1em"
        xmlns="http://www.w3.org/2000/svg"
        onClick={() => setShowSearch(false)}
      >
        <path fill="none" d="M0 0h24v24H0V0z"></path>
        <path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12l4.58-4.59z"></path>
      </svg>
    </div>
  )}
  {/*show end*/}
      <div className=" mt-[4px] pt-4 flex w-full flex-row items-center justify-between px-[15px] bg-[#f6f5f5]" dir="rtl">
        <div className="flex w-full flex-row items-center gap-[12px] text-[12px]">
          <div className="minifilter no-scrollbar flex w-full flex-row items-center justify-start gap-2 overflow-x-auto">
            
            <div 
              className="flex min-w-fit px-3 py-2 rounded-lg cursor-pointer flex-row items-center bg-white gap-[12px] h-[40px] truncate font-medium text-dark_grey [&>*]:text-[#E10A0A]"
              onClick={toggleFilter}
            >
              <span className="text-[#6B6B6B]">
                <svg
                  width="18"
                  height="14"
                  viewBox="0 0 18 14"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M10.1035 3.5H0.75C0.335786 3.5 0 3.16421 0 2.75C0 2.33579 0.335786 2 0.75 2H10.1035C10.43 0.845748 11.4912 0 12.75 0C14.0088 0 15.07 0.845748 15.3965 2H16.75C17.1642 2 17.5 2.33579 17.5 2.75C17.5 3.16421 17.1642 3.5 16.75 3.5H15.3965C15.07 4.65425 14.0088 5.5 12.75 5.5C11.4912 5.5 10.43 4.65425 10.1035 3.5ZM11.5 2.75C11.5 2.05964 12.0596 1.5 12.75 1.5C13.4404 1.5 14 2.05964 14 2.75C14 3.44036 13.4404 4 12.75 4C12.0596 4 11.5 3.44036 11.5 2.75Z"
                    fill="currentColor"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M7.39648 11.5H16.75C17.1642 11.5 17.5 11.1642 17.5 10.75C17.5 10.3358 17.1642 10 16.75 10H7.39648C7.07002 8.84575 6.00878 8 4.75 8C3.49122 8 2.42998 8.84575 2.10352 10H0.75C0.335787 10 0 10.3358 0 10.75C0 11.1642 0.335787 11.5 0.75 11.5H2.10352C2.42998 12.6543 3.49122 13.5 4.75 13.5C6.00878 13.5 7.07002 12.6543 7.39648 11.5ZM3.5 10.75C3.5 10.0596 4.05964 9.5 4.75 9.5C5.44036 9.5 6 10.0596 6 10.75C6 11.4404 5.44036 12 4.75 12C4.05964 12 3.5 11.4404 3.5 10.75Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className="font-normal text-[#6B6B6B]"> فیلترکردن(3)</span>
            </div>

            {/* آیتم: پربازدیدترین */}
            <div className="flex min-w-fit px-3 py-2 rounded-lg cursor-pointer flex-row items-center bg-white gap-[12px] h-[40px] truncate font-medium text-dark_grey">
              <span className="text-[#6B6B6B]">
                <svg
                  width="18"
                  height="14"
                  viewBox="0 0 18 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1.28033 5.28033C0.987437 5.57322 0.512563 5.57322 0.21967 5.28033C-0.0732233 4.98744 -0.0732233 4.51256 0.21967 4.21967L4.21967 0.21967C4.51256 -0.0732233 4.98744 -0.0732233 5.28033 0.21967L9.28033 4.21967C9.57322 4.51256 9.57322 4.98744 9.28033 5.28033C8.98744 5.57322 8.51256 5.57322 8.21967 5.28033L5.5 2.56066L5.5 12.25C5.5 12.6642 5.16421 13 4.75 13C4.33579 13 4 12.6642 4 12.25L4 2.56066L1.28033 5.28033Z"
                    fill="#505050"
                  />
                  <path
                    d="M13.5 10.9393L16.2197 8.21967C16.5126 7.92678 16.9874 7.92678 17.2803 8.21967C17.5732 8.51256 17.5732 8.98744 17.2803 9.28033L13.2803 13.2803C12.9874 13.5732 12.5126 13.5732 12.2197 13.2803L8.21967 9.28033C7.92678 8.98744 7.92678 8.51256 8.21967 8.21967C8.51256 7.92678 8.98744 7.92678 9.28033 8.21967L12 10.9393L12 1.25C12 0.835787 12.3358 0.5 12.75 0.5C13.1642 0.5 13.5 0.835787 13.5 1.25L13.5 10.9393Z"
                    fill="#505050"
                  />
                </svg>
              </span>
              <span className="font-normal text-[#6B6B6B]"> پربازدیدترین</span>
            </div>

            {/* آیتم: تخفیف تایم */}
            <div className="flex min-w-fit px-3 py-2 rounded-lg cursor-pointer flex-row items-center bg-white gap-[12px] h-[40px] truncate font-medium text-dark_grey">
              <span className="font-normal text-[#6B6B6B]"> تخفیف تایم</span>
            </div>

            {/* آیتم: کالاهای موجود */}
            <div className="flex min-w-fit px-3 py-2 rounded-lg cursor-pointer flex-row items-center bg-white gap-[12px] h-[40px] truncate font-medium text-dark_grey [&>*]:text-[#E10A0A]">
              <span className="font-normal text-[#6B6B6B]"> کالاهای موجود</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 gap-4 p-4 bg-[#f6f5f5]" dir="rtl">
        {mobileProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      <div>
        <LstTxt/>
      </div>

      <div>
        <AkInfo/>
      </div>

      <div>
        <FoBarr/>
      </div>
      
      {/* Filter Menu - Appears when isFilterOpen is true */}
      <FilterMenu isOpen={isFilterOpen} onClose={closeFilter} />
    </div>
  );
}
