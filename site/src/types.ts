export type ProductStatus = 'live' | 'in-review' | 'launching-soon';

export type PlatformCategory = 'windows' | 'extension';

export type FilterKey = 'all' | 'windows' | 'extension' | 'free';

export interface ProductLinks {
  microsoftStore?: string | null;
  chromeWebStore?: string | null;
  edgeAddons?: string | null;
  gist?: string | null;
}

export interface ProductIds {
  chromeWebStoreId?: string;
  edgeAddonsId?: string;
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
  icon:
    | 'coinpulse'
    | 'pdf'
    | 'snappolish'
    | 'idsheet'
    | 'docktray'
    | 'markcast'
    | 'snaptext'
    | 'quickfill';
  highlights: string[];
  storeNote?: string;
  ids?: ProductIds;
  links: ProductLinks;
}
