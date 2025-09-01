import type { FC, ReactNode } from 'react';
import { MainLayout } from '../../../layouts/main';
import { mdVendorProfileData } from '../../../mocks/vendor';
import {
  kVendorStatus,
  kVendorStatusColor,
  kVendorType,
} from '../../../constants/vendor.consts';
import { Tag } from 'antd';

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
            <p>{mdVendorProfileData.name}</p>
          </DetailVendorItems>
          <DetailVendorItems label="Status">
            <Tag
              className="w-max"
              color={kVendorStatusColor[mdVendorProfileData.status]}>
              {kVendorStatus[mdVendorProfileData.status]}
            </Tag>
          </DetailVendorItems>
          <DetailVendorItems label="Type">
            <p>{kVendorType[mdVendorProfileData.type]}</p>
          </DetailVendorItems>
          <DetailVendorItems label="Address">
            <p>{mdVendorProfileData.address}</p>
          </DetailVendorItems>
          <DetailVendorItems label="Coverage Area">
            <p>{mdVendorProfileData?.coverage_area || '-'}</p>
          </DetailVendorItems>
        </div>

        <h3 className="text-[21px] mt-12 mb-4">Contact Person</h3>
        <div className="grid grid-cols-2 gap-4 items-end">
          <DetailVendorItems label="Name">
            <p>{mdVendorProfileData.contact_person_name}</p>
          </DetailVendorItems>
          <DetailVendorItems label="Email">
            <p>{mdVendorProfileData?.contact_person_email || '-'}</p>
          </DetailVendorItems>
          <DetailVendorItems label="Phone">
            <p>{mdVendorProfileData.contact_person_phone}</p>
          </DetailVendorItems>
        </div>

        <h3 className="text-[21px] mt-12 mb-4">Legal Information</h3>
        <div className="grid grid-cols-2 gap-4 items-end">
          <DetailVendorItems label="NPWP Number">
            <p>{mdVendorProfileData?.legal_npwp_number || '-'}</p>
          </DetailVendorItems>
          <DetailVendorItems label="SIUP Number">
            <p>{mdVendorProfileData?.legal_siup_number || '-'}</p>
          </DetailVendorItems>
          
        </div>
      </section>
    </MainLayout>
  );
};
