// lib/api.ts
import { ProductType } from "@/types/Product-type";

type GetProductsParams = {
  limit?: number;
  sort?: "newest" | "bestSelling" | "cheapest" | "expensive";
  discount?: boolean;
  category?: string;
};

export async function getProducts({
  limit = 12,
  sort = "newest",
  discount = false,
  category,
}: GetProductsParams = {}): Promise<ProductType[]> {
  
  let url = `http://localhost:3000/api/products?limit=${limit}`;
  

  if (sort === "newest") url += "&sort=newest";
  else if (sort === "bestSelling") url += "&sort=bestSelling";
  else if (sort === "cheapest") url += "&sort=cheapest";
  else if (sort === "expensive") url += "&sort=expensive";
  
  if (discount) url += "&discount=true";
  if (category) url += `&category=${category}`;

  try {
    const res = await fetch(url, { cache: "no-cache" });
    
    if (!res.ok) {
      console.error("❌ خطا در دریافت محصولات:", res.status);
      return [];
    }

    const data = await res.json();
    return data.products || data || [];
  } catch (error) {
    console.error("❌ خطا در fetch:", error);
    return [];
  }
}


export async function getProduct(id: string): Promise<ProductType | null> {
  try {
    const res = await fetch(`http://localhost:3000/api/products/${id}`, {
      cache: "no-cache",
    });
    
    if (!res.ok) return null;
    
    const data = await res.json();
    return data.product || data || null;
  } catch (error) {
    console.error("❌ خطا در دریافت محصول:", error);
    return null;
  }
}


export async function getProductsByCategory(categoryId: string): Promise<ProductType[]> {
  return getProducts({ category: categoryId });
}