// ============================================================
//  SHOP CONFIGURATION  —  edit this file only
//  Every non-empty field is automatically displayed on the site
// ============================================================
const SHOP = {
  name:     "Glamour Studio",
  tagline:  "Premium Unisex Salon — Look Good, Feel Great",
  logo:     "images/logo.png",

  phone:     "+91 98765 43210",
  whatsapp:  "919876543210",        // digits only, no + or spaces
  email:     "hello@glamourstudio.in",
  website:   "https://glamourstudio.in",

  address: {
    line1:   "Shop No. 5, Green Park Complex",
    line2:   "Near City Mall, MG Road",
    city:    "Bangalore",
    state:   "Karnataka",
    pincode: "560001",
  },

  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzUnNDAuNiJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin",
  googleMapsLink:  "https://maps.google.com/?q=12.9716,77.5946",

  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 8:00 PM" },
    { days: "Sunday",            time: "10:00 AM – 6:00 PM" },
  ],

  social: {
    whatsapp:  "https://wa.me/919876543210",
    instagram: "https://instagram.com/glamourstudio",
    facebook:  "https://facebook.com/glamourstudio",
    youtube:   "",
  },

  currency: "₹",

  homeService: {
    enabled:     true,
    label:       "Home / Doorstep Service",
    desc:        "We come to your location",
    extraCharge: 150,
    chargeLabel: "Travel Charge",
  },

  gallery: [
    { image: "images/gallery/salon-interior.jpg",  caption: "Our Salon Interior" },
    { image: "images/gallery/styling-station.jpg", caption: "Styling Station" },
    { image: "images/gallery/women-styling.jpg",   caption: "Hair Styling" },
    { image: "images/gallery/kids-zone.jpg",       caption: "Kids Zone" },
    { image: "images/gallery/men-grooming.jpg",    caption: "Men's Grooming" },
    { image: "images/gallery/products.jpg",        caption: "Premium Products" },
  ],

  // "luxury-burgundy" | "emerald-spa" | "midnight-gold" | "blush-rose"
  theme: "luxury-burgundy",

  // Leave "" to hide the announcement banner
  announcement: "✨ Special: 20% off all bridal packages this month! Call us to book.",
};
