export const CATEGORIES = [
  'Grains & Pulses',
  'Spices',
  'Oils & Ghee',
  'Snacks & Namkeen',
  'Daily Essentials',
  'Dairy & Beverages',
];

export const INITIAL_PRODUCTS = [
  // Grains & Pulses
  { id: 'p1',  name: 'Basmati Rice',        category: 'Grains & Pulses',   price: 85,   unit: '1 kg',   stock: 50, emoji: '🌾', description: 'Premium long-grain basmati rice, aged for perfect aroma.' },
  { id: 'p2',  name: 'Toor Dal',             category: 'Grains & Pulses',   price: 130,  unit: '1 kg',   stock: 40, emoji: '🫘', description: 'Fresh toor dal, rich in protein and easy to cook.' },
  { id: 'p3',  name: 'Chana Dal',            category: 'Grains & Pulses',   price: 110,  unit: '1 kg',   stock: 35, emoji: '🫘', description: 'Split Bengal gram, perfect for dal and chana chaat.' },
  { id: 'p4',  name: 'Wheat Flour (Atta)',   category: 'Grains & Pulses',   price: 55,   unit: '2 kg',   stock: 60, emoji: '🌾', description: 'Whole wheat flour for soft rotis and parathas.' },
  { id: 'p5',  name: 'Moong Dal',            category: 'Grains & Pulses',   price: 140,  unit: '1 kg',   stock: 30, emoji: '🫘', description: 'Yellow moong dal, ideal for khichdi and dal tadka.' },
  { id: 'p6',  name: 'Rajma (Kidney Beans)', category: 'Grains & Pulses',   price: 150,  unit: '1 kg',   stock: 25, emoji: '🫘', description: 'Red kidney beans for authentic Punjabi rajma.' },

  // Spices
  { id: 'p7',  name: 'Haldi (Turmeric)',     category: 'Spices',            price: 40,   unit: '200 g',  stock: 80, emoji: '🟡', description: 'Pure turmeric powder with high curcumin content.' },
  { id: 'p8',  name: 'Lal Mirch Powder',     category: 'Spices',            price: 50,   unit: '200 g',  stock: 70, emoji: '🌶️', description: 'Fiery red chili powder for that perfect spice kick.' },
  { id: 'p9',  name: 'Dhaniya Powder',       category: 'Spices',            price: 45,   unit: '200 g',  stock: 65, emoji: '🌿', description: 'Freshly ground coriander powder, aromatic and flavorful.' },
  { id: 'p10', name: 'Garam Masala',         category: 'Spices',            price: 60,   unit: '100 g',  stock: 50, emoji: '🧄', description: 'Authentic blend of whole spices, ground fresh daily.' },
  { id: 'p11', name: 'Jeera (Cumin Seeds)',  category: 'Spices',            price: 70,   unit: '200 g',  stock: 60, emoji: '🌿', description: 'Whole cumin seeds for tempering and flavor.' },
  { id: 'p12', name: 'Kali Mirch',           category: 'Spices',            price: 80,   unit: '100 g',  stock: 45, emoji: '⚫', description: 'Whole black pepper, freshly harvested and sun-dried.' },

  // Oils & Ghee
  { id: 'p13', name: 'Soyabean Oil',         category: 'Oils & Ghee',       price: 145,  unit: '1 L',    stock: 40, emoji: '🫙', description: 'Light refined soyabean cooking oil.' },
  { id: 'p14', name: 'Desi Ghee',            category: 'Oils & Ghee',       price: 550,  unit: '500 ml', stock: 20, emoji: '🧈', description: 'Pure cow ghee, rich aroma and golden color.' },
  { id: 'p15', name: 'Mustard Oil',          category: 'Oils & Ghee',       price: 160,  unit: '1 L',    stock: 30, emoji: '🫙', description: 'Kachi ghani mustard oil for authentic Indian flavor.' },
  { id: 'p16', name: 'Sunflower Oil',        category: 'Oils & Ghee',       price: 135,  unit: '1 L',    stock: 35, emoji: '🌻', description: 'Light sunflower oil, heart-healthy choice.' },

  // Snacks & Namkeen
  { id: 'p17', name: 'Aloo Bhujia',          category: 'Snacks & Namkeen',  price: 30,   unit: '200 g',  stock: 50, emoji: '🍟', description: 'Crispy potato sev, perfect evening snack.' },
  { id: 'p18', name: 'Mixture Namkeen',      category: 'Snacks & Namkeen',  price: 35,   unit: '200 g',  stock: 45, emoji: '🥜', description: 'Spicy and crunchy mixed namkeen.' },
  { id: 'p19', name: 'Biscuits (Marie)',     category: 'Snacks & Namkeen',  price: 25,   unit: '1 pack', stock: 60, emoji: '🍪', description: 'Light and crispy marie biscuits for chai time.' },
  { id: 'p20', name: 'Kurkure',              category: 'Snacks & Namkeen',  price: 20,   unit: '1 pack', stock: 80, emoji: '🌽', description: 'Masala-spiced corn puffs, kids\' favorite.' },

  // Daily Essentials
  { id: 'p21', name: 'Surf Excel',           category: 'Daily Essentials',  price: 110,  unit: '500 g',  stock: 40, emoji: '🧺', description: 'Advanced washing powder for brilliant clean clothes.' },
  { id: 'p22', name: 'Lifebuoy Soap',        category: 'Daily Essentials',  price: 30,   unit: '1 bar',  stock: 70, emoji: '🧼', description: 'Germ protection antibacterial soap.' },
  { id: 'p23', name: 'Colgate Toothpaste',   category: 'Daily Essentials',  price: 65,   unit: '100 g',  stock: 50, emoji: '🦷', description: 'Cavity protection toothpaste for the whole family.' },
  { id: 'p24', name: 'Matchbox',             category: 'Daily Essentials',  price: 5,    unit: '1 box',  stock: 100, emoji: '🔥', description: 'Safety matchbox for daily use.' },

  // Dairy & Beverages
  { id: 'p25', name: 'Tata Tea Premium',     category: 'Dairy & Beverages', price: 95,   unit: '250 g',  stock: 45, emoji: '🍵', description: 'Bold Assam tea blend for a perfect masala chai.' },
  { id: 'p26', name: 'Nescafé Classic',      category: 'Dairy & Beverages', price: 110,  unit: '50 g',   stock: 30, emoji: '☕', description: 'Rich and aromatic instant coffee granules.' },
  { id: 'p27', name: 'Amul Butter',          category: 'Dairy & Beverages', price: 55,   unit: '100 g',  stock: 25, emoji: '🧈', description: 'Fresh Amul pasteurised table butter.' },
  { id: 'p28', name: 'Bournvita',            category: 'Dairy & Beverages', price: 180,  unit: '500 g',  stock: 20, emoji: '🍫', description: 'Chocolate health drink for growing kids.' },
];
