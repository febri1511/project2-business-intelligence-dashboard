// Generate realistic business dataset with 5000+ rows
const regions = ['Jakarta', 'Bogor', 'Bandung', 'Surabaya', 'Medan'];
const cities = {
  Jakarta: ['Jakarta Pusat', 'Jakarta Selatan', 'Jakarta Barat', 'Jakarta Timur', 'Jakarta Utara'],
  Bogor: ['Bogor Kota', 'Cibinong', 'Depok', 'Sentul', 'Cileungsi'],
  Bandung: ['Bandung Kota', 'Cimahi', 'Lembang', 'Garut', 'Cianjur'],
  Surabaya: ['Surabaya Pusat', 'Sidoarjo', 'Gresik', 'Malang', 'Mojokerto'],
  Medan: ['Medan Kota', 'Binjai', 'Deli Serdang', 'Langkat', 'Tebing Tinggi']
};

const segments = ['Consumer', 'Corporate', 'Home Office'];
const paymentMethods = ['Credit Card', 'Bank Transfer', 'E-Wallet', 'Cash on Delivery', 'Debit Card'];

const categories = {
  Technology: {
    subCategories: ['Phones', 'Laptops', 'Accessories', 'Tablets', 'Printers'],
    products: {
      Phones: ['iPhone 15 Pro', 'Samsung Galaxy S24', 'Xiaomi 14', 'OPPO Find X7', 'Vivo X100'],
      Laptops: ['MacBook Pro M3', 'ThinkPad X1 Carbon', 'ASUS ROG Strix', 'HP Spectre x360', 'Dell XPS 15'],
      Accessories: ['AirPods Pro', 'Logitech MX Master', 'Samsung T7 SSD', 'Anker PowerBank', 'USB-C Hub'],
      Tablets: ['iPad Pro 12.9', 'Samsung Galaxy Tab S9', 'Xiaomi Pad 6', 'Lenovo Tab P12', 'iPad Air M2'],
      Printers: ['HP LaserJet Pro', 'Canon PIXMA', 'Epson EcoTank', 'Brother HL-L2350', 'Xerox B210']
    },
    priceRange: [150000, 25000000],
    profitMargin: [0.08, 0.35]
  },
  'Office Supplies': {
    subCategories: ['Paper', 'Binders', 'Storage', 'Art Supplies', 'Envelopes'],
    products: {
      Paper: ['A4 Premium Paper', 'Photocopy Paper HVS', 'Post-it Notes', 'Manila Paper', 'Glossy Photo Paper'],
      Binders: ['Ring Binder A4', 'Clip Folder Set', 'Document Organizer', 'Lever Arch File', 'Presentation Folder'],
      Storage: ['Filing Cabinet 3-Drawer', 'Desktop Organizer', 'Storage Box Set', 'Label Maker', 'Drawer Unit'],
      'Art Supplies': ['Faber Castell Set', 'Whiteboard Marker', 'Highlighter Pack', 'Sketchbook A3', 'Watercolor Set'],
      Envelopes: ['Business Envelope Pack', 'Padded Mailer', 'A4 Document Envelope', 'Window Envelope', 'Express Envelope']
    },
    priceRange: [15000, 2500000],
    profitMargin: [0.15, 0.50]
  },
  Furniture: {
    subCategories: ['Chairs', 'Tables', 'Bookcases', 'Furnishings', 'Storage'],
    products: {
      Chairs: ['Ergonomic Office Chair', 'Executive Leather Chair', 'Gaming Chair Pro', 'Mesh Task Chair', 'Standing Desk Stool'],
      Tables: ['Standing Desk Electric', 'Conference Table 8-seat', 'L-Shaped Corner Desk', 'Folding Table', 'Round Meeting Table'],
      Bookcases: ['5-Tier Bookshelf', 'Wall Mounted Shelf', 'Glass Display Cabinet', 'Modular Cube Storage', 'Industrial Bookcase'],
      Furnishings: ['Desk Lamp LED', 'Ergonomic Footrest', 'Monitor Stand Bamboo', 'Cable Management Kit', 'Desk Mat Premium'],
      Storage: ['Pedestal Drawer Unit', 'Locker Cabinet', 'Credenza Storage', 'Vertical File Cabinet', 'Mobile Trolley']
    },
    priceRange: [250000, 15000000],
    profitMargin: [0.05, 0.25]
  }
};

const customerNames = [
  'Budi Santoso', 'Siti Rahayu', 'Ahmad Fadli', 'Dewi Lestari', 'Rudi Hartono',
  'Nur Hidayah', 'Eko Prasetyo', 'Maya Sari', 'Agus Supriyadi', 'Rina Wulandari',
  'Hendra Wijaya', 'Fitri Handayani', 'Dimas Putra', 'Anisa Putri', 'Bambang Susilo',
  'Lina Marlina', 'Wahyu Setiawan', 'Ratna Dewi', 'Joko Widodo', 'Sri Mulyani',
  'Andi Pratama', 'Novi Anggraini', 'Fajar Nugroho', 'Dian Safitri', 'Rizky Ramadhan',
  'Indah Permata', 'Yusuf Ibrahim', 'Kartini Surya', 'Bayu Prakoso', 'Wulan Sari',
  'Teguh Firmansyah', 'Putri Amelia', 'Arief Rahman', 'Sari Indah', 'Didik Kurniawan',
  'Mega Puspita', 'Irfan Hakim', 'Citra Lestari', 'Gunawan Santoso', 'Retno Ayu',
  'Pandu Wijaksono', 'Ayu Nirmala', 'Faisal Akbar', 'Endang Sulistyo', 'Kevin Ananda',
  'Tania Hartini', 'Surya Darma', 'Laras Kinanti', 'Bima Arya', 'Salsa Nabila',
  'Reza Pahlevi', 'Intan Maharani', 'Doni Kusuma', 'Winda Rahma', 'Galih Prakasa',
  'Nadia Safira', 'Yoga Pratama', 'Cindy Aurelia', 'Adi Nugraha', 'Melani Putri',
  'Farhan Maulana', 'Sinta Dewi', 'Hendri Saputra', 'Aulia Rachman', 'Dedi Mulyadi',
  'Fitriani Sari', 'Lutfi Habibi', 'Rani Oktavia', 'Wahid Hasyim', 'Tyas Mirasih',
  'Gilang Ramadhan', 'Shinta Permata', 'Aji Pangestu', 'Tiara Andini', 'Ridwan Kamil',
  'Nurul Iman', 'Bagus Setiawan', 'Annisa Zahra', 'Danang Sutrisno', 'Puspa Sari',
  'Ilham Akbar', 'Kirana Larasati', 'Sigit Purnomo', 'Berliana Putri', 'Alif Hidayat',
  'Nisa Amalia', 'Rangga Pratama', 'Della Safitri', 'Ucok Siahaan', 'Miranda Sari',
  'Prasetyo Adi', 'Yuni Shara', 'Herman Susanto', 'Lestari Dewi', 'Firdaus Ali',
  'Amira Syahrani', 'Taufik Ismail', 'Rahma Aulia', 'Sugiarto Wibowo', 'Patricia Tanoe'
];

function seededRandom(seed) {
  let s = seed;
  return function() {
    s = (s * 1664525 + 1013904223) & 0xFFFFFFFF;
    return (s >>> 0) / 0xFFFFFFFF;
  };
}

function generateData() {
  const random = seededRandom(42);
  const data = [];
  
  const startDate = new Date(2023, 0, 1);
  const endDate = new Date(2024, 11, 31);
  const totalDays = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24));

  for (let i = 0; i < 5200; i++) {
    const dayOffset = Math.floor(random() * totalDays);
    const orderDate = new Date(startDate.getTime() + dayOffset * 24 * 60 * 60 * 1000);
    
    const region = regions[Math.floor(random() * regions.length)];
    const regionCities = cities[region];
    const city = regionCities[Math.floor(random() * regionCities.length)];
    
    const segment = segments[Math.floor(random() * segments.length)];
    const payment = paymentMethods[Math.floor(random() * paymentMethods.length)];
    const customer = customerNames[Math.floor(random() * customerNames.length)];
    
    const categoryNames = Object.keys(categories);
    const categoryName = categoryNames[Math.floor(random() * categoryNames.length)];
    const cat = categories[categoryName];
    
    const subCategory = cat.subCategories[Math.floor(random() * cat.subCategories.length)];
    const products = cat.products[subCategory];
    const product = products[Math.floor(random() * products.length)];
    
    const quantity = Math.floor(random() * 8) + 1;
    const basePrice = cat.priceRange[0] + random() * (cat.priceRange[1] - cat.priceRange[0]);
    const sales = Math.round(basePrice * quantity);
    
    const margin = cat.profitMargin[0] + random() * (cat.profitMargin[1] - cat.profitMargin[0]);
    const discount = Math.floor(random() * 4) * 5; // 0, 5, 10, 15%
    const discountAmount = sales * (discount / 100);
    const profit = Math.round((sales - discountAmount) * margin);
    
    const shippingCost = Math.round(15000 + random() * 85000);
    
    // Seasonal adjustments - more sales in Q4 and Q2
    const month = orderDate.getMonth();
    const seasonalMultiplier = (month >= 9 || month <= 1) ? 1.3 : (month >= 3 && month <= 5) ? 1.15 : 1.0;

    data.push({
      order_id: `ORD-${String(i + 1).padStart(5, '0')}`,
      order_date: orderDate.toISOString().split('T')[0],
      customer_name: customer,
      customer_segment: segment,
      region: region,
      city: city,
      product_name: product,
      category: categoryName,
      sub_category: subCategory,
      quantity: quantity,
      sales: Math.round(sales * seasonalMultiplier),
      profit: Math.round(profit * seasonalMultiplier),
      discount: discount,
      shipping_cost: shippingCost,
      payment_method: payment
    });
  }

  // Sort by date
  data.sort((a, b) => new Date(a.order_date) - new Date(b.order_date));
  
  return data;
}

export const salesData = generateData();
export default salesData;
