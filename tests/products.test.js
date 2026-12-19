import { test } from "node:test";
import assert from "node:assert/strict";
import {
  products,
  categories,
  productById,
  ratingFor,
  money,
} from "../src/data/products.js";
test("Every product has a unique ID, category, price and image cell", () => {
  assert.equal(new Set(products.map((p) => p.id)).size, products.length);
  assert.equal(new Set(products.map((p) => p.cell)).size, products.length);
  for (const p of products) {
    assert.ok(p.price > 0);
    assert.ok(categories.some((c) => c.name === p.category));
    assert.equal(productById(p.id), p);
  }
});
test("Rating responds to new reviews, excludes illustrative examples", () => {
  const p = products[0];
  assert.equal(ratingFor(p, []), p.rating);
  assert.equal(
    ratingFor(p, [
      { productId: p.id, rating: 1, demo: true },
      { productId: p.id, rating: 5 },
      { productId: p.id, rating: 3 },
    ]),
    4,
  );
});
test("Cart price calculation and formatting", () => {
  const items = [
    { product: products[0], quantity: 2 },
    { product: products[1], quantity: 1 },
  ];
  const sum = items.reduce((s, x) => s + x.product.price * x.quantity, 0);
  assert.equal(sum, 8070);
  assert.match(money(sum), /8\s070 ₽/);
});
