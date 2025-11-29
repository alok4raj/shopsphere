export type Product = {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  category: string;
  rating: number;
  imageId: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
