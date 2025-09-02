import { create } from 'zustand';
import type { VendorProfileType } from '../../types/vendor/data';

export type VendorInformationData = Pick<
  VendorProfileType,
  'name' | 'status' | 'type' | 'address' | 'coverage_area'
>;
export type ContactPersonData = Pick<
  VendorProfileType,
  'contact_person_name' | 'contact_person_email' | 'contact_person_phone'
>;
export type LegalInformationData = Pick<
  VendorProfileType,
  'legal_siup_number' | 'legal_npwp_number'
>;

interface FormState {
  data: Partial<VendorProfileType> | null;
  setData: (vendorProfileData: Partial<VendorProfileType> | null) => void;
}

export const useFormStore = create<FormState>((set) => {
  return {
    data: null,
    setData: (data) => set({ data }),
  };
});
