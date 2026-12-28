// Shop settings for every product. Edit here, then run: node build.mjs
//
// THE SWITCH. While this is false, the sample prices, offers and delivery figures below show only in the preview build.
// The live build (node build.mjs --clean) leaves them out. Set it to true once every number below is right.
export const confirmed = false;

// PRICES in rupees per kg (per litre for oils, per gram for saffron): { 'Almond': 950, 'Coconut Oil': 240 }
// Real prices go here and always show. A product without one says "Price on request".
export const prices = {
};
// SAMPLES so the shop can be seen working. Not real prices.
export const samplePrices = {
  'Almond': 950, 'Cashew': 1050, 'Raisins': 480, 'Walnuts': 1200, 'Pistachios': 1250, 'Dates': 420, 'Figs (Anjeer)': 1300, 'Apricot': 900, 'Fox Nuts (Makhana)': 1400, 'Hazelnuts': 1300, 'Peanut': 220,
  'Sunflower Seeds': 380, 'Chia Seeds': 480, 'Flax Seed': 220, 'Pumpkin Seeds': 620, 'Green Gram': 160, 'Red Lentil': 130, 'Chickpeas (Dal)': 130, 'Pigeon Pea': 190, 'Black Gram': 170,
  'Finger Millet (Ragi)': 90, 'Pearl Millet (Bajra)': 80, 'Sorghum (Jowar)': 90, 'Basmati Rice': 160, 'Wheat': 60,
  'Black Pepper': 1100, 'Cardamom': 3600, 'Cumin': 480, 'Coriander': 260, 'Mustard Seeds': 180, 'Fennel Seeds': 380, 'Fenugreek': 200, 'Star Anise': 1200, 'Clove': 1400, 'Cinnamon': 900,
};
// DELIVERY (samples). Fee in rupees, free above an order value, and days by the first digits of the PIN code. First match wins.
export const delivery = { fee: 60, freeOver: 999, days: [['400', 1, 3], ['4', 3, 5], ['19', 7, 10], ['79', 7, 10], ['744', 8, 12], ['', 4, 7]] };
// PAYMENT OFFERS, for when online payment is added: [['5% off', 'when you pay online']]. Empty shows nothing.
export const payOffers = [];

// Units a buyer can order in. The price belongs to the first unit; the number is how many of it are in the unit.
const weight = [['kg', 1], ['tonne', 1000]];
// Products with a pack design are also sold by the pack
export const packSizes = [['200 g pack', .2], ['500 g pack', .5], ['1 kg pack', 1]];
export const units = (name, category, hasPack) => hasPack ? [...packSizes, ...weight] : name === 'Saffron' ? [['g', 1], ['kg', 1000]] : category === 'plant-based-oils' ? [['litre', 1]] : weight;

// OFFERS (samples): percent off for buying this many packs of the same product and size. Applies to every product with a pack.
export const offers = [{ buy: 2, off: 5 }, { buy: 3, off: 10 }];

// Colours of each pack: dark side, bright side, lettering
export const packColours = {
  'almond': ['#34101c', '#8f2433', '#f6cfae'],
  'cashew': ['#0a2a2e', '#13636b', '#f6e2bb'],
  'raisins': ['#2a0f2b', '#7b2a60', '#f4cfa6'],
  'pumpkin-seeds': ['#2c160b', '#c1531c', '#fbe2b4'],
  'green-gram': ['#0f281d', '#1d6b49', '#dfe6a0'],
  'red-lentil': ['#1b1a38', '#41408a', '#fbc9a0'],
  'walnuts': ['#10233f', '#1f5a94', '#f3dcb0'],
  'pistachios': ['#3a0f2c', '#b03a6a', '#f0e6b0'],
  'dates': ['#3a2408', '#c98a1b', '#fbeccb'],
  'figs-anjeer': ['#1d1636', '#5a3f8f', '#f3d9b0'],
  'apricot': ['#123047', '#2a7fb0', '#ffd8a0'],
  'fox-nuts-makhana': ['#4a1512', '#d1452f', '#fbe8cf'],
  'hazelnuts': ['#12302a', '#3f8f73', '#f7dfba'],
  'peanut': ['#2b2a10', '#8a8420', '#f8efc0'],
  'sunflower-seeds': ['#3b2a05', '#e0a312', '#fff0c4'],
  'chia-seeds': ['#2b1238', '#8a4bb0', '#ecd7f5'],
  'flax-seed': ['#0c2b33', '#2b8f93', '#fbe0c0'],
  'chickpeas-dal': ['#4a0f1f', '#c22f4a', '#ffe0a0'],
  'pigeon-pea': ['#0f2f1e', '#2d8a4a', '#ffe9a0'],
  'black-gram': ['#3a1c08', '#d97a1d', '#ffe8c4'],
  'finger-millet-ragi': ['#17233d', '#3c6fb5', '#f9d9c0'],
  'pearl-millet-bajra': ['#3c1230', '#a83a78', '#e9edc0'],
  'sorghum-jowar': ['#1b2f24', '#5a8a3a', '#fbf0cf'],
  'basmati-rice': ['#0f1f4a', '#2747a8', '#fbf4df'],
  'wheat': ['#3a1f0a', '#b5661c', '#ffe6b8'],
  'black-pepper': ['#5a0f12', '#d8322c', '#ffe6cf'],
  'cardamom': ['#0f3326', '#1f8a68', '#f1f0b8'],
  'cumin': ['#3f1509', '#c4491c', '#ffe2bd'],
  'coriander': ['#1f3310', '#6a9a22', '#f7f3c4'],
  'mustard-seeds': ['#4a3303', '#e9b31a', '#fff3cc'],
  'fennel-seeds': ['#2e1440', '#7b45a8', '#eaf0b8'],
  'fenugreek': ['#0b2d3d', '#1c7796', '#ffe0a0'],
  'star-anise': ['#1a1030', '#473a96', '#ffd2a8'],
  'clove': ['#4b1024', '#c23a62', '#ffdccb'],
  'cinnamon': ['#0e302f', '#1f7f78', '#ffd3a8'],
};

// Almond page. Figures are per 100 g: USDA FoodData Central, "Nuts, almonds", record 170567.
export const almondFacts = [
  ['Energy', 579, 'kcal'], ['Protein', 21.15, 'g'], ['Total fat', 49.93, 'g'], ['Saturated fat', 3.8, 'g', 1], ['Monounsaturated fat', 31.55, 'g', 1], ['Polyunsaturated fat', 12.33, 'g', 1],
  ['Carbohydrate', 21.55, 'g'], ['Dietary fibre', 12.5, 'g', 1], ['Total sugars', 4.35, 'g', 1], ['Cholesterol', 0, 'mg'], ['Sodium', 1, 'mg'],
  ['Vitamin E', 25.63, 'mg'], ['Magnesium', 270, 'mg'], ['Calcium', 269, 'mg'], ['Potassium', 733, 'mg'], ['Iron', 3.71, 'mg'],
];

// Name: [botanical name, what it is, what it is used for]
export const details = {
  'Aloe Vera': ['Aloe vera', 'A succulent plant with thick leaves that hold a clear gel.', 'Drinks, skin care and cosmetics'],
  'Arnica': ['Arnica montana', 'A yellow mountain flower. It is for use on the skin only and must not be eaten.', 'Creams, gels and infused oils'],
  'Asafoetida (Hing)': ['Ferula assa-foetida', 'A strong-smelling dried resin. A small pinch gives food a savoury, onion-like taste.', 'Dals, pickles and spice blends'],
  'Ashwagandha': ['Withania somnifera', 'The root of a small shrub, long used in Ayurveda.', 'Herbal powders, teas and extracts'],
  'Basil': ['Ocimum basilicum', 'A fragrant green herb with a sweet, slightly peppery taste.', 'Sauces, seasoning and infusions'],
  'Bay Leaves': ['Laurus nobilis', 'Aromatic leaves that give their flavour slowly in cooking.', 'Rice dishes, stews and stocks'],
  'Black Pepper': ['Piper nigrum', 'Dried peppercorns with a sharp, warm heat.', 'Seasoning, spice blends and meat processing'],
  'Brahmi': ['Bacopa monnieri', 'A small creeping herb that grows in wet ground, long used in Ayurveda.', 'Herbal powders, teas and hair oils'],
  'Cardamom': ['Elettaria cardamomum', 'Green pods with small, sweet and strongly scented seeds.', 'Tea, sweets, baking and spice blends'],
  'Chilli': ['Capsicum annuum', 'The hot pod behind the heat in most Indian cooking.', 'Curries, sauces, pickles and seasoning'],
  'Clove': ['Syzygium aromaticum', 'Dried flower buds with a strong, warm and slightly sweet taste.', 'Spice blends, baking and tea'],
  'Cinnamon': ['Cinnamomum verum', 'Dried inner bark with a sweet, woody scent.', 'Baking, drinks and spice blends'],
  'Coriander': ['Coriandrum sativum', 'A plant used for both its fresh leaves and its mild, citrus-like seeds.', 'Curries, chutneys and spice blends'],
  'Cumin': ['Cuminum cyminum', 'Small ridged seeds with an earthy, warm flavour that deepens when toasted.', 'Curries, rice, breads and spice blends'],
  'Curry Leaves': ['Murraya koenigii', 'Glossy, aromatic leaves that are usually fried in hot oil at the start of cooking.', 'South Indian dishes, chutneys and seasoning'],
  'Fennel Seeds': ['Foeniculum vulgare', 'Pale green seeds with a sweet, aniseed-like taste.', 'Mouth fresheners, tea, breads and spice blends'],
  'Fenugreek': ['Trigonella foenum-graecum', 'Hard golden seeds with a slightly bitter, maple-like flavour.', 'Pickles, curries and spice blends'],
  'Ginger': ['Zingiber officinale', 'A knobbly root with a fresh, hot flavour.', 'Cooking, tea, baking and drinks'],
  'Ginseng': ['Panax ginseng', 'A slow-growing root, long used in East Asian herbal traditions.', 'Teas, extracts and herbal blends'],
  'Mace': ['Myristica fragrans', 'The lacy red covering of the nutmeg seed, with a softer flavour than nutmeg.', 'Spice blends, sauces and baking'],
  'Mustard Seeds': ['Brassica juncea', 'Tiny round seeds that turn nutty when popped in hot oil.', 'Tempering, pickles and table mustard'],
  'Neem': ['Azadirachta indica', 'The very bitter leaves of the neem tree, long used in India.', 'Soaps, skin care and herbal powders'],
  'Nutmeg': ['Myristica fragrans', 'A hard seed that is grated for its warm, sweet flavour.', 'Baking, milk drinks and spice blends'],
  'Peppermint': ['Mentha × piperita', 'A cool, strongly scented mint.', 'Tea, confectionery and flavouring'],
  'Poppy Seed (Khas Khas)': ['Papaver somniferum', 'Very small, mild and nutty seeds that thicken sauces when ground.', 'Gravies, sweets and baking'],
  'Saffron': ['Crocus sativus', 'The dried red threads of the crocus flower. A few threads colour and scent a whole dish.', 'Rice, sweets, milk and tea'],
  'Sage': ['Salvia officinalis', 'Soft grey-green leaves with an earthy, savoury taste.', 'Seasoning, stuffing and infusions'],
  'Star Anise': ['Illicium verum', 'A star-shaped dried fruit with a sweet, liquorice-like scent.', 'Biryani, broths, tea and spice blends'],
  'Tamarind': ['Tamarindus indica', 'Brown pods with a sticky, sweet and sour pulp.', 'Chutneys, sambar, sauces and drinks'],
  'Almond': ['Prunus dulcis', 'A crisp nut with a mild, slightly sweet taste.', 'Snacking, sweets, baking and almond milk'],
  'Apricot': ['Prunus armeniaca', 'A soft orange stone fruit that keeps its sweet, tangy taste when dried.', 'Snacking, baking and jams'],
  'Cashew': ['Anacardium occidentale', 'A curved, creamy nut that grinds into a smooth paste.', 'Snacking, sweets and gravies'],
  'Chia Seeds': ['Salvia hispanica', 'Tiny seeds that swell into a soft gel when soaked.', 'Puddings, drinks, cereals and baking'],
  'Dates': ['Phoenix dactylifera', 'The soft, very sweet fruit of the date palm.', 'Snacking, sweets and natural sweetening'],
  'Figs (Anjeer)': ['Ficus carica', 'A sweet, chewy fruit full of tiny crunchy seeds.', 'Snacking, sweets and baking'],
  'Flax Seed': ['Linum usitatissimum', 'Flat, glossy brown seeds with a mild, nutty taste.', 'Breads, cereals and smoothies'],
  'Fox Nuts (Makhana)': ['Euryale ferox', 'The puffed seeds of a water lily. They are light and crunchy when roasted.', 'Roasted snacks, kheer and curries'],
  'Hazelnuts': ['Corylus avellana', 'Round nuts with a rich, sweet flavour.', 'Chocolate, spreads and baking'],
  'Peanut': ['Arachis hypogaea', 'A crunchy, protein-rich legume that is eaten as a nut.', 'Snacking, peanut butter and cooking'],
  'Pine Nut (Chilgoza)': ['Pinus gerardiana', 'Long, slender seeds from a Himalayan pine, with a soft, buttery taste.', 'Snacking, sweets and rice dishes'],
  'Pistachios': ['Pistacia vera', 'Bright green nuts in a split shell.', 'Snacking, ice cream and sweets'],
  'Pumpkin Seeds': ['Cucurbita pepo', 'Flat green seeds with a gentle, nutty taste.', 'Snacking, breads and cereals'],
  'Raisins': ['Vitis vinifera', 'Sweet dried grapes.', 'Snacking, sweets, baking and rice dishes'],
  'Sunflower Seeds': ['Helianthus annuus', 'Small, mild seeds that toast well.', 'Snacking, breads and cereals'],
  'Walnuts': ['Juglans regia', 'Large ridged nuts with a rich, slightly bitter taste.', 'Baking, snacking and desserts'],
  'Finger Millet (Ragi)': ['Eleusine coracana', 'A tiny reddish-brown grain that is usually ground into flour. It is naturally gluten-free.', 'Rotis, porridge, dosa and baking'],
  'Pearl Millet (Bajra)': ['Pennisetum glaucum', 'A small grey-green grain that grows well in dry land. It is naturally gluten-free.', 'Rotis, porridge and khichdi'],
  'Sorghum (Jowar)': ['Sorghum bicolor', 'A round, pale grain with a mild taste. It is naturally gluten-free.', 'Rotis, porridge and popped snacks'],
  'Black Gram': ['Vigna mungo', 'A small black bean with a creamy white centre, also called urad.', 'Dal makhani, idli, dosa and papad'],
  'Chickpeas (Dal)': ['Cicer arietinum', 'Chickpeas that are husked and split, also called chana dal.', 'Dals, snacks and gram flour'],
  'Green Gram': ['Vigna radiata', 'A small green bean that cooks quickly and sprouts well, also called moong.', 'Dals, sprouts, soups and khichdi'],
  'Pigeon Pea': ['Cajanus cajan', 'The pulse behind everyday toor dal.', 'Dals and sambar'],
  'Red Lentil': ['Lens culinaris', 'Small orange lentils that cook quickly and turn soft and golden, also called masoor.', 'Dals, soups and stews'],
  'Basmati Rice': ['Oryza sativa', 'A long-grain, fragrant rice that stays separate when cooked.', 'Biryani, pulao and plain rice'],
  'Wheat': ['Triticum aestivum', 'The grain behind most breads and rotis.', 'Flour, breads, rotis and semolina'],
  'Coconut Oil': ['Cocos nucifera', 'Oil from the white flesh of the coconut. It sets solid in cool weather.', 'Cooking, sweets, hair care and skin care'],
  'Groundnut Oil': ['Arachis hypogaea', 'Peanut oil with a mild, nutty taste. It copes well with high heat.', 'Deep frying and everyday cooking'],
  'Jojoba Oil': ['Simmondsia chinensis', 'A light liquid wax pressed from jojoba seeds. It is for cosmetic use and must not be eaten.', 'Skin care, hair care and cosmetics'],
  'Mustard Oil': ['Brassica juncea', 'A deep yellow oil with a sharp, pungent taste.', 'Pickles, curries and massage'],
  'Rice Bran Oil': ['Oryza sativa', 'A light, neutral oil from the outer layer of rice.', 'Frying and everyday cooking'],
  'Sesame Oil': ['Sesamum indicum', 'A golden oil with a warm, nutty taste, also called til or gingelly oil.', 'Cooking, dressings, pickles and massage'],
  'Soybean Oil': ['Glycine max', 'A neutral, pale oil used widely in food production.', 'Cooking, frying and food manufacturing'],
  'Sunflower Oil': ['Helianthus annuus', 'A light, pale oil with almost no taste.', 'Frying, baking and dressings'],
  'Sweet Almond Oil': ['Prunus dulcis', 'A light oil pressed from sweet almonds.', 'Skin care, massage and cosmetics'],
  'Apple': ['Malus domestica', 'A crisp, juicy fruit that travels and stores well.', 'Eating fresh, juice and baking'],
  'Bananas': ['Musa', 'A soft, sweet fruit that is picked green and ripens after harvest.', 'Eating fresh, chips and baking'],
  'Grapes': ['Vitis vinifera', 'Juicy table grapes that grow in bunches.', 'Eating fresh, juice and desserts'],
  'Mango': ['Mangifera indica', 'India’s best-loved summer fruit, sweet and richly scented.', 'Eating fresh, pulp, drinks and pickles'],
  'Onions': ['Allium cepa', 'A kitchen staple that is sharp when raw and sweet when cooked.', 'Cooking, salads and pickles'],
  'Papaya': ['Carica papaya', 'A soft orange fruit with a mild, sweet taste.', 'Eating fresh, juice and salads'],
  'Pineapple': ['Ananas comosus', 'A juicy tropical fruit with a sweet, sharp taste.', 'Eating fresh, juice and canning'],
  'Pomegranate': ['Punica granatum', 'A thick-skinned fruit packed with juicy red seeds.', 'Eating fresh, juice and garnishes'],
  'Herbal Infusions': ['', 'Dried herbs, flowers and leaves that are steeped in hot water like tea.', 'Hot and iced drinks'],
  'Green Tea': ['Camellia sinensis', 'Tea leaves that are heated soon after picking, so they stay green and taste fresh.', 'Hot tea, iced tea and blends'],
  'Coffee': ['Coffea', 'The roasted seeds of the coffee plant.', 'Filter coffee, espresso and instant coffee'],
  'Honey': ['', 'A natural sweetener made by bees from flower nectar.', 'Table use, drinks, baking and dressings'],
  'Organic Jaggery': ['', 'Unrefined sugar made by boiling cane juice until it sets, with a deep caramel taste.', 'Sweets, tea and everyday cooking'],
};
