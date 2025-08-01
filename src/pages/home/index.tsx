import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <main className="text-amber-50 bg-stone-900 min-h-dvh flex items-center justify-center flex-col">
      <h1 className="text-8xl font-extrabold text-center">GSM Demo</h1>
      <h5 className="text-3xl mt-2">by al farabi</h5>

      <div className="flex gap-4 mt-8 w-full justify-center">
        <Link to="/gsm/jotai" className="w-full max-w-32">
          <button className="shrink-0 cursor-pointer w-full bg-green-400 hover:bg-green-300 active:bg-green-500 px-4 rounded-md py-1 text-lg font-medium text-stone-900">
            Jotai
          </button>
        </Link>
        <Link to="/gsm/recoil" className="w-full max-w-32">
          <button className="shrink-0 cursor-pointer w-full bg-amber-400 hover:bg-amber-300 active:bg-amber-500 px-4 rounded-md py-1 text-lg font-medium text-stone-900">
            Recoil
          </button>
        </Link>
        <Link to="/gsm/zustand" className="w-full max-w-32">
          <button className="shrink-0 cursor-pointer w-full bg-red-400 hover:bg-red-300 active:bg-red-500 px-4 rounded-md py-1 text-lg font-medium text-stone-900">
            Zustand
          </button>
        </Link>
      </div>
    </main>
  );
}

export default HomePage;
