import React from 'react';
import MobOpic1 from '../../assets/media/larry.png';
import MobOpic2 from '../../assets/media/footermobo2.png';
import MobOpic3 from '../../assets/media/footermobo3.png';
import MobOpic4 from '../../assets/media/footermobo5.png';
import FooterOne from "../../assets/media/footer1.png";
import FooterTwo from "../../assets/media/footer2.webp";
import Linkedin from '../../assets/media/linkedin.png';
import inestagram from '../../assets/media/instagram.png';

const ContactInfo = () => {
  return (
    <div className="container mx-auto flex w-full flex-col items-center gap-[20px] p-[10px] font-medium  border-gray-200 border-t mb-15 lg:hidden">
   
      <div className="flex w-full flex-col flex-wrap items-center gap-[10px] font-medium ">
        <div className="flex gap-1">
          <div className="font-medium text-red-600">همراه شما هستیم. </div>
          <div className="text-semi_dark">با ما در ارتباط باشید...</div>
        </div>
        <div className="font-light text-text-40">
          <p>شنبه تا چهارشنبه ۹ الی ۱۷ و پنج‌شنبه‌ها ۹ الی ۱۳</p>
        </div>
      </div>

      <div className="flex gap-2 text-[12px] font-medium text-[#97999c]">
        <a 
          className="flex items-center gap-1" 
          href="tel:021-41016"
        >
          <svg 
            width="25" 
            height="25" 
            viewBox="0 0 31 33" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              d="M3.81738 12.2475C3.81738 6.54254 8.86556 1.91504 15.0891 1.91504" 
              stroke="#E10A0A" 
              strokeWidth="2" 
              strokeMiterlimit="10"
            />
            <path 
              d="M5.69656 22.1614C5.69656 22.9107 5.14633 23.5188 4.46838 23.5188H4.27678C3.34828 23.5188 1 21.0755 1 19.8973V15.8686C1 14.6958 3.34828 12.2471 4.27678 12.2471H4.46838C5.14633 12.2471 5.69656 12.8552 5.69656 13.6045V22.1614V22.1614Z" 
              stroke="#E10A0A" 
              strokeWidth="2" 
              strokeMiterlimit="10"
            />
            <path 
              d="M25.4223 12.2475C25.4223 6.54254 20.7948 1.91504 15.0898 1.91504" 
              stroke="#E10A0A" 
              strokeWidth="2" 
              strokeMiterlimit="10"
            />
            <path 
              d="M24.4824 22.5801C23.4116 25.6833 20.9696 28.126 17.9072 29.1553" 
              stroke="#E10A0A" 
              strokeWidth="2" 
              strokeMiterlimit="10"
            />
            <path 
              d="M16.0267 31.0336H13.2145C12.1726 31.0336 11.333 30.1903 11.333 29.155C11.333 28.1147 12.1777 27.2764 13.2145 27.2764H16.0267C17.0686 27.2764 17.9082 28.1197 17.9082 29.155C17.9082 30.1903 17.0635 31.0336 16.0267 31.0336Z" 
              stroke="#E10A0A" 
              strokeWidth="2" 
              strokeMiterlimit="10"
            />
            <path 
              d="M23.543 22.1614C23.543 22.9107 24.2032 23.5188 25.0168 23.5188H25.2467C26.3609 23.5188 29.1788 21.0755 29.1788 19.8973V15.8686C29.1788 14.6958 26.3609 12.2471 25.2467 12.2471H25.0168C24.2032 12.2471 23.543 12.8552 23.543 13.6045V22.1614Z" 
              stroke="#E10A0A" 
              strokeWidth="2" 
              strokeMiterlimit="10"
            />
          </svg>
          <div className="flex flex-col">
            <div className="font-bold text-text-30">تلفن امور مشتریان</div>
            <span className="font-bold text-text-40">021-41016</span>
          </div>
        </a>

        <a 
          className="flex items-center gap-1" 
          href="mailto:info@dgland.com"
        >
          <svg 
            width="25" 
            height="25" 
            viewBox="0 0 28 28" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              d="M13.9997 18.6654C16.577 18.6654 18.6663 16.576 18.6663 13.9987C18.6663 11.4214 16.577 9.33203 13.9997 9.33203C11.4223 9.33203 9.33301 11.4214 9.33301 13.9987C9.33301 16.576 11.4223 18.6654 13.9997 18.6654Z" 
              stroke="#E10A0A" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
            <path 
              d="M18.6664 9.33521V15.1685C18.6664 16.0968 19.0351 16.987 19.6915 17.6434C20.3479 18.2998 21.2381 18.6685 22.1664 18.6685C23.0946 18.6685 23.9849 18.2998 24.6412 17.6434C25.2976 16.987 25.6664 16.0968 25.6664 15.1685V14.0019C25.6662 11.3687 24.7753 8.8131 23.1385 6.7505C21.5017 4.6879 19.2153 3.23964 16.6511 2.64123C14.0869 2.04281 11.3956 2.32943 9.01493 3.45448C6.63424 4.57952 4.70415 6.47683 3.53849 8.83789C2.37282 11.199 2.04015 13.8849 2.59455 16.459C3.14895 19.0331 4.55782 21.344 6.59209 23.0159C8.62635 24.6877 11.1664 25.6223 13.7991 25.6676C16.4318 25.7128 19.0025 24.8662 21.093 23.2652" 
              stroke="#E10A0A" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
          <div className="flex flex-col items-start">
            <div className="font-bold text-text-30">روابط عمومی</div>
            <span className="font-bold text-text-40">Info@dgland.com</span>
          </div>
        </a>
      </div>

      <div className="container mx-auto mt-[26px] flex w-full flex-wrap justify-around gap-[18px]">
        <div className='h-[60px] w-[48px]'>
        <img 
          alt="" 
          loading="lazy" 
          width="60" 
          height="10" 
          decoding="async" 
          style={{color: 'transparent'}} 
          src={MobOpic1}
        />
        </div>
        <div className='h-[60px] w-[48px]'>
        <img 
          alt="" 
          loading="lazy" 
          width="60" 
          height="60"
          decoding="async" 
          style={{color: 'transparent'}} 
          src={MobOpic2}
        />
        </div>
         
        <div className='h-[60px] w-[48px]'>
        <img 
          alt="" 
          loading="lazy" 
          width="60" 
          height="60"
          decoding="async" 
          style={{color: 'transparent'}} 
          src={MobOpic3}
        />
        </div>

        <div className='h-[60px] w-[48px]'>
        <img 
          alt="" 
          loading="lazy" 
           width="70" 
          height="60"
          decoding="async" 
          style={{color: 'transparent'}} 
          src={MobOpic4}
        />
        </div>
     
      
      </div>
      <div>
  <div className="flex gap-[6px]" dir='rtl'>
    <span className="text-dark-500">فروشگاه اینترنتی</span>
    <span className="text-red-600">دی‌جی‌لند</span>
  </div>
  <div className="text-justify text-[11px] text-gray-500" dir='rtl'>
    فروشگاه اینترنتی دی‌جی‌لند به طور رسمی در فروردین ماه ۹۹ با توجه به رشد روزافزون خدمات اینترنتی و دنیای تکنولوژی در
    جهان امروز و نیاز به کالاهای دیجیتال تاسیس شد. هدف این فروشگاه اینترنتی خدمت‌رسانی و تامین جدیدترین مدل‌ها از
    معتبرترین برند‌های کالای دیجیتال ، لوازم خانگی و سرگرمی است.
  </div>
</div>

<div className="flex w-full flex-row justify-center gap-[20px] px-[10px]">
  <div className="relative">
    <a
      referrerPolicy="origin"
      target="_blank"
    >
      <img
        referrerPolicy="origin"
        src={FooterOne}
        alt=""
        style={{ cursor: "pointer", width: "80px", height: "80px" }}
      />
    </a>
  </div>
  <div>
    <img
      referrerPolicy="origin"
      
      style={{
        cursor: "pointer",
        width: "80px",
        height: "80px",
        objectFit: "contain",
      }}
      alt="samandehi"
      src={FooterTwo}
    />
  </div>
</div>

<div className="mt-[23px] w-full border-t border-t-[#f2f3f5] px-[10px] pt-[10px] " dir='rtl'>
  <div className="container mx-auto flex w-full items-center justify-between">
    <div className="flex flex-col items-start text-[12px] font-light text-gray">
      <div>© کلیه حقوق این وب سایت متعلق به دی‌جی‌لند است.</div>
      <div dir="ltr">© Copyright 2022 Dgland.com</div>
    </div>
    <div className="flex gap-[14px]">
      <img
        alt="logo"
        loading="lazy"
        width="15"
        height="15"
        decoding="async"
        style={{ color: "transparent" }}
        src={Linkedin}
      
      />
      <img
        alt="logo"
        loading="lazy"
        width="15"
        height="15"
        decoding="async"
        style={{ color: "transparent" }}
        src={inestagram}
  
      />
    </div>
  </div>
</div>


    </div>
  );
};

export default ContactInfo;
