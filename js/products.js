/* ==========================================================================
   RAJDIP BANGLES — PRODUCT CATALOGUE
   --------------------------------------------------------------------------
   To add a product: copy one { … } block, give it a NEW id, change the text,
   and drop its photo into assets/images/products/.
   The Collections page, product pages and homepage update automatically.

   category : "bangles" | "rings" | "coins" | "diamond" | "mens"
   metal    : "gold" | "silver" | "platinum"
   purity   : "24K" | "22K" | "18K" | "14K" | "999 Silver" | "925 Silver" | "Pt 950"
   weight   : approx. grams (number) — shown as "approx."
   images   : first image is the main one; add more for a gallery
   featured : true → shown on the homepage
   isNew    : true → "New" badge
   ========================================================================== */

window.CATEGORIES = [
  { id: "bangles", name: "Bangles", name_gu: "બંગડી", image: "assets/images/cat-bangles.jpg",
    blurb: "CNC-cut kadas, kangans & bridal sets", blurb_gu: "CNC કટ કડાં, કંગન અને બ્રાઇડલ સેટ" },
  { id: "rings", name: "Rings", name_gu: "વીંટી", image: "assets/images/cat-rings.jpg",
    blurb: "Everyday bands to statement rings", blurb_gu: "રોજિંદી થી ખાસ પ્રસંગની વીંટી" },
  { id: "diamond", name: "Diamond", name_gu: "ડાયમંડ", image: "assets/images/cat-diamond.jpg",
    blurb: "Solitaires, bands & diamond bangles", blurb_gu: "સોલિટેર, બેન્ડ અને ડાયમંડ બંગડી" },
  { id: "coins", name: "Coins & Bars", name_gu: "સિક્કા અને બાર", image: "assets/images/cat-coins.jpg",
    blurb: "24K gold & 999 silver for gifting", blurb_gu: "ભેટ માટે 24K સોનું અને 999 ચાંદી" },
  { id: "mens", name: "Men's", name_gu: "પુરુષો માટે", image: "assets/images/cat-mens.jpg",
    blurb: "Chains, kadas & bracelets", blurb_gu: "ચેન, કડાં અને બ્રેસલેટ" },
];

window.PRODUCTS = [
  /* ---------------- BANGLES ---------------- */
  {
    id: "rb-b01", category: "bangles", metal: "gold", purity: "22K", weight: 24.6,
    name: "Chakra CNC-Cut Bangle", name_gu: "ચક્ર CNC કટ બંગડી",
    sizes: "2.2 · 2.4 · 2.6 · 2.8",
    images: ["assets/images/products/b01.jpg"],
    description: "A slim 22K bangle with a diamond-cut pattern machined on our CNC line, so every facet catches the light at exactly the same angle. Sold single or as a pair.",
    description_gu: "અમારા CNC મશીન પર કોતરેલી ડાયમંડ-કટ ડિઝાઇનવાળી પાતળી 22K બંગડી — દરેક પાસું એકસરખું ચમકે છે. એક અથવા જોડીમાં ઉપલબ્ધ.",
    tags: ["CNC cut", "Daily wear"], featured: true, isNew: true,
  },
  {
    id: "rb-b02", category: "bangles", metal: "gold", purity: "22K", weight: 96,
    name: "Rajwadi Bridal Bangle Set", name_gu: "રજવાડી બ્રાઇડલ બંગડી સેટ",
    sizes: "Made to measure",
    images: ["assets/images/products/b02.jpg", "assets/images/bridal.jpg"],
    description: "A full bridal stack of 22K bangles with traditional nakshi work, made to measure for the bride. Mix in meenakari or stone-set pieces on request.",
    description_gu: "પરંપરાગત નકશી કામવાળો 22K બંગડીઓનો સંપૂર્ણ બ્રાઇડલ સેટ, દુલ્હનના માપ પ્રમાણે. વિનંતી પર મીનાકારી અથવા સ્ટોન વર્ક પણ.",
    tags: ["Bridal", "Made to measure"], featured: true,
  },
  {
    id: "rb-b03", category: "bangles", metal: "gold", purity: "18K", weight: 18.2,
    name: "Rose Lattice Cuff", name_gu: "રોઝ લેટિસ કફ",
    sizes: "Adjustable opening",
    images: ["assets/images/products/b03.jpg"],
    description: "An open cuff in 18K rose gold with three rows of CNC-milled beading. Light enough for every day, sharp enough for an evening out.",
    description_gu: "18K રોઝ ગોલ્ડમાં ત્રણ હરોળ CNC બીડિંગવાળું ખુલ્લું કફ. રોજ પહેરવા જેટલું હળવું, પ્રસંગ માટે એટલું જ આકર્ષક.",
    tags: ["Rose gold", "Lightweight"], featured: true, isNew: true,
  },
  {
    id: "rb-b04", category: "bangles", metal: "gold", purity: "22K", weight: 62,
    name: "Kangan Stack (Set of 6)", name_gu: "કંગન સેટ (6 નંગ)",
    sizes: "2.4 · 2.6 · 2.8",
    images: ["assets/images/products/b04.jpg", "assets/images/hero.jpg"],
    description: "Six coordinated 22K kangans with alternating textures — plain, ribbed and CNC-faceted — designed to be worn together or split into two sets.",
    description_gu: "છ મેળ ખાતા 22K કંગન — સાદા, લહેરિયા અને CNC પાસાવાળા. સાથે પહેરો અથવા બે સેટમાં વહેંચો.",
    tags: ["Set", "Festive"], featured: true,
  },
  {
    id: "rb-b05", category: "bangles", metal: "gold", purity: "22K", weight: 31.5,
    name: "Heritage Twin Bangles", name_gu: "હેરિટેજ ટ્વિન બંગડી",
    sizes: "2.4 · 2.6 · 2.8",
    images: ["assets/images/products/b05.jpg"],
    description: "A matched pair of 22K bangles with a softly domed profile and hand-finished edges — a quiet classic that pairs with everything.",
    description_gu: "ગોળાકાર આકાર અને હાથથી ફિનિશ કરેલી કિનારીવાળી 22K બંગડીની જોડી — દરેક પોશાક સાથે શોભે.",
    tags: ["Pair", "Classic"],
  },
  {
    id: "rb-b06", category: "bangles", metal: "silver", purity: "925 Silver", weight: 22,
    name: "Silver Charm Bangle", name_gu: "ચાંદી ચાર્મ બંગડી",
    sizes: "Adjustable",
    images: ["assets/images/products/b06.jpg"],
    description: "A delicate 925 sterling silver bangle with a single evil-eye charm. Rhodium-plated so it stays bright.",
    description_gu: "નજરિયા ચાર્મવાળી નાજુક 925 સ્ટર્લિંગ ચાંદીની બંગડી. ર્હોડિયમ પ્લેટિંગથી હંમેશા ચમકતી રહે.",
    tags: ["Silver", "Gifting"], isNew: true,
  },

  /* ---------------- DIAMOND ---------------- */
  {
    id: "rb-d01", category: "diamond", metal: "gold", purity: "18K", weight: 9.8,
    name: "Diamond Line Bangle", name_gu: "ડાયમંડ લાઇન બંગડી",
    sizes: "2.2 · 2.4 · 2.6",
    images: ["assets/images/products/d01.jpg"],
    description: "A fine 18K white-gold bangle channel-set with a single line of round diamonds. Diamond details and certificate shared on request.",
    description_gu: "ગોળ હીરાની એક હરોળવાળી 18K વ્હાઇટ ગોલ્ડ બંગડી. હીરાની વિગતો અને સર્ટિફિકેટ વિનંતી પર.",
    tags: ["Diamond", "White gold"], featured: true,
  },
  {
    id: "rb-d02", category: "diamond", metal: "gold", purity: "18K", weight: 3.6,
    name: "Classic Solitaire Ring", name_gu: "ક્લાસિક સોલિટેર વીંટી",
    sizes: "Ring sizes 6 – 22",
    images: ["assets/images/products/d02.jpg"],
    description: "A four-prong solitaire in 18K gold. Choose the diamond size and quality with us — we set it in our own workshop.",
    description_gu: "18K સોનામાં ચાર-પાંખિયાવાળી સોલિટેર વીંટી. હીરાનું કદ અને ગુણવત્તા અમારી સાથે પસંદ કરો — સેટિંગ અમારી વર્કશોપમાં.",
    tags: ["Solitaire", "Engagement"], featured: true,
  },
  {
    id: "rb-d03", category: "diamond", metal: "gold", purity: "18K", weight: 2.9,
    name: "Petal Diamond Band", name_gu: "પેટલ ડાયમંડ બેન્ડ",
    sizes: "Ring sizes 6 – 18",
    images: ["assets/images/products/d03.jpg"],
    description: "A slim 18K band crowned with a petal cluster of diamonds — made to stack.",
    description_gu: "હીરાના પાંખડી આકારના ઝૂમખાવાળો પાતળો 18K બેન્ડ — સ્ટેક કરવા માટે.",
    tags: ["Diamond", "Stackable"],
  },
  {
    id: "rb-d04", category: "diamond", metal: "platinum", purity: "Pt 950", weight: 4.2,
    name: "Platinum Station Band", name_gu: "પ્લેટિનમ સ્ટેશન બેન્ડ",
    sizes: "Ring sizes 8 – 24",
    images: ["assets/images/products/d04.jpg"],
    description: "Pt 950 platinum band with bezel-set diamonds spaced evenly around the finger. Made to order.",
    description_gu: "આંગળી ફરતે સરખા અંતરે બેઝલ-સેટ હીરાવાળો Pt 950 પ્લેટિનમ બેન્ડ. ઓર્ડર પ્રમાણે.",
    tags: ["Platinum", "Made to order"],
  },

  /* ---------------- RINGS ---------------- */
  {
    id: "rb-r01", category: "rings", metal: "gold", purity: "18K", weight: 4.1,
    name: "Twin Stone Crossover Ring", name_gu: "ટ્વિન સ્ટોન ક્રોસઓવર વીંટી",
    sizes: "Ring sizes 6 – 20",
    images: ["assets/images/products/r01.jpg"],
    description: "Two-tone 18K bypass ring holding a pair of brilliant stones — a modern 'you and me' design.",
    description_gu: "બે ચમકતા સ્ટોનવાળી ટુ-ટોન 18K બાયપાસ વીંટી — આધુનિક 'તું અને હું' ડિઝાઇન.",
    tags: ["Two-tone", "Gifting"], featured: true,
  },
  {
    id: "rb-r02", category: "rings", metal: "gold", purity: "18K", weight: 4.8,
    name: "Sapphire Halo Ring", name_gu: "નીલમ હેલો વીંટી",
    sizes: "Ring sizes 6 – 20",
    images: ["assets/images/products/r02.jpg"],
    description: "An oval blue sapphire wrapped in a halo of small stones, set in 18K gold.",
    description_gu: "નાના સ્ટોનના વર્તુળથી ઘેરાયેલ અંડાકાર નીલમ, 18K સોનામાં.",
    tags: ["Gemstone"],
  },
  {
    id: "rb-r03", category: "rings", metal: "gold", purity: "18K", weight: 7.4,
    name: "Two-Tone Couple Bands", name_gu: "ટુ-ટોન કપલ બેન્ડ",
    sizes: "Made to measure (pair)",
    images: ["assets/images/products/r03.jpg"],
    description: "A matching pair of yellow-and-white gold bands for him and her. Names or dates can be laser-engraved inside.",
    description_gu: "તેના અને તેણી માટે પીળા-સફેદ સોનાના મેળ ખાતા બેન્ડ. અંદર નામ અથવા તારીખ લેસરથી કોતરી શકાય.",
    tags: ["Couple", "Engraving"], isNew: true,
  },
  {
    id: "rb-r04", category: "rings", metal: "gold", purity: "22K", weight: 3.2,
    name: "Gift-Box Petite Ring", name_gu: "ગિફ્ટ બોક્સ પેટીટ વીંટી",
    sizes: "Ring sizes 6 – 18",
    images: ["assets/images/products/r04.jpg"],
    description: "A petite 22K ring with a single centre stone, packed in our signature gift box — a favourite for birthdays and anniversaries.",
    description_gu: "એક સ્ટોનવાળી નાજુક 22K વીંટી, અમારા ખાસ ગિફ્ટ બોક્સમાં — જન્મદિવસ અને એનિવર્સરી માટે પ્રિય.",
    tags: ["Gifting"],
  },

  /* ---------------- COINS ---------------- */
  {
    id: "rb-c01", category: "coins", metal: "gold", purity: "24K", weight: 10,
    name: "24K Gold Coin (999)", name_gu: "24K સોનાનો સિક્કો (999)",
    sizes: "1 g · 2 g · 5 g · 10 g · 20 g",
    images: ["assets/images/products/c01.jpg"],
    description: "Hallmarked 24K 999 gold coins for Dhanteras, weddings and gifting. Available with Lakshmi, Ganesh or plain designs.",
    description_gu: "ધનતેરસ, લગ્ન અને ભેટ માટે હોલમાર્ક 24K 999 સોનાના સિક્કા. લક્ષ્મી, ગણેશ અથવા સાદી ડિઝાઇનમાં.",
    tags: ["Investment", "Gifting"], featured: true,
  },
  {
    id: "rb-c02", category: "coins", metal: "gold", purity: "24K", weight: 50,
    name: "24K Gold Bar", name_gu: "24K સોનાની લગડી",
    sizes: "10 g · 20 g · 50 g · 100 g",
    images: ["assets/images/products/c02.jpg"],
    description: "Pure 24K gold bars for long-term savings, with purity and weight stamped on every bar.",
    description_gu: "લાંબા ગાળાની બચત માટે શુદ્ધ 24K સોનાની લગડી — દરેક પર શુદ્ધતા અને વજન અંકિત.",
    tags: ["Investment"],
  },
  {
    id: "rb-c03", category: "coins", metal: "silver", purity: "999 Silver", weight: 100,
    name: "999 Silver Coins", name_gu: "999 ચાંદીના સિક્કા",
    sizes: "10 g · 20 g · 50 g · 100 g",
    images: ["assets/images/products/c03.jpg"],
    description: "Fine 999 silver coins — the traditional gift for pujas, births and housewarmings. Bulk orders welcome.",
    description_gu: "શુદ્ધ 999 ચાંદીના સિક્કા — પૂજા, જન્મ અને ગૃહપ્રવેશ માટે પરંપરાગત ભેટ. જથ્થાબંધ ઓર્ડર સ્વીકાર્ય.",
    tags: ["Silver", "Bulk orders"],
  },

  /* ---------------- MEN'S ---------------- */
  {
    id: "rb-m01", category: "mens", metal: "gold", purity: "22K", weight: 58,
    name: "Men's Cuban Link Chain", name_gu: "પુરુષો માટે ક્યુબન લિંક ચેન",
    sizes: "20 · 22 · 24 inch",
    images: ["assets/images/products/m01.jpg"],
    description: "A bold, solid Cuban-link chain in 22K gold with a secure box clasp. Weight can be made to your budget.",
    description_gu: "મજબૂત બોક્સ ક્લેસ્પવાળી 22K સોનાની ભારે ક્યુબન-લિંક ચેન. તમારા બજેટ પ્રમાણે વજન.",
    tags: ["Chain", "Statement"], featured: true,
  },
  {
    id: "rb-m02", category: "mens", metal: "silver", purity: "925 Silver", weight: 45,
    name: "Men's Silver Kada", name_gu: "પુરુષો માટે ચાંદીનું કડું",
    sizes: "2.6 · 2.8 · 2.10",
    images: ["assets/images/products/m02.jpg"],
    description: "A heavy 925 silver kada with a CNC-cut rope edge. Also made in 22K gold to order.",
    description_gu: "CNC કટ દોરી જેવી કિનારીવાળું ભારે 925 ચાંદીનું કડું. ઓર્ડર પર 22K સોનામાં પણ.",
    tags: ["Kada", "CNC cut"], isNew: true,
  },
  {
    id: "rb-m03", category: "mens", metal: "gold", purity: "22K", weight: 21,
    name: "Braided Gold Bracelet", name_gu: "બ્રેઇડેડ ગોલ્ડ બ્રેસલેટ",
    sizes: "7 · 7.5 · 8 · 8.5 inch",
    images: ["assets/images/products/m03.jpg"],
    description: "Three strands of 22K gold woven into a flat braid, finished with an adjustable lobster clasp.",
    description_gu: "ત્રણ સેરને ગૂંથીને બનાવેલ સપાટ 22K સોનાનું બ્રેસલેટ, એડજસ્ટેબલ ક્લેસ્પ સાથે.",
    tags: ["Bracelet"],
  },
  {
    id: "rb-m04", category: "mens", metal: "gold", purity: "22K", weight: 14,
    name: "Pendant Chain Set", name_gu: "પેન્ડન્ટ ચેન સેટ",
    sizes: "20 · 22 inch",
    images: ["assets/images/products/m04.jpg"],
    description: "A fine 22K rope chain with a custom pendant — initials, a deity or your own design, cut on our CNC.",
    description_gu: "કસ્ટમ પેન્ડન્ટ સાથે 22K રોપ ચેન — નામના અક્ષર, ભગવાન અથવા તમારી પોતાની ડિઝાઇન, CNC પર કટ.",
    tags: ["Custom", "Pendant"],
  },
];
