import { Routes, Route } from 'react-router-dom';
import BannerSwiper from './components/Swiper';
import CategoryBanner from './components/CategoryBanner';
import BannerRow from './components/BannerRow';
import GoldenOfferSwiper from './components/GoldenOfferSwiper';
import SoundBanner from './components/SoundBanner';
import LaptopBanner from './components/LaptopBanner';
import MobileBanner from './components/MobileBanner';
import GoldenOfferSwiper2 from './components/GoldenOfferSwiper2';
import BestSellersSection from './components/BestSellersSection';
import BrandsScroll from './components/BrandsScroll';
import BuyPhoneSection from './components/BuyPhoneSection';
import Footer from './components/Footer';
import RedBanner from './components/RedBanner';
import Banner from './components/Banner';
import FlagshipPage from './filterpages/FlagshipPage';
import MidrangePage from './filterpages/MidrangePage';
import ProductPage from "./filterpages/ProductPage"; 
import BudgetPage from './filterpages/BudgetPage';
import SwiperMobile from './components/mobile_size/SwiperMobile';
import BigSwiper from './components/BigSwiper';
import SwiperOne from './components/mobile_size/SwiperOne';
import SwiperTwo from './components/mobile_size/SwiperTwo';
import RedBsmll from './components/mobile_size/RedBsmll';
import FoBarr from './components/mobile_size/foBarr'; 
import BlkSwiper from './components/mobile_size/BlkSwiper';
import SwiperThree from './components/mobile_size/SwiperThree';
import BuySec from './components/mobile_size/buySec';
import AkInfo from './components/mobile_size/AkInfo';
import BuBlle from './components/mobile_size/BuBlle';
import ProductPageWrapper from './filterpages/ProductPageWrapper'; 
import MidrangeWrapper from './filterpages/MidrangeWrapper';

function Home() {
  return (
    <div>
      <Banner />
      <SwiperMobile/>
      <BigSwiper/>
      <CategoryBanner />
      <BannerRow />
      <SwiperOne/>
      <GoldenOfferSwiper />
      <MobileBanner />
      <SwiperTwo/>
      <GoldenOfferSwiper2 />
      <SoundBanner />
      <RedBsmll/>
      <RedBanner />
      <LaptopBanner />
      <SwiperThree/>
      <BlkSwiper/>
      <GoldenOfferSwiper2 />
      <BestSellersSection />
      <BrandsScroll />
      <BuySec/>
      <AkInfo/>
      <BuyPhoneSection />
       <BuBlle/>
      <Footer />
      <BuBlle/>
      <FoBarr/>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/flagship" element={<FlagshipPage />} />
      <Route path="/midrange" element={<MidrangeWrapper />} /> {/* Single route using wrapper */}
     <Route path="/midrange/:id" element={<ProductPageWrapper />} /> 
      <Route path="/budget" element={<BudgetPage />} />
    </Routes>
  );
}

export default App;

