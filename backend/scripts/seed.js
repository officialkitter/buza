const path = require('path');
const Vendor = require('../src/models/Vendor');
const MenuItem = require('../src/models/MenuItem');
const Customer = require('../src/models/Customer');

// UDOM (University of Dar es Salaam) Campus Vendors
const sampleVendors = [
  {
    name: 'Mama Fatuma\'s Wali House',
    phone: '+255752111111',
    location: 'UDOM Campus - Kisutu Hostel',
    cuisine_type: 'Traditional Tanzanian - Wali Specialist',
    status: 'active'
  },
  {
    name: 'Karibu Chips & Ugali',
    phone: '+255753222222',
    location: 'UDOM Campus - College of Education',
    cuisine_type: 'Chips & Ugali Specialist',
    status: 'active'
  },
  {
    name: 'Student\'s Corner Cafe',
    phone: '+255754333333',
    location: 'UDOM Campus - Library Area',
    cuisine_type: 'Mixed Tanzanian & Fast Food',
    status: 'active'
  },
  {
    name: 'Mama Grace\'s Kitchen',
    phone: '+255755444444',
    location: 'UDOM Campus - Makerere Hall',
    cuisine_type: 'Traditional Breakfast & Lunch',
    status: 'active'
  },
  {
    name: 'The Campus Grill',
    phone: '+255756555555',
    location: 'UDOM Campus - Sports Complex',
    cuisine_type: 'Grilled Meats & BBQ',
    status: 'active'
  },
  {
    name: 'Healthy Bites UDOM',
    phone: '+255757666666',
    location: 'UDOM Campus - Student Center',
    cuisine_type: 'Balanced & Nutritious Meals',
    status: 'active'
  }
];

// Most Popular Products at UDOM with Tanzanian Categories
const sampleMenuItems = {
  0: [ // Mama Fatuma's Wali House - WALI SPECIALIST
    // Main Course - Traditional Wali
    { name: 'Wali Maharage (Beans & Rice)', price: 3500, category: 'Traditional Main Course', description: 'Freshly cooked white beans with fluffy rice - student favorite!' },
    { name: 'Wali Samaki (Fish & Rice)', price: 4500, category: 'Traditional Main Course', description: 'Tender fried fish served with aromatic rice' },
    { name: 'Wali Kuku (Chicken & Rice)', price: 4000, category: 'Traditional Main Course', description: 'Succulent chicken pieces with perfectly cooked rice' },
    { name: 'Wali Nyama (Meat & Rice)', price: 5000, category: 'Traditional Main Course', description: 'Tender beef chunks in rich gravy with rice' },
    { name: 'Wali Mboga (Vegetables & Rice)', price: 3000, category: 'Traditional Main Course', description: 'Mixed seasonal vegetables with rice' },
    { name: 'Ugali Mboga (Maize & Vegetables)', price: 2500, category: 'Traditional Main Course', description: 'Creamy ugali with fresh greens' },
    // Soups
    { name: 'Soup ya Pweza (Octopus Soup)', price: 3000, category: 'Soups', description: 'Traditional Tanzanian octopus soup with spices' },
    { name: 'Soup ya Samaki (Fish Soup)', price: 2500, category: 'Soups', description: 'Creamy fish soup with vegetables' },
    // Hot Drinks
    { name: 'Chai ya Tangawizi (Ginger Tea)', price: 800, category: 'Hot Drinks', description: 'Warm spiced ginger tea with milk' },
    { name: 'Kahawa ya Dar (Dar Coffee)', price: 1000, category: 'Hot Drinks', description: 'Strong traditional Tanzanian coffee' },
    // Sides
    { name: 'Chapati (2 pieces)', price: 1500, category: 'Sides', description: 'Soft and fluffy flatbread' },
    { name: 'Sukuma Wiki (Greens)', price: 1500, category: 'Sides', description: 'Nutritious leafy greens' }
  ],
  1: [ // Karibu Chips & Ugali - CHIPS & UGALI SPECIALIST
    // Main Course - Chips & Ugali
    { name: 'Chips Yai (Chips & Egg)', price: 3000, category: 'Traditional Main Course', description: 'Golden fried potatoes with fried egg - breakfast champion!' },
    { name: 'Chips Kavu (Crispy Chips)', price: 2500, category: 'Traditional Main Course', description: 'Perfectly fried crispy chips with salt' },
    { name: 'Ugali Mboga Mboga (Ugali & Mixed Veg)', price: 2500, category: 'Traditional Main Course', description: 'Thick ugali with assorted cooked vegetables' },
    { name: 'Ugali Samaki (Ugali & Fish)', price: 4000, category: 'Traditional Main Course', description: 'Firm ugali with grilled or fried fish' },
    { name: 'Ugali Nyama (Ugali & Meat)', price: 4500, category: 'Traditional Main Course', description: 'Ugali with tender beef stew' },
    { name: 'Chips Kuku (Chips & Chicken)', price: 3500, category: 'Traditional Main Course', description: 'Fries with fried chicken pieces' },
    { name: 'Ugali Maharage (Ugali & Beans)', price: 3000, category: 'Traditional Main Course', description: 'Ugali served with cooked beans' },
    // Soups
    { name: 'Soup ya Maharagwe (Bean Soup)', price: 2000, category: 'Soups', description: 'Nutritious bean soup with tomatoes' },
    // Hot Drinks
    { name: 'Chai ya Asali (Honey Tea)', price: 900, category: 'Hot Drinks', description: 'Warm tea with local honey' },
    // Sides
    { name: 'Kachumbari Salad', price: 1500, category: 'Sides', description: 'Fresh tomato and onion salad' }
  ],
  2: [ // Student's Corner Cafe - MIXED MENU
    // Main Course
    { name: 'Wali Nyama Special', price: 5000, category: 'Traditional Main Course', description: 'Premium meat with fragrant rice' },
    { name: 'Ugali Samaki Combo', price: 4000, category: 'Traditional Main Course', description: 'Ugali with fish and vegetables' },
    { name: 'Chicken Biryani', price: 4500, category: 'Traditional Main Course', description: 'Spiced rice with tender chicken' },
    { name: 'Vegetable Fried Rice', price: 3500, category: 'Traditional Main Course', description: 'Rice with mixed vegetables' },
    // Breakfast Foods
    { name: 'Chips Yai with Mandazi', price: 3500, category: 'Breakfast', description: 'Chips with egg and fried dough' },
    { name: 'Chapati Roll', price: 2500, category: 'Breakfast', description: 'Chapati with egg and vegetables' },
    // Soups
    { name: 'Soup ya Ndani ya Kuku (Chicken Giblets Soup)', price: 2800, category: 'Soups', description: 'Traditional soup with chicken giblets' },
    // Appetizers
    { name: 'Samosa (4 pieces)', price: 2000, category: 'Appetizers', description: 'Crispy triangular pastries with filling' },
    { name: 'Mandazi (4 pieces)', price: 2000, category: 'Sides', description: 'Sweet fried dough' },
    // Juices
    { name: 'Juice ya Maziwa (Milk with Fruit)', price: 1500, category: 'Juices', description: 'Fresh milk with fruit blend' }
  ],
  3: [ // Mama Grace's Kitchen - BREAKFAST & LUNCH
    // Breakfast Foods
    { name: 'Breakfast Combo - Chips Yai & Mandazi', price: 3500, category: 'Breakfast', description: 'Chips, egg, and fried dough - perfect morning meal' },
    { name: 'Porridge with Mandazi', price: 2000, category: 'Breakfast', description: 'Warm porridge with fried bread' },
    { name: 'Eggs & Chapati', price: 2500, category: 'Breakfast', description: '2 fried eggs with chapati' },
    { name: 'Tea with Mandazi', price: 1500, category: 'Breakfast', description: 'Hot tea and fried dough' },
    // Main Course
    { name: 'Wali Kuku Lunch', price: 4000, category: 'Traditional Main Course', description: 'Chicken rice lunch special' },
    { name: 'Ugali Mboga Full Plate', price: 3000, category: 'Traditional Main Course', description: 'Generous portion of ugali with greens' },
    { name: 'Wali Maharage Plate', price: 3500, category: 'Traditional Main Course', description: 'Beans and rice daily special' },
    // Soups
    { name: 'Mixed Vegetables Soup', price: 2000, category: 'Soups', description: 'Nutritious vegetable soup' },
    { name: 'Soup ya Maziwa (Milk Soup)', price: 2200, category: 'Soups', description: 'Creamy soup with vegetables' },
    // Hot Drinks
    { name: 'Porridge ya Maharagwe (Bean Porridge)', price: 1200, category: 'Hot Drinks', description: 'Traditional warm bean porridge' }
  ],
  4: [ // The Campus Grill - GRILLED MEATS
    // Main Course - Grilled
    { name: 'Grilled Ugali Nyama (Premium)', price: 6000, category: 'Grilled Specialties', description: 'Charcoal grilled beef with ugali' },
    { name: 'Grilled Chips Kuku', price: 5500, category: 'Grilled Specialties', description: 'Grilled chicken with fries' },
    { name: 'Beef Steak with Ugali', price: 7000, category: 'Grilled Specialties', description: 'Premium grilled beef steak' },
    { name: 'Grilled Fish & Wali', price: 5500, category: 'Grilled Specialties', description: 'Grilled whole fish with rice' },
    { name: 'Mixed Grill Platter', price: 8000, category: 'Grilled Specialties', description: 'Beef, chicken, and sausage' },
    { name: 'Grilled Vegetables & Ugali', price: 4000, category: 'Grilled Specialties', description: 'Charcoal grilled vegetables with ugali' },
    { name: 'Sausage Grill', price: 3500, category: 'Grilled Specialties', description: 'Grilled sausages with sides' },
    // Hot Drinks
    { name: 'Chai Mbili (Double Tea)', price: 1200, category: 'Hot Drinks', description: 'Strong traditional double tea' }
  ],
  5: [ // Healthy Bites UDOM - BALANCED MEALS
    // Main Course
    { name: 'Balanced Wali Kuku & Salad', price: 4500, category: 'Traditional Main Course', description: 'Healthy chicken rice with fresh salad' },
    { name: 'Ugali Mboga with Proteins', price: 4000, category: 'Traditional Main Course', description: 'Ugali with balanced vegetables and legumes' },
    { name: 'Grilled Fish Wali Samaki', price: 5000, category: 'Traditional Main Course', description: 'Grilled fish with rice and vegetables' },
    { name: 'Lentil & Vegetable Stew', price: 3500, category: 'Traditional Main Course', description: 'Protein-rich lentil dish with vegetables' },
    { name: 'Whole Wheat Chapati & Beans', price: 3000, category: 'Traditional Main Course', description: 'Whole grain flatbread with beans' },
    // Salads
    { name: 'Quinoa & Vegetable Salad', price: 3500, category: 'Salads', description: 'Nutritious ancient grain with veggies' },
    { name: 'Green Salad with Chickpeas', price: 3000, category: 'Salads', description: 'Fresh greens with roasted chickpeas' },
    // Breakfast
    { name: 'Smoothie Bowl', price: 3000, category: 'Breakfast', description: 'Fruit smoothie with granola and nuts' },
    // Soups
    { name: 'Soup ya Mboga (Vegetable Soup)', price: 2500, category: 'Soups', description: 'Light and nutritious vegetable soup' },
    { name: 'Soup ya Ndama Lean (Lean Beef Soup)', price: 3000, category: 'Soups', description: 'Healthy lean beef soup' },
    // Juices
    { name: 'Fresh Orange Juice', price: 1800, category: 'Juices', description: 'Freshly squeezed orange juice' },
    { name: 'Papaya Juice', price: 1600, category: 'Juices', description: 'Fresh papaya juice - rich in vitamins' },
    { name: 'Juice ya Mango (Mango Juice)', price: 1700, category: 'Juices', description: 'Sweet tropical mango juice' },
    // Hot Drinks
    { name: 'Green Tea ya Healthy', price: 1000, category: 'Hot Drinks', description: 'Green tea for healthy living' }
  ]
};

// Sample UDOM Customers
const sampleCustomers = [
  '+255757123456',  // Student 1
  '+255757234567',  // Student 2
  '+255757345678',  // Student 3
  '+255757456789',  // Staff 1
  '+255757567890'   // Staff 2
];

async function seed() {
  try {
    console.log('🌱 Starting UDOM Campus BUZA Database Seeding...\n');

    // Check if vendors already exist
    const existingVendors = await Vendor.findAll();
    if (existingVendors.length > 0) {
      console.log('⚠️  Sample data already exists. Skipping vendor creation.\n');
      console.log('To reseed, delete the buza.db file and restart the backend.\n');
      console.log('📊 Current database state:');
      console.log(`   - Vendors: ${existingVendors.length}`);
      const existingMenuItems = await MenuItem.findAll();
      console.log(`   - Menu Items: ${existingMenuItems.length}`);
      process.exit(0);
    }

    // Create vendors
    console.log('📍 Creating UDOM Campus Vendors...\n');
    const createdVendors = [];
    for (const vendor of sampleVendors) {
      const created = await Vendor.create(vendor);
      createdVendors.push(created);
      console.log(`   ✓ ${created.name}`);
      console.log(`     Location: ${created.location}`);
      console.log(`     Phone: ${created.phone}\n`);
    }

    // Create menu items
    console.log('🍽️  Creating Most Popular Products at UDOM...\n');
    let totalItems = 0;
    for (let i = 0; i < createdVendors.length; i++) {
      const vendor = createdVendors[i];
      const items = sampleMenuItems[i];
      console.log(`   ${vendor.name}:`);
      for (const item of items) {
        const menuItem = await MenuItem.create({
          ...item,
          vendor_id: vendor.id
        });
        console.log(`      ✓ ${menuItem.name} - TZS ${menuItem.price}`);
        totalItems++;
      }
      console.log();
    }

    // Create customers
    console.log('👥 Creating Sample UDOM Community Members...\n');
    for (const phone of sampleCustomers) {
      const created = await Customer.findOrCreate(phone);
      console.log(`   ✓ ${created.phone_number}`);
    }

    console.log('\n✅ UDOM Campus BUZA Database Successfully Seeded!\n');
    console.log('📊 Summary:');
    console.log(`   🏢 Vendors: ${createdVendors.length}`);
    console.log(`   🍽️  Menu Items: ${totalItems}`);
    console.log(`   👥 Sample Users: ${sampleCustomers.length}\n`);
    console.log('🎯 Most Popular Products Ready:');
    console.log('   • Wali Maharage (Beans & Rice)');
    console.log('   • Wali Samaki (Fish & Rice)');
    console.log('   • Wali Kuku (Chicken & Rice)');
    console.log('   • Wali Nyama (Meat & Rice)');
    console.log('   • Chips Yai (Chips & Egg)');
    console.log('   • Chips Kavu (Crispy Chips)');
    console.log('   • Ugali Mboga Mboga (Ugali & Mixed Veg)');
    console.log('   • Ugali Samaki (Ugali & Fish)');
    console.log('   • Ugali Nyama (Ugali & Meat)\n');
    console.log('🚀 BUZA is ready to serve UDOM students and staff!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
}

seed();
