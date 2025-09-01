import type { FC, ReactNode } from 'react';

import { LogoutOutlined } from '@ant-design/icons';
import { Popover } from 'antd';

import { LoginForm } from '../../components/login-form';
import { useAuthStore } from '../../stores/auth';
import { AuthApi } from '../../api/auth';
import { Link } from 'react-router-dom';

type MainLayoutProps = {
  children?: ReactNode;
};

export const MainLayout: FC<MainLayoutProps> = ({ children }) => {
  const { token, user } = useAuthStore();

  const isAuthenticated = !!token && !!user?.username;

  const handleLogout = () => {
    AuthApi.logout();
  };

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
        <header className="bg-custom-cream h-14 w-full px-4 flex items-center justify-between sticky top-0">
          <div className="flex flex-1 items-center gap-2 color-custom-gray">
            <Link to="/">
              <p className=" text-[13px] font-zzz_system text-custom-gray">
                GSM Demo
              </p>
            </Link>
            <div className="w-3 h-3 bg-custom-gray" />
            <div className="w-3 h-3  bg-custom-gray rounded-full" />
          </div>
          <div className="relative  flex-0">
            <div className="absolute w-4 h-4 bg-custom-black rounded-full left-1/2 -translate-x-1/2 -top-1/3" />
            <div className="h-5  bg-custom-black w-24 rounded-full" />
          </div>
          <div className="flex-1 justify-end flex">
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <p className=" text-[13px] font-zzz_system text-custom-gray">
                  {user.name}
                </p>
                <button
                  className="text-custom-cream bg-custom-black px-2 py-2 w-[35.5px] text-[13px] rounded-full cursor-pointer  hover:bg-billy-red duration-300"
                  onClick={handleLogout}>
                  <LogoutOutlined size={13} />
                </button>
              </div>
            ) : (
              <Popover
                content={<LoginForm />}
                title="Login"
                trigger="click"
                placement="bottomRight">
                <button className="text-custom-cream bg-custom-black px-4 py-2 text-[13px] rounded-full cursor-pointer hover:text-custom-black hover:bg-anby-green duration-300">
                  Login
                </button>
              </Popover>
            )}
          </div>
        </header>

        {children}
      </main>
    </>
  );
};
