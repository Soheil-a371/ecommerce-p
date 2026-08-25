import { Types } from "mongoose";

export type CategoryType = {
  _id: string;
  title: string;
  slug: string;
  icon?: string;
  description?: string;
  parentId?: string | Types.ObjectId | null;
  image?: string;
  isActive: boolean;
  sortOrder?: number;
  seoTitle?: string;
  seoDescription?: string;
  children?: CategoryType[];
  productCount?: number;
  createdAt: Date;
  updatedAt: Date;
};
