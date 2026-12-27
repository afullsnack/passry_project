import { defineCollection } from "@tanstack/cms"

// Markets collection
export const marketsCollection = defineCollection({
  name: "markets",
  label: "Markets",
  fields: [
    { name: "name", type: "text", label: "Market Name", required: true },
    { name: "code", type: "text", label: "Market Code", required: true },
    { name: "currency", type: "text", label: "Currency", defaultValue: "USD" },
    { name: "isActive", type: "boolean", label: "Active", defaultValue: true },
  ],
})

// Merchants collection
export const merchantsCollection = defineCollection({
  name: "merchants",
  label: "Merchants",
  fields: [
    { name: "name", type: "text", label: "Merchant Name", required: true },
    { name: "market", type: "relation", label: "Market", collection: "markets", required: true },
    { name: "location", type: "text", label: "Location" },
    { name: "verificationStatus", type: "select", label: "Verification Status", options: ["unverified", "verified", "suspended"], defaultValue: "unverified" },
    { name: "rating", type: "number", label: "Rating", defaultValue: 0 },
    { name: "logoUrl", type: "text", label: "Logo URL" },
  ],
})

// Categories collection
export const categoriesCollection = defineCollection({
  name: "categories",
  label: "Categories",
  fields: [
    { name: "name", type: "text", label: "Category Name", required: true },
    { name: "slug", type: "text", label: "Slug", required: true },
    { name: "market", type: "relation", label: "Market", collection: "markets", required: true },
    { name: "parent", type: "relation", label: "Parent Category", collection: "categories", required: false },
  ],
})

// Products collection
export const productsCollection = defineCollection({
  name: "products",
  label: "Products",
  fields: [
    { name: "title", type: "text", label: "Title", required: true },
    { name: "description", type: "text", label: "Description", required: true },
    { name: "market", type: "relation", label: "Market", collection: "markets", required: true },
    { name: "merchant", type: "relation", label: "Merchant", collection: "merchants", required: true },
    { name: "category", type: "relation", label: "Category", collection: "categories", required: false },
    { name: "basePrice", type: "number", label: "Base Price", required: true },
    { name: "currency", type: "text", label: "Currency", defaultValue: "USD" },
    { name: "sku", type: "text", label: "SKU", required: true },
    { name: "stock", type: "number", label: "Stock", defaultValue: 0 },
    { name: "status", type: "select", label: "Status", options: ["draft", "published", "archived"], defaultValue: "draft" },
    { name: "images", type: "text", label: "Images (JSON array)" },
    { name: "tags", type: "text", label: "Tags (JSON array)" },
    { name: "attributes", type: "text", label: "Attributes (JSON object)" },
  ],
})

// Variants collection
export const variantsCollection = defineCollection({
  name: "variants",
  label: "Product Variants",
  fields: [
    { name: "product", type: "relation", label: "Product", collection: "products", required: true },
    { name: "name", type: "text", label: "Variant Name", required: true },
    { name: "price", type: "number", label: "Price", required: true },
    { name: "sku", type: "text", label: "SKU", required: true },
    { name: "stock", type: "number", label: "Stock", defaultValue: 0 },
    { name: "attributes", type: "text", label: "Attributes (JSON object)" },
  ],
})

// Collections collection
export const collectionsCollection = defineCollection({
  name: "collections",
  label: "Product Collections",
  fields: [
    { name: "title", type: "text", label: "Collection Title", required: true },
    { name: "slug", type: "text", label: "Slug", required: true },
    { name: "market", type: "relation", label: "Market", collection: "markets", required: true },
    { name: "featured", type: "boolean", label: "Featured", defaultValue: false },
    { name: "products", type: "text", label: "Product IDs (JSON array)" },
  ],
})

export const collections = {
  markets: marketsCollection,
  merchants: merchantsCollection,
  categories: categoriesCollection,
  products: productsCollection,
  variants: variantsCollection,
  collections: collectionsCollection,
}
