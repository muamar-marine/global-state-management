import type { GetVendorProfileDetailResponseProps } from './vendor-api.type';

import { mdVendorProfileData } from '../../mocks/vendor';
import type { VendorProfileType } from '../../types/vendor/data';

export class VendorApi {
  static getVendorProfileDetail(): Promise<GetVendorProfileDetailResponseProps> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mdVendorProfileData);
      }, 1500);
    });
  }

  static createVendorProfile(params: VendorProfileType) {
    return new Promise((resolve) => {
      console.log(params);
      setTimeout(() => {
        resolve({});
      }, 1500);
    });
  }
}
