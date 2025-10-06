import products from "@/data/products.json";

export interface Product {
  id: string;
  name: string;
  collection: "Skincare" | "Bodycare" | "Hair" | "Makeup";
  price: number;
  ingredients: string[];
  sustainability: string;
  image: string;
  description: string;
}

export type Collection = Product["collection"];

export async function listProducts(params?: { collection?: Collection; limit?: number }): Promise<Product[]> {
  let list: Product[] = products as unknown as Product[];
  if (params?.collection) {
    list = list.filter((p) => p.collection === params.collection);
  }
  if (params?.limit) {
    list = list.slice(0, params.limit);
  }
  return Promise.resolve(list);
}

export async function getProductById(id: string): Promise<Product | null> {
  const product = (products as unknown as Product[]).find((p) => p.id === id) || null;
  return Promise.resolve(product);
}

export async function searchProducts(query: string): Promise<Product[]> {
  const q = query.toLowerCase();
  return (products as unknown as Product[]).filter(
    (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
  );
}
