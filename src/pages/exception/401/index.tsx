import { Link } from 'react-router-dom';

export const Exception401Page = () => {
  return (
    <>
      <svg className="pointer-events-none absolute block w-full h-full  cursor-none">
        <filter id="grainy">
          <feTurbulence type="turbulence" baseFrequency="0.65"></feTurbulence>
          <feColorMatrix type="saturate" values="0"></feColorMatrix>
        </filter>
      </svg>
      <svg className="pointer-events-none absolute block w-full h-full  cursor-none">
        <filter id="grainy">
          <feTurbulence type="turbulence" baseFrequency="0.65"></feTurbulence>
          <feColorMatrix type="saturate" values="0"></feColorMatrix>
        </filter>
      </svg>
      <main className="w-full h-dvh max-w-7xl mx-auto">
        <section className="flex flex-col justify-center items-center h-dvh">
          <h2 className="text-[34px] text-center">
            <span className="font-zzz_system text-[45px]">Oops..</span>
            <br />
            You are not authenticated!
          </h2>

          <Link to="/">
            <button className="mt-8 text-custom-cream bg-custom-black px-4 py-2 text-[13px] rounded-full cursor-pointer hover:text-custom-black hover:bg-anby-green duration-300">
              Back to Home
            </button>
          </Link>
        </section>
      </main>
    </>
  );
};
