---
title: From 17.3 MB to 3.6 MB on a WooCommerce home page
summary: Where the weight hid on a beauty brand's store, and the image pipeline that keeps it from coming back.
category: Performance
status: draft
---

This is an outline for an article based on the JAVIQ store rebuild. It is not published yet.

## Measuring first

- The home page weighed 17.3 MB on a phone before any changes. Most of it was full-size banners and product photography.

## Replacing what was already uploaded

- Full-size banners and photos were swapped for optimised WebP copies, sized for where they are shown.
- Separate desktop and phone hero banners mean phones never download the desktop image.

## Stopping it from coming back

- New uploads are saved as WebP automatically, so the client can keep adding products without undoing the work.

## The checkout fix nobody sees

- Cash on delivery charges used to take about 1.9 seconds to appear because WooCommerce waited before recalculating.
- Requesting totals as soon as the payment method changes brought that down to 0.7 seconds.

```js
// Sketch: ask WooCommerce for fresh totals as soon as the method changes
document.addEventListener("change", (event) => {
  if (event.target.name === "payment_method") {
    jQuery(document.body).trigger("update_checkout");
  }
});
```
