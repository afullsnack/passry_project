import { relations } from "drizzle-orm";
import {
  index,
  integer,
  real,
  sqliteTable,
  text,
} from "drizzle-orm/sqlite-core";
import { createSelectSchema } from "drizzle-zod";

import { user } from "./auth-schema";
import { market, product, variant } from "./store-schema";

// Carts
export const cart = sqliteTable("cart", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  marketId: text("market_id")
    .notNull()
    .references(() => market.id, { onDelete: "cascade" }),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
}, (table) => [
  index("cart_user_idx").on(table.userId),
]);

export const selectCartSchema = createSelectSchema(cart);
export const insertCartSchema = createSelectSchema(cart)
  .required({
    userId: true,
    marketId: true,
  })
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  });
export const patchCartSchema = insertCartSchema.partial();

// Cart Items
export const cartItem = sqliteTable("cart_item", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  cartId: text("cart_id")
    .notNull()
    .references(() => cart.id, { onDelete: "cascade" }),
  productId: text("product_id")
    .notNull()
    .references(() => product.id, { onDelete: "cascade" }),
  variantId: text("variant_id").references(() => variant.id, { onDelete: "cascade" }),
  quantity: integer("quantity").notNull().default(1),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
}, (table) => [
  index("cart_item_cart_idx").on(table.cartId),
  index("cart_item_product_idx").on(table.productId),
]);

export const selectCartItemSchema = createSelectSchema(cartItem);
export const insertCartItemSchema = createSelectSchema(cartItem)
  .required({
    cartId: true,
    productId: true,
  })
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  });
export const patchCartItemSchema = insertCartItemSchema.partial();

// Orders
export const order = sqliteTable("order", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  marketId: text("market_id")
    .notNull()
    .references(() => market.id, { onDelete: "cascade" }),
  total: real("total").notNull(),
  currency: text("currency").notNull().default("USD"),
  status: text("status").notNull().default("pending"), // pending, paid, shipped, cancelled, refunded
  paymentId: text("payment_id"), // external payment provider reference
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
}, (table) => [
  index("order_user_idx").on(table.userId),
  index("order_market_idx").on(table.marketId),
  index("order_status_idx").on(table.status),
]);

export const selectOrderSchema = createSelectSchema(order);
export const insertOrderSchema = createSelectSchema(order)
  .required({
    userId: true,
    marketId: true,
  })
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  });
export const patchOrderSchema = insertOrderSchema.partial();

// Order Items
export const orderItem = sqliteTable("order_item", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  orderId: text("order_id")
    .notNull()
    .references(() => order.id, { onDelete: "cascade" }),
  productId: text("product_id")
    .notNull()
    .references(() => product.id, { onDelete: "cascade" }),
  variantId: text("variant_id").references(() => variant.id, { onDelete: "cascade" }),
  quantity: integer("quantity").notNull().default(1),
  price: real("price").notNull(), // snapshot price at time of order
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
}, (table) => [
  index("order_item_order_idx").on(table.orderId),
  index("order_item_product_idx").on(table.productId),
]);

export const selectOrderItemSchema = createSelectSchema(orderItem);
export const insertOrderItemSchema = createSelectSchema(orderItem)
  .required({
    orderId: true,
    productId: true,
  })
  .omit({
    id: true,
    createdAt: true,
  });
export const patchOrderItemSchema = insertOrderItemSchema.partial();

// Relations
export const cartRelations = relations(cart, ({ one, many }) => ({
  user: one(user, {
    fields: [cart.userId],
    references: [user.id],
  }),
  market: one(market, {
    fields: [cart.marketId],
    references: [market.id],
  }),
  items: many(cartItem),
}));

export const cartItemRelations = relations(cartItem, ({ one }) => ({
  cart: one(cart, {
    fields: [cartItem.cartId],
    references: [cart.id],
  }),
  product: one(product, {
    fields: [cartItem.productId],
    references: [product.id],
  }),
  variant: one(variant, {
    fields: [cartItem.variantId],
    references: [variant.id],
  }),
}));

export const orderRelations = relations(order, ({ one, many }) => ({
  user: one(user, {
    fields: [order.userId],
    references: [user.id],
  }),
  market: one(market, {
    fields: [order.marketId],
    references: [market.id],
  }),
  items: many(orderItem),
}));

export const orderItemRelations = relations(orderItem, ({ one }) => ({
  order: one(order, {
    fields: [orderItem.orderId],
    references: [order.id],
  }),
  product: one(product, {
    fields: [orderItem.productId],
    references: [product.id],
  }),
  variant: one(variant, {
    fields: [orderItem.variantId],
    references: [variant.id],
  }),
}));
