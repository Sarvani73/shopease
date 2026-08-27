// Run with: node seed.js
// Populates the database with sample products and one admin account.
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');

const sampleProducts = [
  {
    name: 'Wireless Headphones',
    description: 'Over-ear Bluetooth headphones with noise cancellation.',
    price: 4999,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80&auto=format&fit=crop',
    stock: 25,
  },
  {
    name: 'Cotton T-Shirt',
    description: 'Soft, breathable cotton t-shirt, available in multiple colors.',
    price: 499,
    category: 'Clothing',
    imageUrl: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&q=80&auto=format&fit=crop',
    stock: 100,
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Keeps drinks cold for 24 hours or hot for 12 hours.',
    price: 699,
    category: 'Home & Kitchen',
    imageUrl: 'https://images.unsplash.com/photo-1544003484-3cd181d17917?w=500&q=80&auto=format&fit=crop',
    stock: 60,
  },
  {
    name: 'Notebook Set (3-Pack)',
    description: 'Set of 3 ruled notebooks (not plain/unruled), 100 pages each, great for school or work.',
    price: 299,
    category: 'Stationery',
    imageUrl: 'https://images.unsplash.com/photo-1733878859915-dc074dd9ee27?w=500&q=80&auto=format&fit=crop',
    stock: 150,
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip yoga mat with carrying strap.',
    price: 999,
    category: 'Fitness',
    imageUrl: 'https://images.unsplash.com/photo-1646239646963-b0b9be56d6b5?w=500&q=80&auto=format&fit=crop',
    stock: 40,
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    await Product.deleteMany();
    await Product.insertMany(sampleProducts);
    console.log(`Inserted ${sampleProducts.length} sample products.`);

    const adminExists = await User.findOne({ email: 'admin@shopease.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@shopease.com',
        password: 'admin123',
        role: 'admin',
      });
      console.log('Created admin user: admin@shopease.com / admin123');
    } else {
      console.log('Admin user already exists, skipping.');
    }

    console.log('Seeding complete.');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exit(1);
  }
};

seed();
