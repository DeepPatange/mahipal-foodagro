# Mahipal Agri and Food Products website

A static shop site. It needs Node and nothing else.

- `npm run build` makes the live site in `dist/`. Host that folder.
- `npm run preview` makes a preview in `dist/` that also shows the **sample** prices, offers and delivery times. Do not publish it.

Prices, offers and delivery settings are in `content/shop.mjs`. Once every number there is right, set `confirmed = true` and the live site will show them.

Pages and templates are in `build.mjs`, styles and scripts in `src/`.
