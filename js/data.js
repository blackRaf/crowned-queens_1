/* Everything you are likely to change lives here: contacts, prices, photos, products. */
window.SITE = {
  business: {
    phone: "343-596-3316",
    email: "titololuwa34@gmail.com",
    instagram: "braids_by_tito",
    cities: ["Ottawa, ON", "Winnipeg, MB", "Brandon, MB"]
  },

  // Prices by size. Source: the April 27 price list.
  sized: [
    { name: "Knotless braids",    small: "$119–149", medium: "$79–99", large: "$49–69" },
    { name: "Box braids",         small: "$79–99",   medium: "$69–79", large: "$39–69" },
    { name: "Goddess braids",     small: "$119–149", medium: "$79–99", large: "$49–69" },
    { name: "Fulani braids",      small: "$99–119",  medium: "$69–89", large: "$39–59" },
    { name: "Ghana weaving",      small: "$89–119",  medium: "$79–99", large: "$39–69" },
    { name: "Senegalese twists",  small: "$119–149", medium: "$79–99", large: "$39–69" },
    { name: "Passion twists",     small: "$89–99",   medium: "$69–79", large: "$39–59" }
  ],

  flat: [
    { name: "Cornrows, straight back (4–6)",  price: "$19" },
    { name: "Cornrows, straight back (8–12)", price: "$29" },
    { name: "Cornrow designs and stitch braids", price: "$39–59" },
    { name: "Crochet braids", price: "$49–89" },
    { name: "Kids’ braids (30% off prices)", price: "$15–99" }
  ],

  // Add your own client photos here: drop the file in assets/img and add a line.
  gallery: [
    { src: "assets/img/crowns.webp",   w: 710, h: 592, alt: "Two women wearing full, rounded natural hair", caption: "Natural crowns" },
    { src: "assets/img/bantu.webp",    w: 245, h: 266, alt: "Two women with Bantu knots and cornrows, embracing", caption: "Bantu knots and cornrows" },
    { src: "assets/img/heritage.webp", w: 238, h: 413, alt: "Archival photo of women braiding one another’s hair", caption: "Braiding, hand to hand" }
  ],

  products: [
    { name: "Dr. Ives Coconut Oil Conditioner", price: "$7.99 small, $12.99 large", image: "assets/img/product-coconut.webp", alt: "Dr. Ives Coconut Oil Conditioner advert" },
    { name: "Nonstop Herbal Oil for Men", price: "$14.99", image: "assets/img/product-nonstop.webp", alt: "Nonstop Herbal Oil for Men advert" }
  ]
};
