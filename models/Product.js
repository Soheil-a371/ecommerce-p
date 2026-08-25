// models/Product.ts
import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      unique: true,
      sparse: true,
    },
    category: {
      type: String,
      required: true,
    },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
    },
    image: {
      type: String,
      default: "/images/default-product.jpg",
    },
    images: {
      type: [String],
      default: [],
    },
    description: {
      type: String,
      required: true,
    },
    brand: {
      type: String,
      default: "",
    },
    hasVariant: {
      type: Boolean,
      default: false,
      index: true,
    },
    price: {
      type: Number,
      default: 0,
    },

    stock: {
      type: Number,
      default: 0,
      min: 0,
    },
    salesCount: {
      type: Number,
      default: 0,
    },
    discount: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    // discountPrice: {
    //   type: Number,
    //   default: 0,
    // },
    specifications: {
      type: Map,
      of: mongoose.Schema.Types.Mixed,
      default: {},
    },
    viewCount: {
      type: Number,
      default: 0,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviewsCount: {
      type: Number,
      default: 0,
    },
    seoTitle: String,
    seoDescription: String,
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true, collection: "products" },
);

ProductSchema.pre("save", function (next) {
  if (this.discount > 0) {
    this.discountPrice = this.price - (this.price * this.discount) / 100;
  } else {
    this.discountPrice = this.price;
  }
  this.isAvailable = this.stock > 0;
  next();
});

ProductSchema.index({ title: "text" });
ProductSchema.index({ category: 1 });
ProductSchema.index({ price: 1 });
ProductSchema.index({ salesCount: 1 });
ProductSchema.index({ isActive: 1 });

export default mongoose.models.Product ||
  mongoose.model("Product", ProductSchema);
