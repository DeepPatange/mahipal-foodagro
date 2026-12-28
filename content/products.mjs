// The product range. Edit names here, then run: node build.mjs
// Each product uses the photo src/assets/products/<name-in-lowercase-with-dashes>.jpg
export const slug = n => n.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
export const categories = [
  { slug: 'herbs-spices-medicinal-plants', name: 'Herbs, spices and medicinal plants', short: 'Herbs and spices', lead: ["Black Pepper","Cardamom","Chilli","Saffron","Cumin","Cinnamon"], items: [
    'Aloe Vera', 'Arnica', 'Asafoetida (Hing)', 'Ashwagandha', 'Basil', 'Bay Leaves', 'Black Pepper', 'Brahmi', 'Cardamom', 'Chilli', 'Clove', 'Cinnamon', 'Coriander', 'Cumin', 'Curry Leaves', 'Fennel Seeds', 'Fenugreek', 'Ginger', 'Ginseng', 'Mace', 'Mustard Seeds', 'Neem', 'Nutmeg', 'Peppermint', 'Poppy Seed (Khas Khas)', 'Saffron', 'Sage', 'Star Anise', 'Tamarind',
  ]},
  { slug: 'dry-fruits-nuts-seeds', name: 'Dry fruits, nuts and seeds', short: 'Dry fruits and nuts', items: [
    'Almond', 'Apricot', 'Cashew', 'Chia Seeds', 'Dates', 'Figs (Anjeer)', 'Flax Seed', 'Fox Nuts (Makhana)', 'Hazelnuts', 'Peanut', 'Pine Nut (Chilgoza)', 'Pistachios', 'Pumpkin Seeds', 'Raisins', 'Sunflower Seeds', 'Walnuts',
  ]},
  { slug: 'cereals-millets-pulses', name: 'Cereals, millets and pulses', short: 'Cereals and pulses', items: [
    'Finger Millet (Ragi)', 'Pearl Millet (Bajra)', 'Sorghum (Jowar)', 'Black Gram', 'Chickpeas (Dal)', 'Green Gram', 'Pigeon Pea', 'Red Lentil', 'Basmati Rice', 'Wheat',
  ]},
  { slug: 'plant-based-oils', name: 'Plant-based oils', short: 'Oils', items: [
    'Coconut Oil', 'Groundnut Oil', 'Jojoba Oil', 'Mustard Oil', 'Rice Bran Oil', 'Sesame Oil', 'Soybean Oil', 'Sunflower Oil', 'Sweet Almond Oil',
  ]},
  { slug: 'fresh-fruits-vegetables', name: 'Fresh fruits and vegetables', short: 'Fresh produce', items: [
    'Apple', 'Bananas', 'Grapes', 'Mango', 'Onions', 'Papaya', 'Pineapple', 'Pomegranate',
  ]},
  { slug: 'beverages-tea-coffee', name: 'Tea, coffee and infusions', short: 'Tea and coffee', items: [
    'Herbal Infusions', 'Green Tea', 'Coffee',
  ]},
  { slug: 'honey-jaggery-sweeteners', name: 'Honey and jaggery', short: 'Honey and jaggery', items: [
    'Honey', 'Organic Jaggery',
  ]},
];
