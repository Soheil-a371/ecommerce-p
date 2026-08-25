import { CategoryType } from "./categories-type";
import { VariantType } from "./variant-type";

export type ProductType = {
  _id: string;
  title: string;
  slug?: string;
  category: string;
  categoryId: string | { $oid: string };
  categoryData?: CategoryType;
  image: string;
  images?: string[];
  description: string;
  brand?: string;
  price: number;
  hasVariants: boolean;
  stock?: number;
  salesCount?: number;
  viewCount?: number;
  // isAvailable?: boolean;
  discount?: number;
  // discountPrice?: number;
  specifications?: {
    [key: string]: string | number;
  };
  tags?: string[];
  rating?: number;
  seoTitle?: string;
  reviewsCount?: number;
  seoDescription?: string;
  createdAt?: Date;
  updatedAt?: Date;
  variants?: VariantType[];
  hasVariant: boolean,
};
