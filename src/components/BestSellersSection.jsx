import model1 from '../assets/media/model2.jpeg';
import model2 from '../assets/media/model2.jpeg';
import model3 from '../assets/media/model2.jpeg';
import model4 from '../assets/media/model2.jpeg';
import model5 from '../assets/media/model2.jpeg';
import blackPin from '../assets/media/blackpin.svg';
import digibanner from '../assets/media/digibaner.png';

const products = [
  {
    image: model1,
    title:
      'گوشی موبایل شیائومی مدل Redmi Note 13 4G دو سیمکارت با ظرفیت 256 گیگابایت و رم 8 گیگابایت-گلوبال',
    price: '11,799,000',
  },
  {
    image: model2,
    title:
      'گوشی موبایل سامسونگ مدل Galaxy A55 5G دو سیم کارت ظرفیت 256 گیگابایت و رم 8 گیگابایت - ویتنام',
    price: '24,999,000',
  },
  {
    image: model3,
    title:
      'گوشی موبایل سامسونگ مدل Galaxy A35 5G ظرفیت دو سیم کارت 256 گیگابایت و رم 8 گیگابایت - ویتنام',
    price: '21,000,000',
  },
  {
    image: model4,
    title:
      'گوشی موبایل شیائومی مدل Xiaomi Redmi A3 4G دو سیمکارت با ظرفیت 128 گیگابایت و رم 4 گیگابایت',
    price: '6,199,000',
  },
  {
    image: model5,
    title:
      'گوشی موبایل سامسونگ مدل Galaxy A05s 4G دو سیم کارت ظرفیت 64 گیگابایت و رم 4 گیگابایت',
    price: '7,819,000',
  },
];

export default function BestSellersSection() {
  return (
 <div className="mt-[52px] lg:flex min-h-[628px] w-full flex-col items-center bg-[#282828] lg:visible hidden">
  <div className="mt-[26px] flex w-full flex-col items-center justify-center">
    {/* Banner */}
    <div className="container relative mx-auto h-[110px] w-full">
      <img
        src={digibanner}
        alt="best-sells"
        className="absolute left-0 right-0 top-0 bottom-0 h-full w-full object-contain bg-transparent"
      />
    </div>

    {/* Stripes */}
    <div className="relative lg:flex w-full justify-center">
      <div className="absolute top-0 flex w-full flex-col items-center gap-[80px] z-0">
        <div className="h-[32px] w-full bg-black opacity-90"></div>
        <div className="h-[28px] w-full bg-black opacity-80"></div>
        <div className="h-[24px] w-full bg-black opacity-70"></div>
         <div className="h-[24px] w-full bg-black opacity-40"></div>
      </div>

      {/* Products */}
      <div className="container relative z-10 lg:flex w-full items-center justify-center gap-[16px] px-[10px] py-[27px]">
        {products.map((product, idx) => (
          <a href="#" key={idx} rel="noreferrer">
            <section className="group relative flex h-[388px] w-[240px] flex-col items-center justify-between rounded-[21px] border bg-white shadow-sm duration-500 hover:z-50 hover:rotate-6">
              <div className="absolute -mt-[20px]">
                <img src={blackPin} alt="pin" width={36} height={36} />
              </div>

              <article className="relative mt-[31px] flex h-[270px] w-full flex-col items-center gap-[14px]">
                <div className="h-[200px] w-[200px]">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="object-contain w-full h-full duration-300"
                  />
                </div>
                <h4 className="mt-[16px] px-[10px] text-[14px] font-medium text-center line-clamp-2">
                  {product.title}
                </h4>
              </article>

              <article className="flex w-full items-center justify-between px-[14px] pb-[10px]">
                <span className="invisible flex min-h-[34px] min-w-[34px] items-center justify-center rounded-full bg-red-600 p-1 text-[16px] font-semibold text-white">
                  %0
                </span>
                <div className="flex items-center gap-[3px] leading-none">
                  <span className="text-[18px] font-bold text-red-600">
                    {product.price}
                  </span>
                  <span className="text-[12px]">تومان</span>
                </div>
              </article>
            </section>
          </a>
        ))}
      </div>
    </div>
  </div>

  {/* Button */}
  <div className="mt-[5px] pb-[10px]">
    <a href="/best-sells-products">
      <button className="h-[48px] w-[252px] rounded-[12px] border border-red-600 bg-red-600 px-[22px] py-[10px] text-[14px] font-medium text-white">
        مشاهده همه
      </button>
    </a>
  </div>
</div>

  );
}
 