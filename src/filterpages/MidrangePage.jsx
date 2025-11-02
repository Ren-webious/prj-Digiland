

import { Link } from "react-router-dom";
import Banner from "../components/Banner";
import FilterSidebar from "../components/FilterSidebar";
import svg from '../assets/media/moratab.svg';
import pic1 from '../assets/media/page2mobo1.jpeg';
import pic2 from '../assets/media/little.webp';
import pic3 from '../assets/media/model2.jpeg';
import pic4 from '../assets/media/model3.jpeg';
import pic5 from '../assets/media/model4.jpeg';
import pic6 from '../assets/media/model5.jpeg';
import pic7 from '../assets/media/model6.jpeg';
import pic8 from '../assets/media/model7.jpeg';
import pic9 from '../assets/media/model8.jpeg';
import pic10 from '../assets/media/model9.jpeg';
import pic11 from '../assets/media/model10.jpeg';
import pic12 from '../assets/media/model11.png';
import BuyPhoneSection from "../components/BuyPhoneSection";
import Footer from "../components/Footer";

const products = [
  {
    id: 1,
    name: "گوشی موبایل شیائومی مدل Redmi Note 13 4G دو سیمکارت با ظرفیت 256 گیگابایت و رم 8 گیگابایت-گلوبال",
    image: pic1,
    price: "12,140,000",
    colors: ["black" ,"yellow"], 
  },

    {
    id: 2,
    name: "گوشی موبایل شیائومی مدل Redmi Note 13 4G دو سیمکارت با ظرفیت 256 گیگابایت و رم 8 گیگابایت-گلوبال",
    image: pic2,
    price: "12,140,000",
    colors: ["red","blue"],
  },
      {
    id: 3,
    name: "گوشی موبایل شیائومی مدل Redmi Note 13 4G دو سیمکارت با ظرفیت 256 گیگابایت و رم 8 گیگابایت-گلوبال",
    image: pic3,
    price: "12,140,000",
    colors: ["red"],
  },
      {
    id: 4,
    name: "گوشی موبایل شیائومی مدل Redmi Note 13 4G دو سیمکارت با ظرفیت 256 گیگابایت و رم 8 گیگابایت-گلوبال",
    image: pic4,
    price: "12,140,000",
    colors: ["red"],
  },
      {
    id: 5,
    name: "گوشی موبایل شیائومی مدل Redmi Note 13 4G دو سیمکارت با ظرفیت 256 گیگابایت و رم 8 گیگابایت-گلوبال",
    image: pic5,
    price: "12,140,000",
    colors: ["red"],
  },
      {
    id: 6,
    name: "گوشی موبایل شیائومی مدل Redmi Note 13 4G دو سیمکارت با ظرفیت 256 گیگابایت و رم 8 گیگابایت-گلوبال",
    image: pic6,
    price: "12,140,000",
    colors: ["red"],
  },
      {
    id: 7,
    name: "گوشی موبایل شیائومی مدل Redmi Note 13 4G دو سیمکارت با ظرفیت 256 گیگابایت و رم 8 گیگابایت-گلوبال",
    image: pic7,
    price: "12,140,000",
    colors: ["red"],
  },

        {
    id: 8,
    name: "گوشی موبایل شیائومی مدل Redmi Note 13 4G دو سیمکارت با ظرفیت 256 گیگابایت و رم 8 گیگابایت-گلوبال",
    image: pic8,
    price: "12,140,000",
    colors: ["red"],
  },

          {
    id: 9,
    name: "گوشی موبایل شیائومی مدل Redmi Note 13 4G دو سیمکارت با ظرفیت 256 گیگابایت و رم 8 گیگابایت-گلوبال",
    image: pic9,
    price: "12,140,000",
    colors: ["red"],
  },

          {
    id: 10,
    name: "گوشی موبایل شیائومی مدل Redmi Note 13 4G دو سیمکارت با ظرفیت 256 گیگابایت و رم 8 گیگابایت-گلوبال",
    image: pic10,
    price: "12,140,000",
    colors: ["red"],
  },

          {
    id: 11,
    name: "گوشی موبایل شیائومی مدل Redmi Note 13 4G دو سیمکارت با ظرفیت 256 گیگابایت و رم 8 گیگابایت-گلوبال",
    image: pic11,
    price: "12,140,000",
    colors: ["red"],
  },

          {
    id: 12,
    name: "گوشی موبایل شیائومی مدل Redmi Note 13 4G دو سیمکارت با ظرفیت 256 گیگابایت و رم 8 گیگابایت-گلوبال",
    image: pic12,
    price: "12,140,000",
    colors: ["red"],
  },


 
];

const SortSection = () => (
  <div className="lg:flex w-full flex-row items-center justify-between px-[15px] hidden  " dir="rtl">
    <div className="flex flex-row items-center gap-[30px] text-[12px] lg:text-[14px]">
      <div className="flex flex-row items-center gap-[5px]">
        <span>
          <img src={svg} alt="مرتب‌سازی" />
        </span>
        <span>مرتب سازی بر اساس:</span>
      </div>
      <div className="hidden flex-row items-center gap-[12px] lg:flex">
        {['پربازدیدترین', 'بیشترین قیمت', 'کمترین قیمت', 'جدیدترین ها', 'پرفروش ترین'].map((label, idx) => (
          <span
            key={idx}
            className={`select-none text-[12px] cursor-pointer ${idx === 0 ? 'text-[#e10a0a]' : 'text-text-normal'}`}
          >
            {label}
          </span>
        ))}
      </div>
      <div className="relative flex flex-row items-center lg:hidden visible">
        <div className="flex cursor-pointer flex-row items-center gap-[5px] truncate rounded-[8px] border bg-white px-[10px] py-[8px] text-[red]">
          پربازدیدترین
          <span className="-rotate-90 text-[red]">
            <img src={svg} alt="" />
          </span>
        </div>
        <div className="absolute z-10 flex w-[150px] flex-col items-start overflow-hidden rounded-[8px] bg-white px-[10px] duration-300 h-0">
          {['پربازدیدترین', 'بیشترین قیمت', 'کمترین قیمت', 'جدیدترین ها', 'پرفروش ترین'].map((label, idx) => (
            <span
              key={idx}
              className={`select-none text-[12px] cursor-pointer ${idx === 0 ? 'text-red-500' : 'text-gray-500'}`}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
    <div className="mt-[10px] flex flex-row justify-end gap-[5px] px-[10px] text-[14px] font-semibold text-[#545454]">
      <span>{products.length}</span>
      <span>کالا</span>
    </div>
  </div>
);

const ProductCard = ({ product }) => (
  <div className="group relative flex h-[375px] w-full max-w-[220px] flex-col items-center justify-between rounded-[5px] bg-white duration-300 hover:shadow-xl">
    <div className="relative mt-[31px] flex h-[390px] w-full flex-col items-center gap-[14px]">
      <div className="shake relative flex h-[171px] w-[171px]">
        <img
          className="item-img absolute inset-0 h-full w-full bg-transparent"
          src={product.image}
          alt={product.name}
        />
      </div>
      <div className="flex h-[23px] flex-row items-center gap-[2.5px] rounded-[8px] bg-[#f6f5f5] px-[10px]">
        {product.colors.map((color, i) => (
          <div
            key={i}
            className="h-[10px] w-[10px] rounded-full border"
            style={{ backgroundColor: color }}
          ></div>
        ))}
      </div>
      <div className="line-clamp-4 h-[85px] w-full px-[10px] font-mainEn text-[14px] font-medium">
        {product.name}
      </div>
    </div>
    <div className="flex w-full items-center justify-between gap-[4px] px-[14px] pb-[10px]">
      <div className="flex rounded-full bg-red-primary p-1 text-[12px] font-bold text-white invisible">0 %</div>
      <div className="flex flex-col items-end gap-1 leading-none">
        <div className="flex flex-row items-center gap-[5px] text-[20px] font-bold text-[#e10a0a]">
          {product.price}
          <span className="text-[11px]">تومان</span>
        </div>
      </div>
    </div>
  </div>
);

const ProductGrid = () => (
  <div className="lg:w-[900px] my-5 grid h-full grid-cols-2  gap-[6px]  rounded-[10px] bg-[#f6f5f5] px-[5px] py-[5px] duration-300 lg:grid-cols-4 justify-items-center">
    {products.map((product) => (
      <div key={product.id} className="child flex justify-center h-[350px] ">
       <Link to={`/midrange/${product.id}`} state={{ product }}>
          <ProductCard product={product} />
        </Link>
      </div>
    ))}
  </div>
);

 function MidrangePage() {


  return ( 

  <div className=" w-full min-h-screen lg:flex flex-col  hidden" dir='rtl'>
 <div>
    <Banner/>
 </div>

      <div className="flex gap-[20px] mt-[200px]">
        {/* Sidebar */}
        <FilterSidebar />
        <div className="flex-1">
          <SortSection />
          <ProductGrid />
        </div>
        {/* Main content */}
        <div className="flex">
          <div className="All">


            
          
            {/* other midrange-page-components  here */}
          </div>

       

        </div>
      </div>
         <div className="info mt-[100px]">
<BuyPhoneSection/>
          </div>

          <div className="footer">
<Footer/>
          </div>
    </div>
  )
  
  
};

export default MidrangePage;