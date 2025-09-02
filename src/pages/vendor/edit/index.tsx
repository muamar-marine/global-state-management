import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { MainLayout } from '../../../layouts/main';
import { VendorApi } from '../../../api/vendor';
import { useFormStore } from '../../../stores/form';
import {
  kVendorFormTab,
  kVendorFormTabContactPerson,
  kVendorFormTabLegalInformation,
  kVendorFormTabList,
  kVendorFormTabVendorInformation,
  type VendorFormTabEnum,
} from '../../../layouts/form/form.consts';
import { VendorInformationForm } from '../../../layouts/form/vendor-information';
import { ContactPersonForm } from '../../../layouts/form/contact-person';
import { LegalInformationForm } from '../../../layouts/form/legal-information';
import {
  Link,
  useLocation,
  useNavigate,
  type LinkProps,
} from 'react-router-dom';
import type { VendorProfileType } from '../../../types/vendor/data';
import { App } from 'antd';
import queryString from 'query-string';

export const EditVendorPage = () => {
  const loc = useLocation();
  const nav = useNavigate();
  const [fetching, setFetching] = useState(false);
  const [mutating, setMutating] = useState(false);
  const { message } = App.useApp();

  const currentTab = queryString.parse(loc?.search)?.tab as VendorFormTabEnum;

  const { setData } = useFormStore();

  const handleNavigation = (tab: VendorFormTabEnum): LinkProps['to'] => {
    return {
      pathname: loc.pathname,
      search: queryString.stringify({
        tab,
      }),
    };
  };

  const fetchData = useCallback(async () => {
    setFetching(true);

    try {
      const response = await VendorApi.getVendorProfileDetail();

      setData(response);
    } catch (err: unknown) {
      if (err instanceof Error) {
        console.error(err.message);
      } else {
        console.error('Unknown error occured');
      }
    } finally {
      setFetching(false);
    }
  }, [setData]);

  const handleCreateVendor = async (value: VendorProfileType) => {
    setMutating(true);
    try {
      await VendorApi.createVendorProfile(value);
      message.success('Vendor Profile has been edited.');
      setData(null);
      nav('/');
    } catch (err: unknown) {
      if (err instanceof Error) {
        console.error(err.message);
      } else {
        console.error('Unknown error occured');
      }
    } finally {
      setMutating(false);
    }
  };

  const tabContent: Record<VendorFormTabEnum, ReactNode> = {
    [kVendorFormTabVendorInformation]: (
      <VendorInformationForm isLoading={fetching} />
    ),
    [kVendorFormTabContactPerson]: <ContactPersonForm />,
    [kVendorFormTabLegalInformation]: (
      <LegalInformationForm
        isLoading={mutating}
        onFinish={handleCreateVendor}
      />
    ),
  };

  useEffect(() => {
    if (currentTab && kVendorFormTabList.includes(currentTab)) return;

    nav(
      {
        pathname: loc.pathname,
        search: queryString.stringify({
          tab: kVendorFormTab.vendorInformation,
        }),
      },
      { replace: true }
    );
    fetchData();
  }, [fetchData, currentTab, loc.pathname, nav]);

  return (
    <MainLayout>
      <section className="m-4">
        <div className="mb-12">
          <h1 className="text-[45px] ">Edit Vendor Profile</h1>
          <p className="text-[13px] font-zzz_system text-nicole-pink">
            Edit Vendor Profile
          </p>
        </div>

        <div className="flex gap-[2px] bg-custom-black border-4 border-custom-gray rounded-full w-max mx-auto">
          <Link to={handleNavigation(kVendorFormTabVendorInformation)}>
            <button
              data-active={
                currentTab === kVendorFormTabVendorInformation
                  ? 'true'
                  : 'false'
              }
              className="text-white bg-custom-black pl-6 pr-4 py-2 cursor-pointer rounded-tl-full rounded-bl-full relative after:content-[''] after:absolute after:top-0 after:right-[-14px] after:h-full after:w-4 after:bg-custom-black after:[clip-path:polygon(0_0,100%_0,20%_100%,0_100%)] hover:bg-billy-red hover:after:bg-billy-red data-[active=true]:bg-anby-green data-[active=true]:after:bg-anby-green duration-200 after:duration-200">
              Vendor Information
            </button>
          </Link>
          <Link to={handleNavigation(kVendorFormTabContactPerson)}>
            <button
              data-active={
                currentTab === kVendorFormTabContactPerson ? 'true' : 'false'
              }
              className="ml-4 bg-custom-black text-white px-4 py-2 cursor-pointer  relative after:content-[''] after:absolute after:top-0 after:right-[-14px] after:h-full after:w-4 after:bg-custom-black after:[clip-path:polygon(0_0,100%_0,20%_100%,0_100%)]  before:content-[''] before:absolute before:top-0 before:left-[-16px] before:h-full before:w-4 before:bg-custom-black before:[clip-path:polygon(100%_0,100%_0,20%_100%,100%_100%)] hover:bg-billy-red hover:after:bg-billy-red hover:before:bg-billy-red data-[active=true]:bg-anby-green data-[active=true]:after:bg-anby-green data-[active=true]:before:bg-anby-green duration-200 after:duration-200 before:duration-200">
              Contact Person
            </button>
          </Link>
          <Link to={handleNavigation(kVendorFormTabLegalInformation)}>
            <button
              data-active={
                currentTab === kVendorFormTabLegalInformation ? 'true' : 'false'
              }
              className="ml-4 bg-custom-black text-white pl-4 pr-6 py-2 cursor-pointer  relative rounded-tr-full rounded-br-full before:content-[''] before:absolute before:top-0 before:left-[-16px] before:h-full before:w-4 before:bg-custom-black before:[clip-path:polygon(100%_0,100%_0,20%_100%,100%_100%)] hover:bg-billy-red  hover:before:bg-billy-red data-[active=true]:bg-anby-green  data-[active=true]:before:bg-anby-green duration-200 before:duration-200">
              Legal Information
            </button>
          </Link>
        </div>

        {tabContent?.[currentTab]}
      </section>
    </MainLayout>
  );
};
