export interface VariantType {
  _id: string;
  productId: string | { $oid: string };
  sku: string;
  price: number;
  discount: number;
  // discountPrice: number;
  stock: number;
  isAvailable: boolean;
  image?: string;
  attributes: {
    color?: string;
    size?: string;
    [key: string]: string | number | undefined;
  };
  createdAt?: Date;
  updatedAt?: Date;
}
