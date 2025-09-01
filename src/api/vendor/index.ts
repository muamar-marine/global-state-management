import type { GetVendorProfileDetailResponseProps } from './vendor-api.type';

import { mdVendorProfileData } from '../../mocks/vendor';

export class VendorApi {
  static getVendorProfileDetail(): Promise<GetVendorProfileDetailResponseProps> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mdVendorProfileData);
      }, 1500);
    });
  }
}
