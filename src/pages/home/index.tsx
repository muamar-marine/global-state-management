import { useEffect, useRef } from 'react';

import { Link } from 'react-router-dom';

import { MainLayout } from '../../layouts/main';

function HomePage() {
  const textGlobalRef = useRef<HTMLParagraphElement>(null);
  const textGlobalContainerRef = useRef<HTMLDivElement>(null);

  const adjustTextSize = () => {
    if (!textGlobalRef.current || !textGlobalContainerRef.current) return;

    const containerWidth = textGlobalContainerRef.current.offsetWidth;
    const dynamicTextWidth = textGlobalRef.current.offsetWidth;

    const fontSize =
      (containerWidth / dynamicTextWidth) *
      parseFloat(window.getComputedStyle(textGlobalRef.current).fontSize);

    textGlobalRef.current.style.fontSize = `${fontSize}px`;
  };

  useEffect(() => {
    setTimeout(() => {
      adjustTextSize();
    }, 250);
    window.addEventListener('resize', adjustTextSize);
    return () => window.removeEventListener('resize', adjustTextSize);
  }, []);

  return (
    <MainLayout>
      <section className="min-h-[calc(100%-3.5rem)] p-4">
        <div className="relative z-0" ref={textGlobalContainerRef}>
          <span ref={textGlobalRef} className="leading-tight text-anby-green">
            GLOBAL
          </span>
          <div className="absolute bottom-1/12 w-full h-1/2 bg-linear-to-t from-custom-cream to-transparent  from-25% " />
        </div>
        <div className="-mt-16 relative z-10 flex justify-center items-center gap-4">
          <div className="w-4 h-4  bg-custom-gray rounded-full" />
          <div className="w-4 h-4 bg-custom-gray" />
          <p className="text-center text-nicole-pink text-[31px] ">
            STATE MANAGEMENT
          </p>
          <div className="w-4 h-4 bg-custom-gray" />
          <div className="w-4 h-4  bg-custom-gray rounded-full" />
        </div>
        <p className="text-center font-zzz_system text-[13px] ">
          Demo by Muamar
        </p>

        <div className="relative mt-14">
          <div className="flex  left-1/2 -translate-x-1/2 absolute bottom-full items-end">
            <div className="w-4 aspect-square bg-[radial-gradient(circle_at_100%_100%,transparent_1rem,#181614_1rem)] rotate-180" />

            <div className="bg-custom-black text-white w-max px-4 py-1 text-[13px] rounded-tl-lg rounded-tr-lg">
              Description
            </div>
            <div className="w-4 aspect-square bg-[radial-gradient(circle_at_100%_100%,transparent_1rem,#181614_1rem)] -rotate-90" />
          </div>
          <div className=" bg-custom-black-60  p-4 border-4 border-custom-black rounded-xl">
            <p className="text-center text-white">
              There are three pages, one of which requires login to access{' '}
              <span className="underline">(Auth Store Test)</span>. In this
              context, the website simulates a Vendor Profile module form with
              fewer fields. Also, all stores are using Zustand. Please check the
              code base to see the flow.
            </p>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-2">
          <div>
            <h3 className="text-[34px] text-anby-green">Auth Store Test</h3>

            <Link
              to="/vendor/detail"
              className="hover:!text-anby-green w-max block active:scale-[97.5%] duration-150 !text-custom-black">
              <button className="cursor-pointer w-full flex items-center gap-4">
                <p className="text-[21px]">DETAIL VENDOR</p>
                <p className="font-zzz_system text-[13px]">DETAIL VENDOR</p>
              </button>
            </Link>
          </div>

          <div>
            <h3 className="text-[34px] text-right text-nicole-pink">
              Form Test
            </h3>
            <Link
              to="/vendor/add"
              className="hover:!text-nicole-pink !text-custom-black active:scale-[97.5%] duration-150 flex">
              <button className="cursor-pointer justify-end w-full flex items-center gap-4">
                <p className="text-[21px]">ADD VENDOR</p>
                <p className="font-zzz_system text-[13px]">ADD VENDOR</p>
              </button>
            </Link>
            <Link
              to="/vendor/edit"
              className="hover:!text-nicole-pink !text-custom-black active:scale-[97.5%] duration-150 flex">
              <button className="cursor-pointer justify-end w-full flex items-center gap-4">
                <p className="text-[21px]">EDIT VENDOR</p>
                <p className="font-zzz_system text-[13px]">EDIT VENDOR</p>
              </button>
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

export default HomePage;
