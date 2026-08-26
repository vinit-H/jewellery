export interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  category: 'gold' | 'diamond' | 'silver' | 'bridal' | 'festival' | 'occasions';
  tag?: string;
  features: string[];
}

export interface ProductItem {
  id: string;
  title: string;
  category: 'Gold' | 'Diamond' | 'Bridal' | 'Traditional' | 'Silver';
  image: string;
  description: string;
  highlights: string[];
}

export interface OccasionItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  curation: string;
}

export interface TrustPillar {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
