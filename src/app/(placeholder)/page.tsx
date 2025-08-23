import Image from "next/image";


export default function Home() {
  return (
    <div className="stub-page md:h-screen relative">
      <div className="stub-page__left mb-[54px] px-2.5 md:px-5 xl:px-20">
        <div className="stub-page__header py-5 mb-10 md:mb-[63px] lg:mb-[71px] md:pt-6 xl:mb-[138px]">
          <div className="stub-page__header-logo md:w-[183px] md:h-[90px] w-[102px] h-[50px]">
            <Image src="/images/img-logo.svg" alt="Logo" width={184} height={90} className="max-w-full max-h-full" />
          </div>
        </div>
        <div className="stub-page__cta lg:w-[625px]">
          <h1 className="stub-page__header-title font-heading text-[46px] md:text-[50px] lg:text-[86px] font-semibold leading-[1.1] mb-6 lg:leading-[1.1]">Soon, your story will bloom</h1>
          <p className="stub-page__header-subtitle font-body text-[18px] md:text-[24px] md:text-[36px] lg:leading-[1.3] leading-[1.5] mb-7 lg:mb-[50px]">Start it with a bouquet now</p>
          <div className="stub-page__cta-buttons flex md:inline-flex flex-col gap-y-4 items-start lg:flex-row lg:gap-x-10">
            <a href="https://www.instagram.com/celis.ae?igsh=MTVmdjljdXVyaWtpag%3D%3D&utm_source=qr" className="w-auto stub-page__cta-button hover:bg-primary/80 transition-all duration-200 font-medium text-[20px] md:w-[257px] flex gap-x-2.5 bg-primary text-white w-full items-center justify-center py-5 lg:px-[60px] lg:w-auto">
              <img src="/images/icon-instagram.svg" alt="Instagram" />
              Instagram
            </a>
            <a href="https://wa.clck.bar/971528847737" className="w-auto stub-page__cta-button hover:bg-primary/80 transition-all duration-200 font-medium text-[20px] md:inline-flex flex gap-x-2.5 bg-primary text-white w-full items-center justify-center py-5 lg:px-[60px] lg:w-auto">
              <img src="/images/icon-whatsapp.svg" alt="Whatsapp" />
              Whatsapp
            </a>
          </div>
        </div>
      </div>
      <div className="stub-page__right">
        <div className="stub-page__right-image md:absolute md:bottom-[-50px] md:right-[-25px] z-[-1] md:w-[613px] md:h-[767px] lg:right-0 lg:bottom-0 xl:w-[720] xl:h-screen">
          <Image src="/images/img-hero.png" alt="Bouquet" width={720} height={900} className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
}
