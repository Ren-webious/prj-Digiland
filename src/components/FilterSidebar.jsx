
import { useState } from "react";

const FilterSidebar = () => {
  const [priceOpen, setPriceOpen] = useState(false);
  const [brandOpen, setBrandOpen] = useState(false);
  const [colorOpen, setColorOpen] = useState(false);
  const [simOpen, setSimOpen] = useState(false);
  const [softOpen, setSoftOpen] = useState(false);
  const [typeOpen, setTypeOpen] = useState(false);
  const [ramOpen, setRamOpen] = useState(false);
  const [gbOpen, setGbOpen] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: 10000000, max: 20000000 });

  return (
    <aside className="sticky top-48 w-[250px] rounded-[12px] border border-gray-200 px-4 pb-6 pt-4 shadow-sm bg-white mx-18">
      {/*  filter header */}
      <div className="mb-4 flex items-center justify-between text-[14px] font-semibold text-gray-800 ">
        <span>فیلترها</span>
        <button className="text-red-600 text-[12px]">حذف همه فیلترها</button>
      </div>

      {/* prdct availability*/}
      <div className="mb-4 flex items-center gap-2">
        <input type="checkbox" defaultChecked className="accent-red-600" />
        <label className="text-sm text-gray-700 ">فقط کالاهای موجود</label>
      </div>

      {/* price */}
      <div className="mb-6 border-b border-[#e8eaed]">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => setPriceOpen(!priceOpen)}
        >
          <h3 className="mb-2 text-sm text-black ">قیمت</h3>
          <svg
            width="16"
            height="16"
            className={`${priceOpen ? "rotate-360  text-red-500" : " rotate-180"} transition-transform`}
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
        </div>

        {priceOpen && (
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <input
                type="number"
                value={priceRange.min}
                onChange={(e) => setPriceRange({ ...priceRange, min: +e.target.value })}
                className="w-1/2 rounded border p-1 text-sm"
              />
              <span>تا</span>
              <input
                type="number"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: +e.target.value })}
                className="w-1/2 rounded border p-1 text-sm"
              />
            </div>
            <input
              type="range"
              min="0"
              max="50000000"
              step="1000000"
              value={priceRange.max}
              onChange={(e) => setPriceRange({ ...priceRange, max: +e.target.value })}
              className="w-full accent-red-600"
            />
          </div>
        )}
      </div>

      {/* brand */}
      <div className="mb-6 border-b border-[#e8eaed]">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => setBrandOpen(!brandOpen)}
        >
          <h3 className="mb-2 text-sm  text-black">برند</h3>
          <svg
            width="16"
            height="16"
          className={`${brandOpen ? "rotate-360  text-red-500" : " rotate-180"} transition-transform`}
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
        </div>
        {brandOpen && (
          <div>
            {["سامسونگ", "شیائومی", "Daria"].map((brand) => (
              <label key={brand} className="flex items-center gap-2 text-[12px] text-[#8d8d8d] my-4">
                <input type="checkbox" className="accent-red-600" />
                {brand}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* color */}
   <div className="mb-6 border-b
                                  border-[#e8eaed]">
  <div
    className="flex items-center justify-between cursor-pointer"
    onClick={() => setColorOpen(!colorOpen)}
  >
    <h3 className="mb-2 text-sm text-black">رنگ</h3>
    <svg
      width="16"
      height="16"
      className={`${colorOpen ? "rotate-360  text-red-500" : " rotate-180"} transition-transform`}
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
  </div>
  {colorOpen && (
    <div className="space-y-2"  dir="ltr">
      {[
        { fa: "نقره ای", hex: "#808080" },
        { fa: "بنفش", hex: "#8000FF" },
        { fa: "سبز روشن", hex: "#00FF66" },
        { fa: "آبی روشن", hex: "#66CCFF" },
        { fa: "آبی", hex: "#0066FF" },
        { fa: "مشکی", hex: "#000000" },
        { fa: "خاکستری", hex: "#A0A0A0" },
      ].map((color, idx) => (
        <label key={idx} className="flex items-center justify-between gap-4 text-[12px] text-[#8d8d8d] my-4 ">
          <span
            className="inline-block w-4 h-4 rounded-full border" 
            style={{ backgroundColor: color.hex }}
          ></span>
          <span className="flex-1 text-right text-[#8d8d8d]">{color.fa}</span>
          <input type="checkbox" className="accent-red-600 ml-auto" />
        </label>
      ))}
    </div>
  )}
</div>
          
           {/* sim */}
                 <div className="mb-6 border-b
                                  border-[#e8eaed]">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => setSimOpen(!simOpen)}
        >
          <h3 className="mb-2 text-sm  text-black">تعداد سیم کارت</h3>
          <svg
            width="16"
            height="16"
           className={`${simOpen ? "rotate-360  text-red-500" : " rotate-180"} transition-transform`}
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
        </div>
        {simOpen && (
          <div>
            {["تک سیم کارت", "دو سیم کارت"].map((sim) => (
              <label key={sim} className="flex items-center gap-2 text-[12px] text-[#8d8d8d] my-4">
                <input type="checkbox" className="accent-red-600" />
                {sim}
              </label>
            ))}
          </div>
        )}
      </div>

            {/* software */}

                           <div className="mb-6 border-b
                                  border-[#e8eaed]">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => setSoftOpen(!softOpen)}
        >
          <h3 className="mb-2 text-sm  text-black">نوع پردازنده</h3>
          <svg
            width="16"
            height="16"
             className={`${softOpen ? "rotate-360  text-red-500" : " rotate-180"} transition-transform`}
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
        </div>
        {softOpen && (
          <div>
            {["helio", "dimensity", "exynos"].map((soft) => (
              <label key={soft} className="flex items-center gap-2 text-[12px] text-[#8d8d8d] my-4">
                <input type="checkbox" className="accent-red-600" />
                {soft}
              </label>
            ))}
          </div>
        )}
      </div>

        {/*  type */}

                                  <div className="mb-6 border-b
                                  border-[#e8eaed]">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => setTypeOpen(!typeOpen)}
        >
          <h3 className="mb-2 text-sm  text-black "> نوع سیستم عامل</h3>
         
          <svg
            width="16"
            height="16"
            className={`${typeOpen ? "rotate-360  text-red-500" : " rotate-180"} transition-transform`}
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
        </div>
        {typeOpen && (
          <div>
            {[ "Android"].map((type) => (
              <label key={type} className="flex items-center gap-2 text-[12px] text-[#8d8d8d] my-4">
                <input type="checkbox" className="accent-red-600" />
                {type}
              </label>
            ))}
          </div>
        )}
      </div>

        {/*  RAM */}

    <div className="mb-6 border-b border-[#e8eaed]">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => setRamOpen(!ramOpen)}
        >
          <h3 className="mb-2 text-sm  text-black ">ظرفیت حافظه RAM</h3>
         
          <svg
            width="16"
            height="16"
            className={`${ramOpen ? "rotate-360  text-red-500" : " rotate-180"} transition-transform`}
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
        </div>
        {ramOpen && (
          <div>
            {[ "۴ گیگابایت","۶ گیگابایت", "٨ گیگابایت"].map((ram) => (
              <label key={ram} className="flex items-center gap-2 text-[12px] text-[#8d8d8d] my-4">
                <input type="checkbox" className="accent-red-600" />
                {ram}
              </label>
            ))}
          </div>
        )}
      </div>

        {/*  GB */}

        <div className="mb-6 border-b border-[#e8eaed]">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => setGbOpen(!gbOpen)}
        >
          <h3 className="mb-2 text-sm  text-black "> ظرفیت حافظه داخلی </h3>
         
          <svg
            width="16"
            height="16"
            className={`${gbOpen ? "rotate-360  text-red-500" : " rotate-180"} transition-transform`}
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
        </div>
        {gbOpen && (
          <div>
            {[ "١٢٨ گیگابایت","٢۵۶ گیگابایت"].map((gb) => (
              <label key={gb} className="flex items-center gap-2 text-[12px] text-[#8d8d8d] my-4">
                <input type="checkbox" className="accent-red-600" />
                {gb}
              </label>
            ))}
          </div>
        )}
      </div>  

    </aside>
  );
};

export default FilterSidebar;