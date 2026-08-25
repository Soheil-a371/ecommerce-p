import mongoose from "mongoose";

const VariantSchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      required: true,
      index: true,
    },
    sku: {
      type: String,
      required: true,
      unique: true,
    },
    price: {
      type: Number,
      required: true,
    },
    discount: {
      type: Number,
      default: 0,
    },
    //

    stock: {
      type: Number,
      default: 0,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    image: {
      type: String,
      default: "",
    },
    attributes: {
      type: Map,
      of: mongoose.Schema.Types.Mixed,
      default: {},
    },
    hasVariant: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    collection: "variants",
  },
);

VariantSchema.index({ productId: 1 });

export default mongoose.models.Variant ||
  mongoose.model("Variant", VariantSchema);
