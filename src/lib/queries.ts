import { createClient } from "next-sanity";
import { fallbackDishes, type Dish } from "./content";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;

export async function getDishes(): Promise<Dish[]> {
  if (!projectId) return fallbackDishes;
  try {
    const client = createClient({
      projectId,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
      apiVersion: "2025-01-01",
      useCdn: true,
    });
    const data = await client.fetch<Dish[]>(
      `*[_type == "dish"] | order(order asc){ name, description, price, category, "image": image.asset->url }`
    );
    return data?.length ? data : fallbackDishes;
  } catch {
    return fallbackDishes;
  }
}
