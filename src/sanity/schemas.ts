import { defineField, defineType } from "sanity";

export const dish = defineType({
  name: "dish",
  title: "Menu Dish",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({ name: "price", type: "string" }),
    defineField({ name: "category", type: "string", options: { list: ["Breakfast", "Burgers", "Plates", "Shakes", "Desserts"] } }),
    defineField({ name: "image", type: "image", options: { hotspot: true } }),
    defineField({ name: "order", type: "number" }),
  ],
});

export const schemaTypes = [dish];
