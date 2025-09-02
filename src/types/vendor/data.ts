import type { kVendorStatus, kVendorType } from '../../constants/vendor.consts';

export type VendorProfileType = {
  id?: number;
  name: string;
  status: keyof typeof kVendorStatus;
  type: keyof typeof kVendorType;
  address: string;
  coverage_area?: string;

  contact_person_name: string;
  contact_person_email?: string;
  contact_person_phone: string;

  legal_siup_number?: string;
  legal_npwp_number?: string;
};
