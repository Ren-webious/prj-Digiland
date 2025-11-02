import img1 from '../assets/media/dast-1.jpeg'
import img2 from '../assets/media/dast-2.jpeg'
import img3 from '../assets/media/dast-3.jpeg'
import img4 from '../assets/media/dast-4.jpeg'
import img5 from '../assets/media/dast-5.jpeg'
import img6 from '../assets/media/dast-6.jpeg'
import img7 from '../assets/media/dast-7.jpeg'



const categories = [
  {
    title: 'شارژر و پاوربانک',
    image: img1,
  },
  {
    title: 'تجهیزات ذخیره سازی',
    image: img2,
  },
  {
    title: 'ساعت هوشمند',
    image: img3,
  },
  {
    title: 'اسپیکر و بلندگو',
    image: img4,
  },
  {
    title: 'هدفون و هندزفری',
    image: img5,
  },
  {
    title: 'لپتاپ',
    image: img6,
  },
  {
    title: 'گوشی موبایل',
    image: img7,
  },
];

const CategoryBanner = () => {
  return (
    <div className="py-6 px-4 md:px-10">
      <h2 className="text-center text-lg md:text-xl font-bold  mb-4 ">
        دسته‌بندی‌های پربازدید
      </h2>

       <div className="h-[3px] w-[60px] bg-red-600 mx-auto  rounded-full mb-8 "></div>
      <div className="Mainbar flex flex-nowrap   rtl gap-15 overflow-x-auto md:overflow-x-visible scrollbar-hide   lg:justify-between sm:flex sm:flex-row sm:overflow-scroll
      ">
        {categories.map((cat, idx) => (
          <div key={idx} className="flex flex-col items-center  w-[90px] md:w-[110px] cursor-pointer flex-shrink-0 ">
            <div className=" w-[100px] gap-x-3.5 h-[100px] md:w-[130px] md:h-[130px] rounded-full overflow-hidden shadow-md">
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-sm md:text-base text-center mt-2">{cat.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryBanner;
