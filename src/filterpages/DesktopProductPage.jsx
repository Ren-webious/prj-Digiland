 // its mobile lg page withits swiper/its the third page
import Banner from "../components/Banner";
import BuyPhoneSection from "../components/BuyPhoneSection";
import Footer from "../components/Footer";
import ProductImageSwiper from "../filterpages/ProductSwiper";
import bimeone from "../assets/media/dgpay.webp";
import bimetwo from "../assets/media/snapp.svg";
import bimethree from "../assets/media/azki.webp";
import bimefour from "../assets/media/tara.webp";
import Similars from "./similars";
import { Link } from "react-router-dom"; 
import { useParams, useLocation } from "react-router-dom"; //


export default function ProductPage() {
  const { id } = useParams();
  const { state } = useLocation();

  const product = state?.product;

  if (!product) {
    return <div className="p-6 text-center">محصول پیدا نشد</div>;
  }

  const productImages = [
    product.image,
    product.image,
    product.image,
  ];

  





const ProductDetails = () => (
  <article className="lg:flex w-10/12 ultra:w-full hidden" dir="rtl">
      <section className="mt-[20px] flex w-full flex-col items-center ">
        {/* Brand Row */}
        <article className="flex w-full items-center justify-between">
          <div className="flex flex-row gap-[5px] text-[18px] font-normal text-medium_grey">
            <span>برند:</span>
            <a href="/brands/samsung">
              <h3>سامسونگ</h3>
            </a>
          </div>

          {/* Icons */}
          <div className="flex flex-row-reverse items-center gap-[10px]">
            {/* First Icon */}
            <span className="cursor-pointer text-gray-400">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M15.8743 7.25247C17.6009 7.25247 19.0005 5.85281 19.0005 4.12623C19.0005 2.39966 17.6009 1 15.8743 1C14.1477 1 12.748 2.39966 12.748 4.12623C12.748 5.85281 14.1477 7.25247 15.8743 7.25247Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinejoin="round"
                />
                <path
                  d="M15.8743 18.878C17.6009 18.878 19.0005 17.4783 19.0005 15.7517C19.0005 14.0252 17.6009 12.6255 15.8743 12.6255C14.1477 12.6255 12.748 14.0252 12.748 15.7517C12.748 17.4783 14.1477 18.878 15.8743 18.878Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinejoin="round"
                />
                <path
                  d="M4.12623 13.0647C5.85281 13.0647 7.25247 11.6651 7.25247 9.93849C7.25247 8.21192 5.85281 6.81226 4.12623 6.81226C2.39966 6.81226 1 8.21192 1 9.93849C1 11.6651 2.39966 13.0647 4.12623 13.0647Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.91699 8.53236L13.0388 5.44531"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.91699 11.5236L13.0388 14.6106"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            {/* The rest of your icons here... */}
          </div>
        </article>

        {/* Title */}
        <div className="mt-[18px] w-full font-mainEn text-[14px] font-semibold ultra:text-[16px]">
          <h1>
            گوشی موبایل سامسونگ مدل Galaxy A16 4G دو سیم کارت ظرفیت 128 گیگابایت و رم 6 گیگابایت - ویتنام
          </h1>
        </div>

        {/* Subtitle */}
        <div className="font flex w-full items-center justify-start font-mainEn text-[12px] text-medium_grey ultra:text-[14px]">
          <h2>
            Samsung Galaxy A16 4G Dual SIM 128/6GB RAM Mobile Phone - Vietnam
          </h2>
        </div>

     <div className="flex w-full select-none flex-col-reverse items-start pb-[50px] gl:flex-row gl:justify-between" dir="rtl">
      <div className="flex flex-1 flex-col items-start">
        {/* Rating + Availability */}
        <div className="mt-[12px] flex w-full flex-row items-center gap-[4px] text-light_grey">
          <div style={{ overflow: "hidden", position: "relative" }}>
            {/* Stars */}
            {[...Array(5)].map((_, index) => (
              <span
                key={index}
                style={{
                  position: "relative",
                  overflow: "hidden",
                  cursor: "default",
                  display: "block",
                  float: "left",
                  color: "rgb(225, 10, 10)",
                  fontSize: "24px",
                }}
                data-index={index}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1.55664 6.89127C1.34781 6.69815 1.46125 6.34902 1.74371 6.31553L5.74609 5.84099C5.86122 5.82734 5.96121 5.75481 6.00977 5.64954L7.69792 1.98963C7.81705 1.73134 8.18425 1.73131 8.30339 1.9896L9.99154 5.64959C10.0401 5.75486 10.1394 5.82735 10.2546 5.841L14.2572 6.31553C14.5396 6.34902 14.653 6.69817 14.4442 6.89129L11.4853 9.62778C11.4002 9.70649 11.3622 9.82381 11.3848 9.93752L12.1701 13.8907C12.2255 14.1697 11.9286 14.3855 11.6804 14.2465L8.16352 12.2779C8.06236 12.2213 7.93914 12.2212 7.83798 12.2778L4.32072 14.2466C4.07252 14.3855 3.77529 14.1697 3.83073 13.8908L4.61625 9.93747C4.63884 9.82377 4.60089 9.70653 4.51578 9.62782L1.55664 6.89127Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            ))}
          </div>

          {/* Availability */}
          <div className="flex items-center gap-[5px] px-[10px] text-[14px] font-bold text-green-primary">
            <span>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z"
                  stroke="#1CB65D"
                  strokeWidth="2"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 10L11 14L9 12"
                  stroke="#1CB65D"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span>موجود</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex w-full flex-row items-center gap-[10px] font-bold text-red-500">
          <div className="price text-[20px] ultra:text-[28px]">
            <div>14,199,000</div>
          </div>
          <span className="text-[18px]">تومان</span>
        </div>

        {/* Specs */}
        <div className="mt-[4px] flex flex-col items-start">
          <ul className="flex h-full w-full flex-col items-start py-[10px]">
            <li className="flex w-full flex-row items-start gap-[5px] py-[4px] text-[12px] ultra:text-[14px]">
              <div className="text-gray-400">تعداد سیم کارت :</div>
              <div>دو سیم کارت</div>
            </li>
            <li className="flex w-full flex-row items-start gap-[5px] py-[4px] text-[12px] ultra:text-[14px]">
              <div className="text-gray-400">فناوری صفحه نمایش :</div>
              <div>OLED</div>
            </li>
            <li className="flex w-full flex-row items-start gap-[5px] py-[4px] text-[12px] ultra:text-[14px]">
              <div className="text-gray-400">نوع پردازنده :</div>
              <div>Exynos</div>
              <div>Dimensity</div>
            </li>
            <li className="flex w-full flex-row items-start gap-[5px] py-[4px] text-[12px] ultra:text-[14px]">
              <div className="text-gray-400">ظرفیت حافظه RAM :</div>
              <div>6 گیگابایت</div>
            </li>
            <li className="flex w-full flex-row items-start gap-[5px] py-[4px] text-[12px] ultra:text-[14px]">
              <div className="text-gray-400">شبکه های ارتباطی :</div>
              <div>4G</div>
            </li>
          </ul>
        </div>

        {/* Color Selector */}
        <div className="mt-[4px] flex w-full flex-row items-center gap-[5px] font-medium text-gray-400">
          <span>رنگ:</span>
          <span>سبز</span>
        </div>
        <div className="mt-[10px] flex w-full flex-row items-center gap-[10px]">
          {["#000000", "#505050", "#008000"].map((color, idx) => (
            <div
              key={color}
              className={`flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-full border p-0 hover:opacity-60 ${
                idx === 2 ? "border-[3px] border-semi_dark p-[2px]" : ""
              }`}
            >
              <div
                style={{ backgroundColor: color }}
                className="h-full w-full rounded-full"
              ></div>
            </div>
          ))}
        </div>
        

        {/* Warranty */}
        <div className="mt-[16px] flex w-full flex-col items-start">
          <div className="text-gray-400">گارانتی:</div>
          <div className="mt-[4px] grid w-full grid-cols-1 gap-[10px] ultra:grid-cols-2">
            <div className="flex min-h-[56px] w-full cursor-pointer flex-col items-start rounded-[8px] border px-[12px] py-[8px] text-[14px] hover:border-red-primary border-red-500">
              <div className="flex flex-row items-start gap-[4px]">
                <div>
                  <div className="mt-[3px] flex h-[16px] w-[16px] items-center justify-center rounded-full bg-red-500">
                    <div className="h-[10px] w-[10px] rounded-full bg-white"></div>
                  </div>
                </div>
                <div className="flex flex-col items-start gap-[4px]">
                  <span className="text-dark_grey">دی جی سرویس</span>
                  <div className="w-full text-[12px] text-semi_dark">
                    18 ماه گارانتی + 12 ماه بیمه ایران
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Add to cart */}
       
      </div>
    </div>

    {/*bime*/}

    <div className=" flex w-full">
  <span className="ml-2">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g id="icons">
        <path
          id="Vector"
          d="M12 3C9.71429 5 4 5.5 4 5.5V14.07C4 14.07 7.42857 19 12 21C16.5714 19 20 14.07 20 14.07V5.5C19.9886 5.5 14.2857 5 12 3Z"
          stroke="#DD3730"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <g id="Group 7610">
          <path
            id="Vector_2"
            d="M9 11.78L11.1648 14L15.0387 10.0273"
            stroke="#DD3730"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  </span>
  <p className="text-right text-base font-normal leading-6 text-[color:var(--Text-Normal,#505050)]">بیمه سامان</p>
</div>

<div className="border-surface_40 mt-4 flex h-[75px] w-full justify-between gap-2 rounded-[8px] border p-2 lg:h-[90px]">
  <div className="flex">
    <div className="flex h-full items-center justify-center pl-3 pr-2">
      <span className="square flex aspect-square h-[90%] items-center justify-center rounded-full bg-[#F2F9FF] desktop:h-[47px] desktop:w-[47px]">
        <svg width="27" height="28" viewBox="0 0 27 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g id="g1">
            <path
              id="path41-1"
              d="M13.2619 18.8966C15.9533 18.8966 18.1352 16.7133 18.1352 14.0201C18.1352 11.3268 15.9533 9.14355 13.2619 9.14355C10.5705 9.14355 8.38867 11.3268 8.38867 14.0201C8.38867 16.7133 10.5705 18.8966 13.2619 18.8966Z"
              fill="#FF0000"
            />
            <path
              id="rect1-4-7"
              d="M4.40137 0.75V5.15687H13.2616V5.15996H15.4712C19.1914 5.15996 22.1166 8.08782 22.1166 11.8106V14.0208V22.884H26.5205V14.0208V11.8106C26.5205 5.72176 21.556 0.750045 15.4712 0.750045H13.2616L4.40137 0.75Z"
              fill="#14317A"
            />
            <path
              id="rect22-6-2"
              d="M0 5.15625V27.2902H4.40394H22.1192V22.8833H4.40394V5.15625H0Z"
              fill="#14317A"
            />
          </g>
        </svg>
      </span>
    </div>

    <div className="md col-span-6">
      <div className="flex justify-between">
        <p className="w-full shrink-0 text-right text-[12px] text-base font-bold leading-[21px] text-neutral-700 desktop:text-[16px] desktop:leading-6">
          بیمه جبران خسارت
        </p>
      </div>
      <div>
        <p className="flex w-full shrink-0 flex-col justify-center text-right text-[10px] font-normal leading-[21px] tracking-[-0.7px] text-[color:var(--Text-30,#888)] desktop:text-[12px] desktop:leading-6">
          سرقت - شکستگی - آبدیدگی
        </p>
      </div>
      <div className="relative flex items-center">
        <div className="ml-2 flex h-[13px] shrink-0 items-center justify-center rounded-[20px] p-1 [background:var(--Primary-Normal,#E10A0A)] desktop:h-auto">
          <span className="relative top-[2px] flex shrink-0 flex-col justify-center text-center text-[10px] font-bold text-[color:var(--Surface-10,var(--Surface-Wihte,#FFF))] desktop:text-[12px] desktop:leading-3">
            50%
          </span>
        </div>
        <p className="ml-2 flex shrink-0 flex-col justify-center text-right text-[10px] font-bold text-[color:var(--Text-20,#A4A4A4)] line-through desktop:text-[12px] desktop:leading-6">
          ۴۵۵٬۰۰۰
        </p>
        <p className="ml-2 flex shrink-0 flex-col justify-center text-nowrap text-right text-[10px] font-bold text-[color:var(--Text-Normal,#505050)] desktop:text-[12px] desktop:leading-6">
          ۲۲۸٬۰۰۰ تومان
        </p>
      </div>
    </div>
  </div>

  <div className="relative col-span-2 flex flex-col items-end justify-between">
    <button
      type="button"
      className="relative top-[2px] flex items-center text-nowrap text-right text-[10px] font-semibold leading-5 text-[color:var(--Secondary-Normal,#0085FF)] desktop:text-[12px]"
    >
      شرایط بیمه
      <span>
        <svg width="10" height="11" viewBox="0 0 10 11" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M6.25 8.25L3.75 5.75L6.25 3.25"
            stroke="#0085FF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>

    <button className="flex h-[30px] shrink-0 items-center justify-center gap-2 text-nowrap rounded border border-solid border-[color:var(--Primary-Normal,#E10A0A)] px-2 text-[10px] text-primary-normal [background:var(--Surface-Wihte,#FFF)]">
      خرید بیمه +
    </button>
  </div>
</div>

<div className="relative flex w-full flex-col items-start mt-3.5">
  <a
    href="/installment"
    className="flex min-h-[56px] w-full cursor-pointer flex-col items-start gap-[12px] rounded-[8px] border px-[7px] py-[8px] text-[14px] hover:border-red-primary border-surface_40"
  >
    <div className="flex flex-row items-start gap-[4px]">
      <div className="flex flex-col items-start gap-[4px]">
        <span className="text-[16px] font-bold text-gray-400">خرید قسطی</span>
        <div className="mb-1 w-full text-[14px] text-gray-500">به اعتبار دی‌جی لند بدون ضامن قسطی خرید کن !</div>
        <div className="flex w-full text-[12px] text-gray-500">
          <img
            src={bimeone}
            alt="installment-partner"
            className="mx-1"
            width="30"
            height="30"
          />
          <img
            src={bimetwo}
            alt="installment-partner"
            className="mx-1"
            width="30"
            height="30"
          />
          <img
            src={bimethree}
            alt="installment-partner"
            className="mx-1"
            width="30"
            height="30"
          />
          <img
            src={bimefour}
            alt="installment-partner"
            className="mx-1"
            width="30"
            height="30"
          />
        </div>
        <div className="absolute left-3 top-[48%] text-[12px] text-gray-500">
          <div className="arrow left">
            <svg width="5" height="8" viewBox="0 0 5 8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M3.57574 7.42426C3.81005 7.65858 4.18995 7.65858 4.42426 7.42426C4.65858 7.18995 4.65858 6.81005 4.42426 6.57574L3.57574 7.42426ZM1 4L0.575736 3.57574C0.341421 3.81005 0.341421 4.18995 0.575736 4.42426L1 4ZM4.42426 1.42426C4.65858 1.18995 4.65858 0.810051 4.42426 0.575736C4.18995 0.341421 3.81005 0.341421 3.57574 0.575736L4.42426 1.42426ZM4.42426 6.57574L1.42426 3.57574L0.575736 4.42426L3.57574 7.42426L4.42426 6.57574ZM1.42426 4.42426L4.42426 1.42426L3.57574 0.575736L0.575736 3.57574L1.42426 4.42426Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </a>
</div>

<div className="flex w-full select-none flex-row items-center gap-[16px]">
  <button
    data-google="AddToCart"
    className="mt-[26px] h-[44px] w-2/3 min-w-[150px] rounded-[10px] bg-red-600 px-[5px] text-white  hover:bg-red-700 ultra:text-[18px]"
  >
    افزودن به سبد خرید
  </button>
</div>





      </section>
    </article>
);


const CarryInfo = () => (


<div className="mt-[16px] flex w-full min-w-[300px] max-w-[300px] flex-col items-center gap-[16px] pr-[20px] ultra:min-w-[360px] ultra:max-w-[360px]">
  {/* Stock box */}
  <div className="flex h-[56px] w-full flex-col items-start rounded-[8px] bg-gray-100 p-[16px]">
    <div className="flex w-full flex-row items-center gap-[10px] text-gray-600">
      <span className="text-red-700">
        <svg width="23" height="12" viewBox="0 0 23 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g id="Isolation_Mode" clipPath="url(#clip0_10077_41937)">
            <path
              id="Vector"
              d="M8.19875 0.75H17.6988C18.0988 0.75 18.4188 1.07 18.4188 1.47V8.65C18.4188 9.05 18.0988 9.37 17.6988 9.37H16.0188C16.0188 8.38 15.2187 7.58 14.2287 7.58C13.2387 7.58 12.4387 8.38 12.4387 9.37H8.18875C7.78875 9.37 7.46875 9.05 7.46875 8.65V1.47C7.46875 1.07 7.79875 0.75 8.18875 0.75H8.19875Z"
              stroke="#E10A0A"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              id="Vector_2"
              d="M1.36 5.17031L3.02 2.42031C3.15 2.20031 3.38 2.07031 3.64 2.07031H7.48V8.66031C7.48 9.06031 7.16 9.38031 6.76 9.38031H6.1C6.03 8.45031 5.26 7.72031 4.32 7.72031C3.38 7.72031 2.61 8.45031 2.54 9.38031H1.97C1.57 9.38031 1.25 9.06031 1.25 8.66031V5.55031C1.25 5.42031 1.29 5.29031 1.36 5.18031V5.17031Z"
              stroke="#E10A0A"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path id="Vector_3" d="M19.7013 4.08984H14.0312" stroke="#E10A0A" strokeLinecap="round" strokeLinejoin="round" />
            <path id="Vector_4" d="M21.6895 6.07812H16.0195" stroke="#E10A0A" strokeLinecap="round" strokeLinejoin="round" />
            <path id="Vector_5" d="M4.77891 3.53906V5.52906H2.87891" stroke="#E10A0A" strokeLinecap="round" strokeLinejoin="round" />
            <path
              id="Vector_6"
              d="M6.11125 9.37891C6.11125 10.3689 5.31125 11.1689 4.32125 11.1689C3.33125 11.1689 2.53125 10.3689 2.53125 9.37891"
              stroke="#E10A0A"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              id="Vector_7"
              d="M16.0214 9.37891C16.0214 10.3689 15.2214 11.1689 14.2314 11.1689C13.2414 11.1689 12.4414 10.3689 12.4414 9.37891"
              stroke="#E10A0A"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <defs>
            <clipPath id="clip0_10077_41937">
              <rect width="21.69" height="11.91" fill="white" transform="translate(0.5)" />
            </clipPath>
          </defs>
        </svg>
      </span>
      <span className="text-[12px] text-gray-600">کالا در انبار موجود و آماده ارسال است.</span>
    </div>
  </div>

  {/* Guarantee */}
  <div className="flex w-full flex-row items-center gap-[10px] rounded-[10px] bg-[#EFFCF5] p-[16px]">
    <span>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 3C9.71429 5 4 5.5 4 5.5V14.07C4 14.07 7.42857 19 12 21C16.5714 19 20 14.07 20 14.07V5.5C19.9886 5.5 14.2857 5 12 3Z"
          stroke="#1CB65D"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M9 11.78L11.1648 14L15.0387 10.0273"
          stroke="#1CB65D"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
    <div className="text-[12px] text-gray-600">ضمانت اصالت و سلامت فیزیکی کالا</div>
  </div>

  {/* Return Policy */}
  <div className="flex w-full flex-row items-center gap-[10px] rounded-[10px] bg-gray-100 p-[16px]">
    <span>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z"
          stroke="#888888"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M12 11V16" stroke="#888888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d="M11.9502 8H12.0502V8.1H11.9502V8Z"
          stroke="#888888"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
    <div className="w-full pl-[8px] text-[12px] text-gray-600">
      <p>امکان برگشت کالا به دلیل انصراف از خرید در دسته بندی گوشی موبایل تنها در صورتی مورد قبول است که پلمپ کالا باز نشده باشد.</p>
    </div>
  </div>
</div>





);

const Table = () => (

<div className="flex  flex-col items-center justify-center pb-[50px] font-mainEn   mx-[70px]">
  {/* Section Title */}
  <div className="flex w-full flex-row items-center gap-[10px] ">
    <span className="text-root text-body1-fa border-r-2 border-primary-normal pr-2 text-text-normal">
      مشخصات فنی
    </span>
  </div>

  {/* Group 1: مشخصات بدنه موبایل */}
  <div className="h-full w-full flex-col items-center block  mx-[100px]">
    <div className="mt-[20px] flex w-full justify-start px-[10px]">
      <div className="flex min-w-[300px] justify-center">مشخصات بدنه موبایل</div>
    </div>

    <div className="flex h-full w-full flex-row items-center divide-x-reverse border-b  border-b-[#e5e7eb] border-t border-t-[#e5e7eb] bg-gray-100 text-gray-700">
      <div className="flex min-w-[300px] justify-center py-[10px] pr-[10px] text-[14px]">ابعاد</div>
      <div className="flex flex-1 flex-col items-start gap-[5px] bg-white px-[20px] py-[10px] text-[14px]">
        <div className="flex justify-center">164.4 × 77.9 × 7.9 میلی‌متر</div>
      </div>
    </div>

    <div className="flex h-full w-full flex-row items-center divide-x-reverse border-b border-b-[#e5e7eb]  bg-gray-100 text-gray-700">
      <div className="flex min-w-[300px] justify-center py-[10px] pr-[10px] text-[14px]">وزن</div>
      <div className="flex flex-1 flex-col items-start gap-[5px] bg-white px-[20px] py-[10px] text-[14px]">
        <div className="flex justify-center">191 گرم</div>
      </div>
    </div>

    <div className="flex h-full w-full flex-row items-center divide-x-reverse border-b  border-b-[#e5e7eb] bg-gray-100 text-gray-700">
      <div className="flex min-w-[300px] justify-center py-[10px] pr-[10px] text-[14px]">تعداد سیم‌کارت</div>
      <div className="flex flex-1 flex-col items-start gap-[5px] bg-white px-[20px] py-[10px] text-[14px]">
        <div className="flex justify-center">دو سیم کارت</div>
      </div>
    </div>

    <div className="flex h-full w-full flex-row items-center divide-x-reverse border-b  border-b-[#e5e7eb]  bg-gray-100 text-gray-700">
      <div className="flex min-w-[300px] justify-center py-[10px] pr-[10px] text-[14px]">جنس بدنه</div>
      <div className="flex flex-1 flex-col items-start gap-[5px] bg-white px-[20px] py-[10px] text-[14px]">
        <div className="flex justify-center">پلاستیک و شیشه</div>
      </div>
    </div>
  </div>

  {/* Hidden Groups */}
  <div className="h-full w-full flex-col items-center hidden">
    {/* Group 2: مشخصات صفحه نمایش موبایل */}
    <div className="mt-[20px] flex w-full justify-start px-[10px]">
      <div className="flex min-w-[300px] justify-center">مشخصات صفحه نمایش موبایل</div>
    </div>

    <div className="flex h-full w-full flex-row items-center divide-x-reverse border-b border-t bg-light_grey text-dark_grey">
      <div className="flex min-w-[300px] justify-center py-[10px] pr-[10px] text-[14px]">سایز صفحه نمایش</div>
      <div className="flex flex-1 flex-col items-start gap-[5px] bg-white px-[20px] py-[10px] text-[14px]">
        <div className="flex justify-center">6.67 اینچ</div>
      </div>
    </div>

    <div className="flex h-full w-full flex-row items-center divide-x-reverse border-b bg-light_grey text-dark_grey">
      <div className="flex min-w-[300px] justify-center py-[10px] pr-[10px] text-[14px]">رزولوشن</div>
      <div className="flex flex-1 flex-col items-start gap-[5px] bg-white px-[20px] py-[10px] text-[14px]">
        <div className="flex justify-center">1080 × 2400 پیکسل</div>
      </div>
    </div>
  </div>

  <div className="h-full w-full flex-col items-center hidden">
    {/* Group 3: مشخصات سخت‌افزاری موبایل */}
    <div className="mt-[20px] flex w-full justify-start px-[10px]">
      <div className="flex min-w-[300px] justify-center">مشخصات سخت‌افزاری موبایل</div>
    </div>

    <div className="flex h-full w-full flex-row items-center divide-x-reverse border-b border-t bg-light_grey text-dark_grey">
      <div className="flex min-w-[300px] justify-center py-[10px] pr-[10px] text-[14px]">چیپست</div>
      <div className="flex flex-1 flex-col items-start gap-[5px] bg-white px-[20px] py-[10px] text-[14px]">
        <div className="flex justify-center">Qualcomm SM6375 Snapdragon 695 5G (6 nm)</div>
      </div>
    </div>

    <div className="flex h-full w-full flex-row items-center divide-x-reverse border-b bg-light_grey text-dark_grey">
      <div className="flex min-w-[300px] justify-center py-[10px] pr-[10px] text-[14px]">پردازنده</div>
      <div className="flex flex-1 flex-col items-start gap-[5px] bg-white px-[20px] py-[10px] text-[14px]">
        <div className="flex justify-center">Octa-core (2×2.2 GHz Kryo 660 Gold & 6×1.7 GHz Kryo 660 Silver)</div>
      </div>
    </div>
  </div>

  <div className="h-full w-full flex-col items-center hidden">
    {/* Group 4: مشخصات دوربین موبایل */}
    <div className="mt-[20px] flex w-full justify-start px-[10px]">
      <div className="flex min-w-[300px] justify-center">مشخصات دوربین موبایل</div>
    </div>

    <div className="flex h-full w-full flex-row items-center divide-x-reverse border-b border-t bg-light_grey text-dark_grey">
      <div className="flex min-w-[300px] justify-center py-[10px] pr-[10px] text-[14px]">دوربین اصلی</div>
      <div className="flex flex-1 flex-col items-start gap-[5px] bg-white px-[20px] py-[10px] text-[14px]">
        <div className="flex justify-center">108 مگاپیکسل + 8 مگاپیکسل + 2 مگاپیکسل</div>
      </div>
    </div>
  </div>

  <div className="h-full w-full flex-col items-center hidden">
    {/* Group 5: مشخصات شبکه و اتصالات موبایل */}
    <div className="mt-[20px] flex w-full justify-start px-[10px]">
      <div className="flex min-w-[300px] justify-center">مشخصات شبکه و اتصالات موبایل</div>
    </div>

    <div className="flex h-full w-full flex-row items-center divide-x-reverse border-b border-t bg-light_grey text-dark_grey">
      <div className="flex min-w-[300px] justify-center py-[10px] pr-[10px] text-[14px]">شبکه‌های ارتباطی</div>
      <div className="flex flex-1 flex-col items-start gap-[5px] bg-white px-[20px] py-[10px] text-[14px]">
        <div className="flex justify-center">2G, 3G, 4G, 5G</div>
      </div>
    </div>
  </div>

  <div className="h-full w-full flex-col items-center hidden">
    {/* Group 6: مشخصات باتری */}
    <div className="mt-[20px] flex w-full justify-start px-[10px]">
      <div className="flex min-w-[300px] justify-center">مشخصات باتری موبایل</div>
    </div>

    <div className="flex h-full w-full flex-row items-center divide-x-reverse border-b border-t bg-light_grey text-dark_grey">
      <div className="flex min-w-[300px] justify-center py-[10px] pr-[10px] text-[14px]">ظرفیت باتری</div>
      <div className="flex flex-1 flex-col items-start gap-[5px] bg-white px-[20px] py-[10px] text-[14px]">
        <div className="flex justify-center">5000 میلی‌آمپر ساعت</div>
      </div>
    </div>
  </div>

  <div className="h-full w-full flex-col items-center hidden">
    {/* Group 7: سایر امکانات موبایل */}
    <div className="mt-[20px] flex w-full justify-start px-[10px]">
      <div className="flex min-w-[300px] justify-center">سایر امکانات موبایل</div>
    </div>

    <div className="flex h-full w-full flex-row items-center divide-x-reverse border-b border-t bg-light_grey text-dark_grey">
      <div className="flex min-w-[300px] justify-center py-[10px] pr-[10px] text-[14px]">سنسورها</div>
      <div className="flex flex-1 flex-col items-start gap-[5px] bg-white px-[20px] py-[10px] text-[14px]">
        <div className="flex justify-center">اثر انگشت (کنار دستگاه)، شتاب‌سنج، ژیروسکوپ، مجاورت، قطب‌نما</div>
      </div>
    </div>
  </div>

  {/* Show More Button */}
  <span className="text-blue mt-[30px] w-full cursor-pointer">
    <div className="flex flex-row items-center gap-[4px]">
      <span> مشاهده بیشتر</span>
      <span className="rotate-90 text-red-600">
        <span className="rotate-180">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 10L8 6L12 10"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
    </div>
  </span>
</div>



)


const ProductReviews = () => {

  const reviews = [
    {
      name: "رحیم زنجانی",
      date: "۲۲ اردیبهشت ۱۴۰۴",
      isBuyer: true,
      stars: 5,
      title:
        "گوشی موبایل سامسونگ مدل Galaxy A16 FG دو سیم کارت ظرفیت 128 گیگابایت و رم 6 گیگابایت – ویتنام",
      comment: "خیلی هم ممنون",
      likes: 0,
      dislikes: 0,
    },
  {
      name: "محمد جواد به فر",
      date: "14 فروردین 1404",
      isBuyer: true,
      stars: 5,
      title:
        "گوشی موبایل سامسونگ مدل Galaxy A16 FG دو سیم کارت ظرفیت 128 گیگابایت و رم 6 گیگابایت - ویتنام",
      comment: "همه چی عالیه",
       likes: 0,
      dislikes: 0,
    },
    {
      name: "محمد جواد به فر",
      date: "14 فروردین 1404",
      isBuyer: true,
      stars: 5,
      title:
        "گوشی موبایل سامسونگ مدل Galaxy A16 FG دو سیم کارت ظرفیت 128 گیگابایت و رم 6 گیگابایت - ویتنام",
      comment: "خیلی راضیمستم",
       likes: 1,
      dislikes: 0,
    },
  ];

  // 
const Star = ({ size = 16, color = "#E10A0A", filled = true }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    xmlns="http://www.w3.org/2000/svg"
    fill={filled ? color : "none"}
    stroke={color}
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M8 1.333l2.09 4.237 4.677.68-3.384 3.3.799 4.653L8 11.94l-4.182 2.197.8-4.654L1.235 6.25l4.676-.68L8 1.333z" />
  </svg>
);



return (

 <div className="flex w-full gap-2 py-6" dir="rtl">
      {/* Right sidebar */}
      <aside className="sticky top-[192px] flex h-fit w-1/4 flex-col gap-4 pl-6  mr-[30px]">
      <span class="text-root text-body1-fa border-r-2 border-red-500 pr-2 text-text-normal text-[#a5a5a5]">دیدگاه‌کاربران</span>
        <p className="text-sm text-[#a5a5a5]">
          گوشی موبایل سامسونگ مدل Galaxy A16 FG دو سیم کارت ظرفیت 128 گیگابایت و رم 6
          گیگابایت – ویتنام
        </p>
        <p className="text-base font-semibold text-dark_grey">
          نظر خود را با دیگران به اشتراک بگذارید.
        </p>
        <div className="flex w-full items-center justify-between">
          <p className="text-sm text-dark_grey">امتیاز کاربران</p>
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} />
            ))}
          </div>
        </div>
        <button className="w-full rounded border border-red-500 px-4 py-2 text-red-500 hover:bg-red-50">
          افزودن دیدگاه
        </button>
      </aside>

      {/* Left review list */}
      <section className="flex w-3/4 flex-col justify-center">
      
        {reviews.map((review, idx) => (
          
          <div
            key={idx}
            className="flex flex-col gap-2 border-b border-gray-200 px-2 py-4"
          >
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.0527 15V13.75C13.0527 11.5409 11.2619 9.75 9.05274 9.75H5.67773C3.4686 9.75 1.67773 11.5409 1.67773 13.75V15" stroke="#A4A4A4" stroke-width="1.5"></path>
    <circle cx="7.47461" cy="4.0625" r="3.0625" stroke="#A4A4A4" stroke-width="1.5"></circle>
</svg>

              <p className="text-sm text-grey-600">{review.name}</p>
              {review.isBuyer && (
                <span className="rounded-md bg-green-100 px-2 py-1 text-sm text-green-700">
                  خریدار
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} />
                ))}
              </div>
              <p className="text-sm text-dark_grey">{review.date}</p>
            </div>

            <p className="text-sm font-semibold text-dark_grey">{review.title}</p>
            <p className="text-sm text-grey-400">{review.comment}</p>

            <div className="flex gap-6 pt-2 text-gray-500">
              <div className="flex items-center gap-1 cursor-pointer">
                <span className="text-sm">{review.likes}</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7.5 17.5h7.5c.692 0 1.283-.417 1.533-1.017l2.517-5.875c.075-.192.117-.392.117-.609V8.33c0-.917-.75-1.667-1.667-1.667H12.242l.792-3.808c.025-.267-.117-.583-.342-.808L11.808.832 6.317 6.324A1.667 1.667 0 0 0 5.833 7.5v8.333c0 .917.75 1.667 1.667 1.667Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div className="flex items-center gap-1 cursor-pointer">
                <span className="text-sm">{review.dislikes}</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.5.5H5c-.692 0-1.283.417-1.533 1.017L.95 7.392A2 2 0 0 0 .833 8v1.667c0 .917.75 1.667 1.667 1.667h5.258l-.792 3.808c-.025.267.117.583.342.808l.883.875 5.492-5.492c.3-.3.483-.717.483-1.175V2.167C13.333 1.25 12.583.5 11.667.5Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>)

}


const ProductQuestions = () => {
  const questions = [
    {
      question: "خرید اعتباری هم دارید؟ A16 و رم ۶ دارید",
      answer: `بله، در حال حاضر می‌توانید تا سقف ۱۰۰ میلیون تومان از دی‌جی لند اقساطی خرید کنید.
        برای بررسی دقیق شرایط و طرح‌های مختلف به آدرس https://dgland.com/installment مراجعه کنید.`,
      likes: 0,
      dislikes: 1,
      date: "۲ روز پیش",
    },
    {
      question: "سلام با آنتن کارت چطور میتونیم خرید کنیم؟",
      answer: "سلام دوست عزیز، در حال حاضر با آنتن کارت قسطی رو قرار داد نداریم.",
      likes: 0,
      dislikes: 0,
      date: "۳ روز پیش",
    },
  ];

  return (
 <div className="lg:flex hidden w-full flex-col items-center py-6" dir="rtl">
      <div className="mr-[40px] flex w-full justify-between gap-2">
        {/* Sidebar */}
        <div className="sticky top-[192px] flex h-fit w-1/4 flex-col justify-start gap-4 pl-6">
          <div className="mb-4 flex w-full flex-row items-center gap-[10px] text-[16px] font-semibold text-dark_grey">
            <span className="border-r-2 border-primary-normal pr-2 text-text-normal">
              پرسش‌و‌پاسخ
            </span>
          </div>
          <p className="text-sm text-medium_grey">
            گوشی موبایل سامسونگ مدل Galaxy A16 4G دو سیم کارت ظرفیت 128 گیگابایت و رم
            6 گیگابایت - ویتنام
          </p>
          <p className="text-base font-semibold text-dark_grey">
            درباره ی این کالا سوالی دارید ؟ سوال خود را ثبت کنید.
          </p>
            <button className="w-full rounded border border-red-500 px-4 py-2 text-red-500 hover:bg-red-50">
          افزودن دیدگاه
        </button>
        </div>

        {/* Main content */}
        <div className="flex w-3/4 flex-col justify-center">
          {questions.map((q, idx) => (
            <div
              key={idx}
              className="border-b-[1px] border-b-gray-200"
            >
              {/* Question */}
              <p className="my-2 text-base font-semibold text-dark_grey">
                {q.text}
              </p>

              {/* Answer */}
              <div className="flex w-full flex-col gap-4">
                <div className="flex w-full flex-col pr-8">
                    <span className="text-[18px] font-semibold text-dark_grey">
                      {q.question}
                    </span>
                  <div className="flex">
                    
                    <span className="whitespace-nowrap text-[14px] font-semibold text-red-500">
                      پاسخ :
                    </span>
                    <span className="text-[14px] font-semibold text-dark_grey">
                      {q.answer}
                    </span>
                  </div>

                  {/* Feedback */}
                  <div className="my-1 flex items-center gap-4 text-[10px] font-semibold text-dark_grey">
                    <p className="text-[12px] font-semibold text-dark_grey">
                      آیا این پاسخ مفید بود؟
                    </p>

                    {/* Like */}
                    <div className="flex items-center gap-1">
                      <div className="flex items-start text-[14px] leading-none">
                        {q.likes}
                      </div>
                      <div className="mb-1 cursor-pointer">
                        {/* Like SVG */}
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 20 18"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M7.5 17.5H15c.692 0 1.283-.416 1.533-1.016L19.05 10.607A2 2 0 0 0 19.167 10V8.332a1.667 1.667 0 0 0-1.667-1.667h-5.258l.792-3.808A1.5 1.5 0 0 0 12.692 1.707l-.883-.875L6.317 6.324A2 2 0 0 0 5.833 7.5v8.333c0 .917.75 1.667 1.667 1.667ZM.833 7.5h3.333v10H.833v-10Z"
                            fill="#A4A4A4"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Dislike */}
                    <div className="flex items-center gap-1">
                      <div className="flex items-start text-[14px] leading-none">
                        {q.dislikes}
                      </div>
                      <div className="mt-1 cursor-pointer">
                        {/* Dislike SVG */}
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 20 18"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M12.5.5H5A1.667 1.667 0 0 0 3.467 1.517L.95 7.392A2 2 0 0 0 .833 8v1.667c0 .917.75 1.666 1.667 1.666h5.258l-.792 3.809c0 .341.142.658.367.883l.883.875 5.492-5.491a2 2 0 0 0 .583-1.175V2.167A1.667 1.667 0 0 0 12.5.5Zm3.333 0h3.333v10h-3.333V.5Z"
                            fill="#A4A4A4"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* New answer button */}
                <div className="flex w-full gap-2">
                  <p className="my-2 w-fit rounded-md border border-semi_dark p-1 text-xs text-semi_dark hover:cursor-pointer">
                    ثبت پاسخ جدید
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination wrapper placeholder */}
      <div className="flex w-full justify-end">
        <div className="flex w-2/3 justify-center py-[2px]">
          {/* Pagination UI here */}
        </div>
      </div>
    </div>
  );
};


  return (
    <div className="w-full min-h-screen lg:flex hidden flex-col" dir="rtl">
      {/* Top Banner */}
      <Banner />
<nav className="container mx-auto w-full mt-[200px]">
  <div className="Bar flex h-[40px] w-full flex-row items-center gap-[5px] overflow-x-auto border-b border-[#e5e7eb] font-mainFa text-[14px]">
    <div className="flex flex-row items-center gap-[5px]">
      <a href="https://dgland.com" rel="noopener noreferrer" className="text-red-500">
        دی‌جی‌لند
      </a>
      <div>
        <a href="/categories/mobile-phones">/ گوشی موبایل</a>
        <a href="/categories/mobile-phones/samsung">/ گوشی موبایل سامسونگ</a>
        /{" "}
        <span>
          گوشی موبایل سامسونگ مدل Galaxy A16 4G دو سیم کارت ظرفیت 128 گیگابایت و
          رم 6 گیگابایت - ویتنام
        </span>
        
      </div>
    </div>
  </div>
 
</nav>

      {/* Main product content */}
      <main className="container mx-auto flex-1">
       
        <div className="flex ">
          {/* Left: Product Swiper */}
          <div className=" m-[25px] w-[390px] h-[450px]">  <ProductImageSwiper images={productImages} /></div>
        

          {/* Right: Product Details */}
        <div className="flex flex-row"><ProductDetails/>
         
         <div><CarryInfo/></div>
            
            </div>
       
        </div>
      </main>
  <div className="similar">
    <Similars/>
  </div>
{/*didgah-karbaran*/}
<div className="sticky top-[70px] z-10 mt-[20px] flex w-full flex-row justify-center gap-[26px] bg-surface-10 py-[20px]">
  <a className="SpecificationsElement">
    <span className="cursor-pointer text-red-500">مشخصات‌فنی</span>
  </a>
  <div className="block text-medium_grey">|</div>
  <a className="UserCommentsElement">
    <span className="cursor-pointer text-gray-700">دیدگاه کاربران</span>
  </a>
  <div className="block text-medium_grey">|</div>
  <a className="UserQuestionsElement">
    <span className="cursor-pointer text-gray-700">پرسش‌وپاسخ</span>
  </a>
  <div className="hidden text-medium_grey">|</div>
</div>

<div><Table/></div>
<div><ProductReviews/></div>
<div><ProductQuestions/></div> 

<div class="container mx-auto mb-[20px] mt-[16px] flex w-full items-center justify-center gap-[10px] rounded-[10px] bg-gray-200 py-[16px]">
    <span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke="#888888" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
            <path d="M12 11V16" stroke="#888888" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
            <path d="M11.9502 8H12.0502V8.1H11.9502V8Z" stroke="#888888" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
        </svg>
    </span>
    <div class="text-[12px] text-dark_grey">
        هشدار سامانه همتا: در صورت انجام معامله، از فروشنده کد فعالسازی را گرفته و حتما در حضور ایشان، دستگاه را از طریق #7777*، برای سیمکارت خود فعالسازی نمایید. آموزش تصویری در آدرس اینترنتی
        <a rel="noopener noreferrer" target="_blanck" href="https://www.hmti.ir/06">hmti.ir/06</a>
    </div>
</div>

      {/* Buy phone section */}
      <div className="info mt-[50px]">
        <BuyPhoneSection />
      </div>

      {/* Footer */}
      <div className="footer">
        <Footer />
      </div>
    </div>
  );
}