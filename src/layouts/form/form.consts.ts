export const kVendorFormTabVendorInformation = 'vendor-information';
export const kVendorFormTabContactPerson = 'contact-person';
export const kVendorFormTabLegalInformation = 'legal-information';

export const kVendorFormTab = {
  vendorInformation: kVendorFormTabVendorInformation,
  contactPerson: kVendorFormTabContactPerson,
  legalInformation: kVendorFormTabLegalInformation,
} as const;

export const kVendorFormTabList = [
  kVendorFormTabVendorInformation,
  kVendorFormTabContactPerson,
  kVendorFormTabLegalInformation,
] as const;

export type VendorFormTabEnum =
  (typeof kVendorFormTab)[keyof typeof kVendorFormTab];
