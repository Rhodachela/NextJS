// app/actions/products.ts
"use server";

export async function createProduct(formData: FormData) {
  const name = formData.get("name");
  const price = formData.get("price");
  const category = formData.get("category");

  console.log("SERVER received:", { name, price, category });

  // 🔜 Later:
  // await db.product.create({ data: { name, price, category } });
}
