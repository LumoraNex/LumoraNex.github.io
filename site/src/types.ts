export type ProductStatus = 'live' | 'in-review' | 'launching-soon';

export type PlatformCategory = 'windows' | 'extension';

export type FilterKey = 'all' | 'windows' | 'extension' | 'free' | 'live';

export type AccentKey = 'blue' | 'green' | 'orange';

export interface ProductScreenshot {
  src: string;
  alt: string;
}

export interface ProductStoreUrls {
  microsoftStore: string | null;
  chromeWebStore: string | null;
  edgeAddons: string | null;
}

export interface ProductIds {
  microsoftStoreId?: string;
  chromeWebStoreId?: string;
  edgeAddonsId?: string;
  edgePartnerId?: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  platform: PlatformCategory;
  platformLabel: string;
  status: ProductStatus;
  statusLabel: string;
  priceLabel: string;
  isFree: boolean;
  logo: string | null;
  thumb: string | null;
  screenshots: ProductScreenshot[];
  highlights: string[];
  storeNote?: string;
  ids?: ProductIds;
  storeUrls: ProductStoreUrls;
  privacyUrl: string | null;
}
