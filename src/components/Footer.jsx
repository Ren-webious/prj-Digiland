
import Logo from "../assets/media/digifooter.svg";
import FooterOne from "../assets/media/footer1.png";
import FooterTwo from "../assets/media/footer2.webp";
const Footer = () => {
  return (
    <div className="hidden sm:hidden lg:flex w-full visible"  dir="rtl">
      <div className="flex w-full flex-col items-center border border-gray-200 pt-4">
        <div className="container mx-auto flex flex-col justify-around gap-5 px-2">
          <div>
            <img
              src={Logo}
              alt="dgland main logo"
              width="148"
              height="35"
              loading="lazy"
            />
          </div>

          <div className="flex w-full justify-between flex-wrap gap-4 text-xs font-medium text-gray-500">
            {/* About */}
            <div className="flex flex-col gap-2">
              <p className="mb-2 text-sm font-bold">درباره‌ی دی‌جی‌لند</p>
              <a href="/contact-us">تماس با ما</a>
              <a href="/about-us">درباره‌ی ما</a>
              <a href="/mag">مجله‌ی دی‌جی‌لند</a>
              <a href="/stores">شعب</a>
              <a href="/terms-and-conditions">شرایط و قوانین</a>
              <a href="/installment">خرید اقساطی</a>
              <a href="https://career.dgland.com/">فرصت های شغلی</a>
            </div>

            {/* Customer Service */}
            <div className="flex flex-col gap-2">
              <p className="mb-2 text-sm font-bold">خدمات مشتریان</p>
              <a href="/faq">پرسش‌های متداول</a>
              <a href="/purchase-guide">راهنمای خرید</a>
              <a href="/return-back-product">شرایط بازگشت کالا</a>
              <a href="/complaint">ثبت شکایات</a>
              <a href="/privacy">حریم خصوصی</a>
            </div>

            {/* Categories */}
            <div className="flex flex-col gap-2">
              <p className="mb-2 text-sm font-bold">دسته‌بندی‌های پربازدید</p>
              <a href="/categories/mobile-phones">گوشی موبایل</a>
              <a href="/categories/laptop">لپتاپ</a>
              <a href="/categories/headphone">هدفون و هندزفری</a>
              <a href="/categories/speaker">اسپیکر و بلندگو</a>
              <a href="/categories/smart-watch">ساعت هوشمند</a>
              <a href="/categories/storage">تجهیزات ذخیره سازی</a>
              <a href="/categories/powerbank">شارژر و پاوربانک</a>
            </div>

            {/* Contact Hours and Info */}
            <div className="flex flex-col gap-2">
              <p className="mb-2 text-sm font-bold">ساعت پاسخگویی</p>
              <p>۷ روز هفته از ساعت ۹ الی ۲۰</p>

              <div className="flex flex-col gap-2">
                <a className="flex items-center gap-1" href="tel:02141016">
                  📞
                  <div className="flex flex-col">
                    <span className="font-bold">تلفن امور مشتریان</span>
                    <span className="font-bold">۰۲۱-41016</span>
                  </div>
                </a>
                <a className="flex items-center gap-1" href="mailto:info@dgland.com">
                  📧
                  <div className="flex flex-col items-start">
                    <span className="font-bold">روابط عمومی</span>
                    <span className="font-bold">info@dgland.com</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex flex-col gap-3">
              <p className="text-sm font-bold">ما را دنبال کنید</p>
              <div className="flex gap-5">
                <a href="https://www.instagram.com/dglandcom/" title="Instagram" target="_blank" rel="noreferrer">📸</a>
                <a href="https://t.me/dglandstores" title="Telegram" target="_blank" rel="noreferrer">📲</a>
                <a href="https://www.linkedin.com/company/dg-land/" title="LinkedIn" target="_blank" rel="noreferrer">💼</a>
                <a href="https://www.aparat.com/dglandcom" title="Aparat" target="_blank" rel="noreferrer">🎥</a>
              </div>
            </div>
          </div>
        </div>

        {/* Description & Badges */}
        <div className="container mx-auto my-4 flex flex-row items-center gap-10 px-2">
          <div className="flex flex-col items-start gap-2">
            <div className="flex gap-1">
              <span className="text-gray-600">فروشگاه اینترنتی</span>
              <span className="text-red-600">دی‌جی‌لند</span>
            </div>
            <p className="text-justify text-[11px] text-gray-500">
              فروشگاه اینترنتی دی‌جی‌لند به طور رسمی در فروردین ماه ۹۹ تأسیس شد. هدف این فروشگاه خدمت‌رسانی و تامین جدیدترین مدل‌ها از معتبرترین برند‌های کالای دیجیتال، لوازم خانگی و سرگرمی است.
            </p>
          </div>
          <div className="flex gap-5">
            <a href="#">
              <img src={FooterOne} alt="badge1" className="w-[80px] h-[80px]" />
            </a>
            <img src={FooterTwo} alt="badge2" className="w-[80px] h-[80px] object-contain" />
          </div>
        </div>

        {/* Copyright */}
        <div className="w-full border border-gray-200 px-2">
          <div className="container mx-auto flex justify-between py-2 text-xs text-gray-600">
            <div>© کلیه حقوق این وب‌سایت متعلق به دی‌جی‌لند است.</div>
            <div dir="ltr">© Copyright 2022 Dgland.com</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
