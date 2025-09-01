import { useEffect, useState, type FC, type ReactNode } from 'react';
import { MainLayout } from '../../../layouts/main';
import {
  kVendorStatus,
  kVendorStatusColor,
  kVendorType,
} from '../../../constants/vendor.consts';
import { Tag } from 'antd';
import type { VendorProfileType } from '../../../types/vendor/data';
import { VendorApi } from '../../../api/vendor';
import { Exception500Page } from '../../exception/500';
import { LoadingOutlined } from '@ant-design/icons';

type DetailVendorItemsProps = {
  label: string;
  children?: ReactNode;
};

const DetailVendorItems: FC<DetailVendorItemsProps> = ({ label, children }) => {
  return (
    <>
      <div className="flex">
        <h5 className="font-zzz_system text-[13px] flex flex-1 after:content-[''] after:border-b-2 after:border-dotted after:flex-1 after:mb-1 after:ml-3 after:mr-4">
          {label}
        </h5>
      </div>
      {children}
    </>
  );
};

export const DetailVendorPage = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<VendorProfileType | null>();

  const fetchData = async () => {
    setLoading(true);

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
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <MainLayout>
        <section className="flex flex-col items-center justify-center h-[calc(100%-3.5rem)]">
          <LoadingOutlined className="text-[45px] mb-4" />
          <p className="text-[34px] font-zzz_system">Loading...</p>
        </section>
      </MainLayout>
    );
  }

  if (!data) {
    return <Exception500Page />;
  }

  return (
    <MainLayout>
      <section className="m-4">
        <div className="mb-12">
          <h1 className="text-[45px] ">Vendor Profile Detail</h1>
          <p className="text-[13px] font-zzz_system text-anby-green">
            Vendor Profile Detail
          </p>
        </div>

        <h3 className="text-[21px] mb-4">Vendor Information</h3>
        <div className="grid grid-cols-2 gap-4 items-end">
          <DetailVendorItems label="Name">
            <p>{data.name}</p>
          </DetailVendorItems>
          <DetailVendorItems label="Status">
            <Tag className="w-max" color={kVendorStatusColor[data.status]}>
              {kVendorStatus[data.status]}
            </Tag>
          </DetailVendorItems>
          <DetailVendorItems label="Type">
            <p>{kVendorType[data.type]}</p>
          </DetailVendorItems>
          <DetailVendorItems label="Address">
            <p>{data.address}</p>
          </DetailVendorItems>
          <DetailVendorItems label="Coverage Area">
            <p>{data?.coverage_area || '-'}</p>
          </DetailVendorItems>
        </div>

        <h3 className="text-[21px] mt-12 mb-4">Contact Person</h3>
        <div className="grid grid-cols-2 gap-4 items-end">
          <DetailVendorItems label="Name">
            <p>{data.contact_person_name}</p>
          </DetailVendorItems>
          <DetailVendorItems label="Email">
            <p>{data?.contact_person_email || '-'}</p>
          </DetailVendorItems>
          <DetailVendorItems label="Phone">
            <p>{data.contact_person_phone}</p>
          </DetailVendorItems>
        </div>

        <h3 className="text-[21px] mt-12 mb-4">Legal Information</h3>
        <div className="grid grid-cols-2 gap-4 items-end">
          <DetailVendorItems label="NPWP Number">
            <p>{data?.legal_npwp_number || '-'}</p>
          </DetailVendorItems>
          <DetailVendorItems label="SIUP Number">
            <p>{data?.legal_siup_number || '-'}</p>
          </DetailVendorItems>
        </div>
      </section>
    </MainLayout>
  );
};
