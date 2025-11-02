
import Red from '../assets/media/goshiredbanner.png';



const RedBanner = () => {
  return (
    <section className="red-banner hidden lg:visible lg:flex w-full flex-col container mx-auto section-8">
      <a
        href="https://www.goftino.com/c/crvfEv"
        target="_blank"
        rel="noopener noreferrer"
        className="relative h-[350px] w-full overflow-hidden rounded-[10px]"
      >
        <img
          src={Red}
          alt="red banner"
          loading="lazy"
          decoding="async"
          className="h-auto w-full rounded-[10px]"
          sizes="100vw"
        />
      </a>
    </section>
  );
};

export default RedBanner;
