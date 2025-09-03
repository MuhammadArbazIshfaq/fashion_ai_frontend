export interface Recommendation {
  product?: string;
  price?: number;
  image_url?: string;
  id: number;
  name: string;
  category: string;
  size: string;
  color: string;
}

export interface RecommendationResponse {
  recommendations: Recommendation[];
}

export interface Product {
  id: number;
  name: string;
  category: string;
  size: string;
  color: string;
  price: number;
  image_url: string;
  tags?: string | string[] | null;
}
