import { ProductType } from "@/types/Product-type";
import { VariantType } from "@/types/variant-type";

export function getProductPrice(
  product: ProductType,
  variant?: VariantType | null
) {
  // 1️⃣ اگه واریانت مشخص شده، از اون استفاده کن
  if (variant) {
    return {
      price: variant.price ?? 0,
      discount: variant.discount ?? 0,
      stock: variant.stock ?? 0,
      image: variant.image || product.image,
      sku: variant.sku,
      attributes: variant.attributes,
      variantId: variant._id,
      hasVariant: true,
    };
  }

  // 2️⃣ اگه محصول واریانت داره، از اولین واریانت استفاده کن
  if (product.variants && product.variants.length > 0) {
    const firstVariant = product.variants[0];
    
    // ✅ موجودی کل: مجموع همه واریانت‌ها
    const totalStock = product.variants.reduce((sum, v) => sum + (v.stock || 0), 0);
    
    return {
      price: firstVariant.price ?? 0,
      discount: firstVariant.discount ?? 0,
      stock: totalStock,  // ← مجموع موجودی همه واریانت‌ها
      image: firstVariant.image || product.image,
      sku: firstVariant.sku,
      attributes: firstVariant.attributes,
      variantId: firstVariant._id,
      hasVariant: true,
    };
  }

  // 3️⃣ محصول بدون واریانت
  return {
    price: product.price ?? 0,
    discount: product.discount ?? 0,
    stock: product.stock ?? 0,
    image: product.image,
    sku: undefined,
    attributes: undefined,
    variantId: undefined,
    hasVariant: false,
  };
}

export function getFinalPrice(price: number, discount: number): number {
  if (discount > 0) {
    return price - (price * discount) / 100;
  }
  return price;
}

export function isProductAvailable(stock: number): boolean {
  return stock > 0;
}

export function getVariantForCart(
  product: ProductType,
  variant?: VariantType | null
): VariantType | undefined {
  if (variant) {
    return variant;
  }
  
  if (product.variants && product.variants.length > 0) {
    return product.variants[0];
  }
  
  return undefined;
}

export function getAvailableColors(variants: VariantType[]): string[] {
  if (!variants || variants.length === 0) return [];
  
  return [
    ...new Set(
      variants
        .map((variant) => variant.attributes?.color)
        .filter(
          (color): color is string =>
            color !== undefined && color !== null && color !== ""
        )
    ),
  ];
}