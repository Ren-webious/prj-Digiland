// filterpages/MobileProductPage size
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import digland from '../assets/media/digland.svg';
import mobo from '../assets/media/BigA16.webp';
import SmallSwiper from '../filterpages/SmallSwiper'; // Fixed import 
import LstTxt from "../filterpages/LstTxt";
import AkInfo from "../components/mobile_size/AkInfo";
import FoBarr from "../components/mobile_size/foBarr";
import Larry from '../assets/media/larrysmall.svg';
import bimeone from "../assets/media/dgpay.webp";
import bimetwo from "../assets/media/snapp.svg";
import bimefour from "../assets/media/tara.webp";

const reviews = [
    {
      name: "مهدی زنده‌باد لیقوان",
      date: "۱۶ فروردین ۱۴۰۴",
      title:
        "گوشی موبایل سامسونگ مدل Galaxy A06 4G دو سیم کارت ظرفیت 128 گیگابایت و رم 6 گیگابایت",
      comment: "ممنون بابت ارسال به موقع و قیمت به روز شما",
    },
    {
      name: "مهدی رجبیان",
      date: "۱۲ بهمن ۱۴۰۳",
      title:
        "گوشی موبایل سامسونگ مدل Galaxy A06 4G دو سیم کارت ظرفیت 128 گیگابایت و رم 6 گیگابایت",
      comment:
        "سلام بسته‌ بندی عالی، تحویل سریع، سپاسگزارم از مشتری‌مداری شما مهدی رجبیان",
    },
  ];

  const questions = [
    {
      id: 1,
      user: "کاربر دی‌جی‌لند",
      question: "سلام وقت بخیر من یه گوشی شیایومی c75 از شما خرید کرده ام ولی بدون بیمه الآن چطوری میتونم بیمه اش را هم خرید کنم ممنون",
      answer: "سلام وقتتون بخیر، از لینک https://dgland.com/insurance میتوانید برای خرید اقدام فرمایید."
    }
  ];

  function StarRating() {
  return (
    <div className="flex">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className="text-red-600"
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path
            d="M1.55664 6.89127C1.34781 6.69815 1.46125 6.34902 1.74371 6.31553L5.74609 5.84099C5.86122 5.82734 5.96121 5.75481 6.00977 5.64954L7.69792 1.98963C7.81705 1.73134 8.18425 1.73131 8.30339 1.9896L9.99154 5.64959C10.0401 5.75486 10.1394 5.82735 10.2546 5.841L14.2572 6.31553C14.5396 6.34902 14.653 6.69817 14.4442 6.89129L11.4853 9.62778C11.4002 9.70649 11.3622 9.82381 11.3848 9.93752L12.1701 13.8907C12.2255 14.1697 11.9286 14.3855 11.6804 14.2465L8.16352 12.2779C8.06236 12.2213 7.93914 12.2212 7.83798 12.2778L4.32072 14.2466C4.07252 14.3855 3.77529 14.1697 3.83073 13.8908L4.61625 9.93747C4.63884 9.82377 4.60089 9.70653 4.51578 9.62782L1.55664 6.89127Z"
          />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ name, date, title, comment }) {
  return (
    <div className="my-2 flex flex-col items-start gap-3 border-b border-gray-200 px-2 py-3 w-full text-gray-700">
      {/* User info + avatar icon */}
      <div className="flex items-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          fill="none"
          viewBox="0 0 14 15"
        >
          <path
            d="M13.0527 15V13.75C13.0527 11.5409 11.2619 9.75 9.05274 9.75H5.67773C3.4686 9.75 1.67773 11.5409 1.67773 13.75V15"
            stroke="#A4A4A4"
            strokeWidth="1.5"
          ></path>
          <circle
            cx="7.47461"
            cy="4.0625"
            r="3.0625"
            stroke="#A4A4A4"
            strokeWidth="1.5"
          ></circle>
        </svg>
        <p className="text-sm">{name}</p>
      </div>

      {/* Rating + date */}
      <div className="flex items-center gap-2">
        <StarRating />
        <p className="text-sm text-gray-600">{date}</p>
      </div>

      {/* Review content */}
      <p className="text-[15px] font-semibold">{title}</p>
      <p className="text-[13px] leading-relaxed">{comment}</p>

      {/* Action icons */}
      <div className="mt-2 flex gap-4 items-center">
        {/* Upvote */}
        <div className="flex items-center gap-1">
          <p className="text-xs">0</p>
          <svg
            width="18"
            height="18"
            viewBox="0 0 20 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.50004 17.4987H15C15.6917 17.4987 16.2834 17.082 16.5334 16.482L19.05 10.607C19.125 10.4154 19.1667 10.2154 19.1667 9.9987V8.33203C19.1667 7.41536 18.4167 6.66536 17.5 6.66536H12.2417L13.0334 2.85703L13.0584 2.59036C13.0584 2.2487 12.9167 1.93203 12.6917 1.70703L11.8084 0.832031L6.31671 6.3237C6.01671 6.6237 5.83337 7.04036 5.83337 7.4987V15.832C5.83337 16.7487 6.58337 17.4987 7.50004 17.4987ZM7.50004 7.4987L11.1167 3.88203L10 8.33203H17.5V9.9987L15 15.832H7.50004V7.4987ZM0.833374 7.4987H4.16671V17.4987H0.833374V7.4987Z"
              fill="#A4A4A4"
            ></path>
          </svg>
        </div>

        {/* Downvote */}
        <div className="flex items-center gap-1">
          <p className="text-xs">0</p>
          <svg
            width="18"
            height="18"
            viewBox="0 0 20 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12.5 0.5H4.99998C4.30831 0.5 3.71665 0.916666 3.46665 1.51667L0.94998 7.39167C0.87498 7.58333 0.833313 7.78333 0.833313 8V9.66667C0.833313 10.5833 1.58331 11.3333 2.49998 11.3333H7.75831L6.96665 15.1417L6.94165 15.4083C6.94165 15.75 7.08331 16.0667 7.30831 16.2917L8.19165 17.1667L13.6833 11.675C13.9833 11.375 14.1666 10.9583 14.1666 10.5V2.16667C14.1666 1.25 13.4166 0.5 12.5 0.5ZM12.5 10.5L8.88331 14.1167L9.99998 9.66667H2.49998V8L4.99998 2.16667H12.5V10.5ZM15.8333 0.5H19.1666V10.5H15.8333V0.5Z"
              fill="#A4A4A4"
            ></path>
          </svg>
        </div>

        {/* Reply icon */}
        <svg
          width="18"
          height="18"
          viewBox="0 0 13 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.29996 1.9987L6.63329 3.66536H11V8.66536H8.19996L7.86663 6.9987H1.83329V1.9987H6.29996ZM7.66663 0.332031H0.166626V14.4987H1.83329V8.66536H6.49996L6.83329 10.332H12.6666V1.9987H7.99996L7.66663 0.332031Z"
            fill="#A4A4A4"
          ></path>
        </svg>
      </div>
    </div>
  );
}


function QuestionAnswer({ question, answer, userName }) {
  const [helpfulCount, setHelpfulCount] = useState(0);
  const [notHelpfulCount, setNotHelpfulCount] = useState(0);

  return (
    <div className="border-b-[1px] border-b-gray-200">
      <div className="my-2 flex flex-col items-start gap-4 px-2 pb-4">
        <div className="flex items-center gap-2">
          <svg
            width="20"
            height="20"
            viewBox="0 0 14 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13.0527 15V13.75C13.0527 11.5409 11.2619 9.75 9.05274 9.75H5.67773C3.4686 9.75 1.67773 11.5409 1.67773 13.75V15"
              stroke="#A4A4A4"
              strokeWidth="1.5"
            ></path>
            <circle
              cx="7.47461"
              cy="4.0625"
              r="3.0625"
              stroke="#A4A4A4"
              strokeWidth="1.5"
            ></circle>
          </svg>
          <p className="text-[15px] font-semibold text-dark_grey">
            {question}
          </p>
        </div>
      </div>
      <div className="flex w-full flex-col gap-4">
        <div className="flex w-full flex-col pr-8">
          <div className="flex">
            <span className="whitespace-nowrap text-[14px] font-semibold text-red-500">
              پاسخ :
            </span>
            <span className="text-[14px] font-semibold text-dark_grey">
              {answer}
            </span>
          </div>
          <div className="my-1 flex items-center gap-4 text-[10px] font-semibold text-dark_grey">
            <p className="text-[12px] font-semibold text-dark_grey">آیا این پاسخ مفید بود؟</p>
            <div className="flex items-center justify-center gap-1">
              <div className="flex items-center gap-1">
                <div className="flex items-start text-[14px] leading-none">
                  {helpfulCount}
                </div>
                <div 
                  className="mb-1 cursor-pointer"
                  onClick={() => setHelpfulCount(helpfulCount + 1)}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 20 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7.50004 17.4987H15C15.6917 17.4987 16.2834 17.082 16.5334 16.482L19.05 10.607C19.125 10.4154 19.1667 10.2154 19.1667 9.9987V8.33203C19.1667 7.41536 18.4167 6.66536 17.5 6.66536H12.2417L13.0334 2.85703L13.0584 2.59036C13.0584 2.2487 12.9167 1.93203 12.6917 1.70703L11.8084 0.832031L6.31671 6.3237C6.01671 6.6237 5.83337 7.04036 5.83337 7.4987V15.832C5.83337 16.7487 6.58337 17.4987 7.50004 17.4987ZM7.50004 7.4987L11.1167 3.88203L10 8.33203H17.5V9.9987L15 15.832H7.50004V7.4987ZM0.833374 7.4987H4.16671V17.4987H0.833374V7.4987Z"
                      fill="#A4A4A4"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-1">
              <div className="flex items-center gap-1">
                <div className="flex items-start text-[14px] leading-none">
                  {notHelpfulCount}
                </div>
                <div 
                  className="mt-1 cursor-pointer"
                  onClick={() => setNotHelpfulCount(notHelpfulCount + 1)}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 20 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12.5 0.5H4.99998C4.30831 0.5 3.71665 0.916666 3.46665 1.51667L0.94998 7.39167C0.87498 7.58333 0.833313 7.78333 0.833313 8V9.66667C0.833313 10.5833 1.58331 11.3333 2.49998 11.3333H7.75831L6.96665 15.1417L6.94165 15.4083C6.94165 15.75 7.08331 16.0667 7.30831 16.2917L8.19165 17.1667L13.6833 11.675C13.9833 11.375 14.1666 10.9583 14.1666 10.5V2.16667C14.1666 1.25 13.4166 0.5 12.5 0.5ZM12.5 10.5L8.88331 14.1167L9.99998 9.66667H2.49998V8L4.99998 2.16667H12.5V10.5ZM15.8333 0.5H19.1666V10.5H15.8333V0.5Z"
                      fill="#A4A4A4"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-full gap-2">
          <p className="my-2 w-fit rounded-md border border-semi_dark p-1 text-xs text-semi_dark hover:cursor-pointer">
            ثبت پاسخ جدید
          </p>
        </div>
      </div>
    </div>
  );
}

export default function MobileProductPage({ productId }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [selectedColor, setSelectedColor] = useState("black");

const [isSpecsOpen, setIsSpecsOpen] = useState(false);
const [isReviewsOpen, setIsReviewsOpen] = useState(false);
const [isQuestionsOpen, setIsQuestionsOpen] = useState(false);
 
  useEffect(() => {
    // Fetch product data based on productId
    const fetchProduct = async () => {
      try {
        // Mock data for demonstration
        const mockData = {
          id: productId,
          title: "گوشی موبایل سامسونگ مدل Galaxy A16 4G دو سیم کارت ظرفیت 128 گیگابایت و رم 6 گیگابایت - ویتنام",
          info: "Samsung Galaxy A16 4G Dual SIM 128/6GB RAM Mobile Phone - Vietnam",
          price: "27,799,000",
          image: mobo,
          brand: "سامسونگ"
        };

        setProduct(mockData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product:", error);
        setLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  if (loading) {
    return <div className="p-6 text-center">در حال بارگذاری...</div>;
  }

  if (!product) {
    return <div className="p-6 text-center">محصول پیدا نشد</div>;
  }

  // productImages array - EXACT SAME PATTERN AS ProductPage
  const productImages = [
    product.image,
    product.image,
    product.image,
    product.image,
    product.image,
    product.image,
    product.image
  ];

  return (
    <div className="flex flex-col items-center scroll-smooth pb-[100px]" dir="rtl">
      {/* Mobile Header */}
      <div className="mb-[10px] w-full bg-white sticky top-0 z-50">
        {/* Advertisement */}
        <div className="h-[45px] overflow-hidden">
          <div className="!block w-full pointer">
            <a href="/installment" id="top-header-66">
              <div className="relative h-[45px] w-full">
                <img
                  alt="instalment"
                  loading="lazy"
                  decoding="async"
                  style={{
                    position: 'absolute',
                    height: '100%',
                    width: '100%',
                    inset: '0px',
                    objectFit: 'cover',
                    color: 'transparent'
                  }}
                  src="https://storage.dgland.dev/api/file/MOBILESECTIONBANNER/MOBILESECTIONBANNER-0a1806fe-2a23-412d-ab34-6e0d3137e5b1.gif"
                />
              </div>
            </a>
          </div>
        </div>
        {/* Advertisement */}

        <div className="relative flex h-[72px] w-full items-center justify-center border-b border-b-gray-200">
          <div className="flex w-full flex-row items-center justify-center gap-[5px]">
            <a href="/">
              <div className="flex items-center">
                <img
                  alt="dgland main logo"
                  loading="lazy"
                  width="148"
                  height="35"
                  decoding="async"
                  data-nimg="1"
                  style={{ color: "transparent" }}
                  src={digland}
                />
              </div>
            </a>
          </div>
          <div className="absolute flex w-full items-center justify-end px-[20px]">
            <button onClick={() => navigate(-1)}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 19L8 12L15 5"
                  stroke="#888888"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="-mt-[5px]"></div>
      <div className="Bar flex h-[50px] w-full flex-row items-center gap-[5px] overflow-x-scroll border-b border-b-gray-200 px-[16px] text-[12px] ultra:text-[14px]">
        <div className="flex flex-row items-center gap-[5px]">
          <a href="https://dgland.com" rel="noopener" className="text-red-500">دی‌جی‌لند</a>
          <div className="truncate">
            <a href="/categories/mobile-phones"> / گوشی موبایل </a>
            <a href={`/categories/mobile-phones/${product.brand}`}>/ گوشی موبایل {product.brand}</a>/
            <span>{product.title}</span>
          </div>
        </div>
      </div>

      {/* Product Content */}
      <div className="flex w-full flex-col items-center mx-6" dir='rtl'>
        <section className="container mx-auto flex w-full flex-col items-start">
          <article className="relative mt-[25px] flex w-full flex-col items-center">
            <div className="flex w-full flex-col items-center p-[5px]" dir="rtl">
              {/* Product Swiper - Directly Integrated */}
              <div className="mx-auto bg-white w-full max-w-[420px] h-[420px] flex flex-col items-center justify-center">
                <Swiper
                  modules={[Pagination]}
                  spaceBetween={20}
                  slidesPerView={1}
                  pagination={{
                    clickable: true,
                    renderBullet: (index, className) =>
                      `<span class="${className} w-[7px] h-[7px] rounded-full inline-block mx-[4px] cursor-pointer"></span>`,
                  }}
                  className="w-full h-full"
                >
                  {productImages.map((src, i) => (
                    <SwiperSlide key={i}>
                      <div className="flex items-center justify-center h-full">
                        <img
                          src={src}
                          alt={`product-${i}`}
                          className="object-contain w-[100%] h-[100%] rounded-xl"
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>

                {/* Pagination dots area */}
                <div className="flex justify-center items-center mt-[30px]">
                  {/* Swiper auto‑renders dots */}
                </div>

                {/* Tailwind color styling overrides via global CSS classes */}
                <style jsx global>{`
                  .swiper-pagination {
                    @apply relative flex justify-center mt-2;
                  }
                  .swiper-pagination-bullet {
                    @apply bg-gray-300 opacity-100 mx-[4px] w-[7px] h-[7px] rounded-full;
                  }
                  .swiper-pagination-bullet-active {
                    @apply bg-red-600;
                  }
                `}</style>
              </div>

              {/* Brand Info */}
              <div className="flex w-full items-center justify-between mt-4">
                <div className="flex flex-row text-[18px] font-normal text-gray-400 mx-4">
                  <span>برند:</span>
                  <a href={`/brands/${product.brand}`}>
                    <div>{product.brand}</div>
                  </a>
                </div>
                <div className="flex flex-row-reverse items-center gap-[16px]">
                  {/* Share Icon */}
                  <span className="cursor-pointer text-gray-400 ml-4">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M15.8743 7.25247C17.6009 7.25247 19.0005 5.85281 19.0005 4.12623C19.0005 2.39966 17.6009 1 15.8743 1C14.1477 1 12.748 2.39966 12.748 4.12623C12.748 5.85281 14.1477 7.25247 15.8743 7.25247Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeMiterlimit="10"
                        strokeLinejoin="round"
                      ></path>
                      <path
                        d="M15.8743 18.878C17.6009 18.878 19.0005 17.4783 19.0005 15.7517C19.0005 14.0252 17.6009 12.6255 15.8743 12.6255C14.1477 12.6255 12.748 14.0252 12.748 15.7517C12.748 17.4783 14.1477 18.878 15.8743 18.878Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeMiterlimit="10"
                        strokeLinejoin="round"
                      ></path>
                      <path
                        d="M4.12623 13.0647C5.85281 13.0647 7.25247 11.6651 7.25247 9.93849C7.25247 8.21192 5.85281 6.81226 4.12623 6.81226C2.39966 6.81226 1 8.21192 1 9.93849C1 11.6651 2.39966 13.0647 4.12623 13.0647Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeMiterlimit="10"
                        strokeLinejoin="round"
                      ></path>
                      <path
                        d="M6.91699 8.53236L13.0388 5.44531"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeMiterlimit="10"
                        strokeLinejoin="round"
                      ></path>
                      <path
                        d="M6.91699 11.5236L13.0388 14.6106"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeMiterlimit="10"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </span>

                  {/* Heart Icon */}
                  <span className="cursor-pointer text-transparent active:text-red-500">
                    <svg width="23" height="20" viewBox="0 0 23 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M11.3861 19C18.1228 15.7916 21.7722 10.8191 21.7722 7.10662C21.7722 3.39418 19.189 1 16.1696 1C13.1502 1 11.3861 3.32633 11.3861 3.32633C11.3861 3.32633 9.62197 1 6.60258 1C3.5832 1 1 3.38934 1 7.10662C1 10.8239 4.64943 15.7916 11.3861 19Z"
                        stroke="#A4A4A4"
                        strokeWidth="1.5"
                        strokeMiterlimit="10"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </span>

                  {/* Bookmark Icon */}
                  <span className="cursor-pointer text-gray-400 hover:text-red-500">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M9.97559 16.3191H18.2593C18.6409 16.3191 18.9506 16.0116 18.9506 15.6318V4.36832C18.9506 3.98897 18.6414 3.68103 18.2593 3.68103H9.97559V16.3191Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeMiterlimit="10"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                      <path
                        d="M9.97506 16.3191H1.69139C1.30978 16.3191 1 16.0116 1 15.6318V4.36832C1 3.98897 1.30928 3.68103 1.69139 3.68103H9.97506V16.3191Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeMiterlimit="10"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeDasharray="4 4"
                      ></path>
                      <path
                        d="M9.97559 1V19"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeMiterlimit="10"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </span>
                </div>
              </div>

              {/* Product Title */}
              <div className="mt-[18px] w-full text-[14px] font-medium ultra:text-[16px] px-4">
                <span>{product.title}</span>
              </div>

              <div className='text-[#a4a4a4] w-full text-[12px] px-4'>
                <span>{product.info}</span>
              </div>

              {/* Product Specifications Section */}
              <div className="flex w-full flex-col gap-4 mt-8 px-4 text-[14px]" dir="rtl">
                {/* Availability + Rating */}
                <div className="flex items-center justify-end gap-4" dir='ltr'>
                  <span className="flex items-center text-green-600 font-medium">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="12" r="9" stroke="#1CB65D" strokeWidth="2" />
                      <path
                        d="M9 12l2 2 4-4"
                        stroke="#1CB65D"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="ml-1">موجود</span>
                  </span>

                  {/* Rating */}
                  <div className="flex items-center gap-1 text-red-600">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="#E10A0A"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                </div>

                {/* Specifications */}
                <ul className="space-y-1 text-gray-600">
                  <li>تعداد سیم کارت: دو سیم کارت</li>
                  <li>فناوری صفحه نمایش: OLED</li>
                  <li>نوع پردازنده: Dimensity Exynos</li>
                  <li>ظرفیت حافظه RAM: ۶ گیگابایت</li>
                  <li>شبکه های ارتباطی: ۴G</li>
                </ul>

                {/* Price */}
                <div className="text-red-600 font-bold text-[20px] mt-2">
                  ۱۵٬۳۹۹٬۰۰۰ <span className="text-[16px] font-normal mr-1">تومان</span>
                </div>

                {/* Color Selector */}
                <div className="flex flex-col gap-1 mt-3" dir="rtl">
                  <span className="text-gray-700 mb-1">رنگ: مشکی</span>
                  <div className="flex items-center gap-3 mt-1">
                    {[
                      { name: "gray", hex: "#555" },
                      { name: "black", hex: "#000" }
                    ].map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`w-8 h-8 rounded-full border-2 
                          ${selectedColor === color.name ? "border-gray-400" : "border-transparent"} 
                          flex items-center justify-center transition-all duration-200`}
                      >
                        <div
                          className="w-6 h-6 rounded-full"
                          style={{ backgroundColor: color.hex }}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Warranty Block */}
                <div className="mt-4 border border-red-500 rounded-xl p-3 text-[14px]">
                  <div className="flex flex-col items-center float-start">
                    <div className="flex items-center gap-2 text-gray-800">
                      <span className="w-4 h-4 rounded-full border-3 border-red-600 flex items-center justify-center">
                        <span className="w-2 h-2 rounded-full"></span>
                      </span>
                      <span>معتبر شرکتی</span>
                    </div>
                    <span className="text-gray-500 text-[13px]">گارانتی ۱۸ ماهه</span>
                  </div>
                </div>

                {/* Installment Purchase Section */}
                <div className="mt-4 border border-gray-200 rounded-xl p-3 bg-white">
                  <h4 className="text-[14px] font-semibold text-gray-700 mb-1">خرید قسطی</h4>
                  <p className="text-[13px] text-gray-600">
                    به اعتبار دی‌جی‌لند بدون ضامن قسطی خرید کن!
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <img
                      src={bimeone}
                      alt="Azki"
                      className="w-8 h-8 rounded-md"
                    />
                    <img
                      src={bimetwo}
                      alt="SnappPay"
                      className="w-8 h-8 rounded-md"
                    />
                    <img
                      src={bimefour}
                      alt="Tara"
                      className="w-8 h-8 rounded-md"
                    />
                  </div>
                </div>
              </div>

              {/* Availability and Related Products Section */}
              <div className="flex flex-col w-full gap-4 mt-8 px-4 text-[14px]" dir="rtl">
                {/* Availability notice */}
                <div className="flex items-center gap-2 p-3 rounded-lg bg-gray-50 border border-gray-200 text-gray-700">
               <img src={Larry} alt="" />
                  <span>کالا در انبار موجود و آماده ارسال است.</span>
                </div>

                {/* Related Products */}
                <div className="border border-gray-200 rounded-xl p-3 bg-white">
                  <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      fill="#E20A0A"
                      viewBox="0 0 24 24"
                    >
                      <path d="M21 16v-2a1 1 0 0 0-1-1h-2v-2a1 1 0 0 0-1-1h-2V8a1 1 0 0 0-1-1H3v10a2 2 0 0 0 2 2h3" />
                      <path d="M16 19a3 3 0 0 0 6 0 3 3 0 0 0-6 0z" />
                    </svg>
                    محصولات مرتبط
                  </h4>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-col text-gray-700">
                      <span>کاور گوشی سامسونگ A16 مستر...</span>
                      <span className="text-red-600 font-bold mt-1">۳۲۹٬۰۰۰ تومان</span>
                    </div>

                    <img
                      src="https://cdn.dgland.dev/cover-a16.png"
                      alt="کاور گوشی سامسونگ A16"
                      className="w-16 h-24 object-contain rounded-md"
                    />
                  </div>
                </div>

                {/* Product Authenticity / Guarantee */}
                <div className="flex items-center gap-2 p-3 rounded-lg bg-[#EBF8EE] text-green-700 font-medium border border-green-300">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="#1CB65D"
                    strokeWidth="1.6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 2l7 4-7 4-7-4 7-4zm0 8v12M5 10v8l7 4 7-4v-8"
                    />
                  </svg>
                  ضمانت اصالت و سلامت فیزیکی کالا
                </div>

                {/* Return policy notice */}
                <div className="flex items-start p-4 rounded-lg bg-gray-50 border border-gray-200 text-gray-600 text-[13px] leading-relaxed">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="#9CA3AF"
                    viewBox="0 0 24 24"
                    className="mt-1 ml-1"
                  >
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm-1-5h2v-6h-2v6zm0-8h2V7h-2v2z" />
                  </svg>
                  <span>
                    امکان برگشت کالا به دلیل انصراف از خرید در دسته بندی گوشی موبایل تنها در صورتی مورد قبول است
                    که پلمپ کالا باز نشده باشد.
                  </span>
                </div>
              </div>

              {/* Small Swiper Component */}
              <div className="w-full mt-10">
                <SmallSwiper />
              </div>

              {/*table*/}
               <div className="flex w-full flex-col items-center pb-5 px-4 mt-4" dir="rtl">
      {/* Header row */}
     <div
    onClick={() => setIsSpecsOpen(!isSpecsOpen)}
    className="flex w-full items-center justify-between cursor-pointer"
  >
        <span className="text-[15px] font-semibold border-r-2 border-red-600 pr-2 text-gray-800">
          مشخصات فنی
        </span>

        {/* Arrow box */}
         <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gray-100 text-red-600 duration-300">
      <span
        className={`transform duration-300 ${
          isSpecsOpen ? "rotate-0" : "rotate-180"
        }`}
      >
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
              ></path>
            </svg>
          </span>
        </div>
      </div>

      {/* Collapsible content */}
       <div
    className={`transition-all duration-300 overflow-hidden ${
      isSpecsOpen ? "max-h-[800px]" : "max-h-0"
    } w-full`}
  >
        <div className="flex flex-col w-full items-center">
          {/* Title */}
          <div className="mt-5 w-full px-2 text-[14px] font-medium text-gray-700">
            مشخصات بدنه موبایل
          </div>

          {/* Each row */}
          <div className="w-full mt-2 border border-gray-200 rounded-lg overflow-hidden">
            {/* Dimensions */}
            <div className="flex w-full flex-row border-b bg-gray-50 text-gray-700">
              <div className="w-[160px] py-2 pr-3 text-[12px]">ابعاد</div>
              <div className="flex-1 bg-white px-3 py-2 text-[14px]">
                164.4 × 77.9 × 7.9 میلی متر
              </div>
            </div>

            {/* Weight */}
            <div className="flex w-full flex-row border-b bg-gray-50 text-gray-700">
              <div className="w-[160px] py-2 pr-3 text-[12px]">وزن</div>
              <div className="flex-1 bg-white px-3 py-2 text-[14px]">200 گرم</div>
            </div>

            {/* SIM count */}
            <div className="flex w-full flex-row border-b bg-gray-50 text-gray-700">
              <div className="w-[160px] py-2 pr-3 text-[12px]">تعداد سیم کارت</div>
              <div className="flex-1 bg-white px-3 py-2 text-[14px]">دو سیم کارت</div>
            </div>

            {/* Body material */}
            <div className="flex w-full flex-row bg-gray-50 text-gray-700">
              <div className="w-[160px] py-2 pr-3 text-[12px]">جنس بدنه</div>
              <div className="flex-1 bg-white px-3 py-2 text-[14px] leading-relaxed">
                پنل جلو از جنس شیشه / پنل پشت از جنس پلاستیک / فریم کناری از جنس پلاستیک
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
       {/*table*/}

{/*ReviewsAccordion*/}
  <div className="flex w-full flex-col items-center pb-5 px-4" dir="rtl">
      {/* Header */}
<div
    onClick={() => setIsReviewsOpen(!isReviewsOpen)}
    className="flex w-full items-center justify-between cursor-pointer"
  >
        <span className="text-[15px] font-semibold border-r-2 border-red-600 pr-2 text-gray-800">
          دیدگاه کاربران
        </span>
        {/* Arrow */}
<div className="flex h-8 w-8 items-center justify-center rounded-md bg-gray-100 text-red-600 duration-300">
      <span
        className={`transform duration-300 ${
          isReviewsOpen ? "rotate-0" : "rotate-180"
        }`}
      >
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
              ></path>
            </svg>
          </span>
        </div>
      </div>

      {/* Collapsible content */}
     <div
    className={`transition-all duration-300 overflow-hidden ${
      isReviewsOpen ? "max-h-[1200px]" : "max-h-0"
    } w-full`}
  >
        <div className="mt-4 flex flex-col gap-2">
          {/* Product title & overall rating */}
          <div className="text-[14px] text-gray-500 leading-relaxed">
            گوشی موبایل سامسونگ مدل Galaxy A06 4G دو سیم کارت ظرفیت 128 گیگابایت و رم 6 گیگابایت
          </div>
          <div className="flex items-center justify-between mt-2 text-gray-700">
            <p className="text-sm">امتیاز کاربران</p>
            <StarRating />
          </div>

          {/* Individual reviews */}
          {reviews.map((r, i) => (
            <ReviewCard key={i} {...r} />
          ))}

          {/* Submit review button */}
          <button className="mt-3 w-full rounded-xl border-2 border-red-500 py-2 text-[15px] font-semibold text-gray-800">
            ثبت دیدگاه
          </button>
        </div>
      </div>
    </div>
{/*ReviewsAccordion*/}

{/*question part*/}
<div className="flex w-full flex-col items-center pb-5 px-4" dir="rtl">
  <div
    onClick={() => setIsQuestionsOpen(!isQuestionsOpen)}
    className="flex w-full items-center justify-between cursor-pointer"
  >
    <span className="text-[15px] font-semibold border-r-2 border-red-600 pr-2 text-gray-800">
      پرسش و پاسخ
    </span>
    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gray-100 text-red-600 duration-300">
      <span
        className={`transform duration-300 ${
          isQuestionsOpen ? "rotate-0" : "rotate-180"
        }`}
      >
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
          ></path>
        </svg>
      </span>
    </div>
  </div>

  <div
    className={`transition-all duration-300 overflow-hidden ${
      isQuestionsOpen ? "max-h-[1200px]" : "max-h-0"
    } w-full`}
  >
    <div className="mt-4 flex flex-col gap-2">
      {/* Product title */}
      <div className="text-[14px] text-gray-500 leading-relaxed">
        گوشی موبایل سامسونگ مدل Galaxy A16 4G دو سیم کارت ظرفیت 128 گیگابایت و رم 6 گیگابایت - ویتنام
      </div>

      {/* Questions list */}
      <div className="mt-3 flex flex-col gap-4">
        {questions.map((q) => (
          <QuestionAnswer
            key={q.id}
            question={q.question}
            answer={q.answer}
            userName={q.user}
          />
        ))}
      </div>

      {/* Ask question button */}
      <button 
        className="mt-3 w-full rounded-xl border-2 border-red-500 py-2 text-[15px] font-semibold text-gray-800"
        onClick={() => setShowQuestionModal(true)}
      >
        پرسش خود را مطرح کنید
      </button>

      
    </div>
  </div>
</div>
{/*question part*/}

{/*WarningBanner */}
  <div className="container mx-auto mb-[20px] mt-[16px] flex w-full items-center justify-center gap-[10px] rounded-[10px] bg-gray-100 py-[16px]">
      <span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z"
            stroke="#888888"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
          <path d="M12 11V16" stroke="#888888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
          <path
            d="M11.9502 8H12.0502V8.1H11.9502V8Z"
            stroke="#888888"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
        </svg>
      </span>
      <div className="text-[12px] text-gray-400">
        هشدار سامانه همتا: در صورت انجام معامله، از فروشنده کد فعالسازی را گرفته و حتما در حضور ایشان، دستگاه را از طریق
        #7777*، برای سیمکارت خود فعالسازی نمایید. آموزش تصویری در آدرس اینترنتی
        <a
          rel="noopener noreferrer"
          target="_blank"
          href="https://www.hmti.ir/06"
          className="text-blue-500 underline hover:text-blue-700"
        >
          hmti.ir/06
        </a>
      </div>
    </div>
{/*WarningBanner */}

            </div>
          </article>
        </section>
      </div>

      <div>
        <LstTxt />
      </div>

      <div>
        <AkInfo />
      </div>

      <div>
        <FoBarr />
      </div>

      {/* Add to Cart Button - Fixed at bottom */}
      <div className="mt-[26px] flex w-full flex-row items-center gap-[16px] px-4 fixed bottom-0 z-[99] scroll-m-2 bg-white h-22 pb-4 pt-2 border-t border-gray-200">
        <button className="h-[44px] w-full rounded-[10px] bg-red-500 text-white">
          افزودن به سبد خرید
        </button>
      </div>
    </div>
  );
}

