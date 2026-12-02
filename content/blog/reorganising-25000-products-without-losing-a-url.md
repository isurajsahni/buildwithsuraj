---
title: Reorganising 25,185 products without losing a URL
summary: How a title parser, additive categories and scripted database changes took a WooCommerce catalogue from 3 categories to 152 with zero broken links.
category: Technical SEO
status: draft
---

This is an outline for an article based on the Elite Manuals project. It is not published yet.

## The problem with a flat catalogue

- 25,185 products in three categories, so there were no pages for the searches people actually make, such as "excavator service manual".
- Pagination on `?product-page=N` URLs, each declaring page 1 as canonical, left about 1,260 product pages hard for Google to reach.

## Reading structure out of product titles

- Every title already contained brand, model, machine type, manual type and serial edition, just not as data.
- A parser turned those fragments into fields, which gave 149 new categories built on three patterns.

```js
// Sketch of the idea, not the production parser
const pattern = /^(?<brand>[A-Z][\w-]+)\s+(?<model>[\w-]+)\s+(?<machine>.+?)\s+(?<type>Service|Parts|Operator)\s+Manual/i;

function parseTitle(title) {
  const match = title.match(pattern);
  return match ? { ...match.groups } : null;
}
```

## Additive, never destructive

- Products were added to new categories and never moved, so no product URL changed and none needed a redirect.
- Pagination moved to `/page/N/` with 301 redirects to the same products in the same order.

## Shipping changes to a live store

- Importing a local database would have wiped live orders and customers, so every change was written as a repeatable script.

## Proving nothing broke

- All 25,203 original URLs checked against the database, 1,815 pages loaded over HTTP and 1,861 links and assets crawled.
