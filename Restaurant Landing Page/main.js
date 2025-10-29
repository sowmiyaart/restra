// Language Switcher
const translations = {
  en: {
    "nav-brand": "The Friendly Fork",
    "hero-title": "Welcome to The Friendly Fork",
    "hero-subtitle": "Enjoy delicious food in the heart of Paris!",
    "about-title": "Our Story",
    "about-text": "At The Friendly Fork, we believe that great food brings people together. Our journey began with a simple idea: to create a cozy space where friends and families could share delicious meals and make lasting memories. Inspired by flavors from around the world and a love for warm hospitality, we built our restaurant in the heart of Paris. Every dish on our menu is prepared with care, passion, and the freshest ingredients. Whether you’re joining us for a quick lunch or a special celebration, we’re here to make you feel at home. Welcome to The Friendly Fork—where every meal is served with a smile!",
    "menu-title": "Menu Highlights",
    "dish-burger": "Loaded Veggie Burger",
    "desc-burger": "House-made veggie patty stacked with lettuce, tomato, onion, and tangy sauce.",
    "price-burger": "€12",
    "dish-paneer": "Spicy Paneer Tikka",
    "desc-paneer": "Cubes of paneer cheese marinated in spices and grilled, served with mint chutney.",
    "price-paneer": "€8",
    "dish-lava": "Warm Chocolate Lava Cake",
    "desc-lava": "Individual chocolate cake with a gooey molten center, served with vanilla ice cream.",
    "price-lava": "€7",
    "testimonial-title": "Testimonials",
    "testimonial-1": "“The food was absolutely delicious and the atmosphere was so inviting!”",
    "reviewer-1": "Sophie Laurent",
    "testimonial-2": "“Best veggie burger I’ve ever tasted. Will come again!”",
    "reviewer-2": "Emily Carter",
    "testimonial-3": "“The staff are friendly and the food is excellent.”",
    "reviewer-3": "Isabella Martínez",
    "contact-title": "Contact & Location",
    "address-title": "Address",
    "address-text": "Place de la Concorde, 75008 Paris, France",
    "phone-title": "Phone",
    "phone-text": "+33 1 23 45 67 89",
    "email-title": "Email",
    "email-text": "friendlyfork@gmail.com",
    "form-name-label": "Name",
    "form-email-label": "Email",
    "form-message-label": "Message",
    "form-submit-btn": "Send Message"
  },
  fr: {
    "nav-brand": "The Friendly Fork",
    "hero-title": "Bienvenue à The Friendly Fork",
    "hero-subtitle": "Savourez une cuisine délicieuse au cœur de Paris !",
    "about-title": "Notre Histoire",
    "about-text": "Chez The Friendly Fork, nous croyons que la bonne cuisine rassemble les gens. Notre aventure a commencé avec une idée simple : créer un endroit chaleureux où amis et familles peuvent partager des plats savoureux et des souvenirs inoubliables. Inspirés par des saveurs du monde entier et une passion pour l’hospitalité, nous avons ouvert notre restaurant au cœur de Paris. Chaque plat est préparé avec soin, passion et les meilleurs ingrédients. Que vous veniez pour un déjeuner rapide ou une occasion spéciale, nous vous accueillons comme chez vous. Bienvenue à The Friendly Fork—où chaque repas est servi avec le sourire !",
    "menu-title": "Sélection du Menu",
    "dish-burger": "Burger Végétarien Gourmand",
    "desc-burger": "Galette végétarienne maison, salade, tomate, oignon et sauce relevée.",
    "price-burger": "12€",
    "dish-paneer": "Paneer Tikka Épicé",
    "desc-paneer": "Cubes de paneer marinés aux épices et grillés, servis avec chutney à la menthe.",
    "price-paneer": "8€",
    "dish-lava": "Moelleux au Chocolat",
    "desc-lava": "Petit gâteau au chocolat au cœur fondant, servi avec glace vanille.",
    "price-lava": "7€",
    "testimonial-title": "Avis de Clients",
    "testimonial-1": "« La cuisine était absolument délicieuse et l’ambiance très accueillante ! »",
    "reviewer-1": "Sophie Laurent",
    "testimonial-2": "« Le meilleur burger végétarien que j’ai goûté. Je reviendrai ! »",
    "reviewer-2": "Emily Carter",
    "testimonial-3": "« Le personnel est chaleureux et la cuisine est excellente. »",
    "reviewer-3": "Isabella Martínez",
    "contact-title": "Contact & Adresse",
    "address-title": "Adresse",
    "address-text": "Place de la Concorde, 75008 Paris, France",
    "phone-title": "Téléphone",
    "phone-text": "+33 1 23 45 67 89",
    "email-title": "Email",
    "email-text": "friendlyfork@gmail.com",
    "form-name-label": "Nom",
    "form-email-label": "Email",
    "form-message-label": "Message",
    "form-submit-btn": "Envoyer"
  }
};

function setLanguage(lang) {
  Object.keys(translations[lang]).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = translations[lang][id];
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setLanguage('en');
  const langEnBtn = document.getElementById('lang-en');
  const langFrBtn = document.getElementById('lang-fr');
  if (langEnBtn && langFrBtn) {
    langEnBtn.onclick = () => setLanguage('en');
    langFrBtn.onclick = () => setLanguage('fr');
  }
});