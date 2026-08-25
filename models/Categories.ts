import mongoose, { Schema } from "mongoose";
import { CategoryType } from "../../../types/categories-type";

const CategorySchema = new mongoose.Schema<CategoryType>(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    icon: { type: String },
    description: { type: String },
    parentId: { type: String, default: null },
    image: { type: String },
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.Category ||
  mongoose.model<CategoryType>("Category", CategorySchema);
