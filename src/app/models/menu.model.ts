export interface Menu {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  calories?: number;
  prepTime?: number;
  ingredients?: string[];
  available: boolean;
}
