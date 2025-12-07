import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import User from './models/User.js';

dotenv.config();

const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'Admin@123', // will be hashed by User model pre-save hook
    role: 'admin',
  },
  {
    name: 'Project Manager',
    email: 'manager@example.com',
    password: 'Manager@123',
    role: 'manager',
  },
  {
    name: 'Developer One',
    email: 'dev@example.com',
    password: 'Dev@123',
    role: 'developer',
  },
  {
    name: 'Tester One',
    email: 'tester@example.com',
    password: 'Tester@123',
    role: 'tester',
  },
];

const seedUsers = async () => {
  try {
    await connectDB();

    // WARNING: Uncomment the next line if you want to clear all users before seeding
    // await User.deleteMany();

    // Use create so the password hashing pre-save hook runs
    await Promise.all(users.map((u) => User.create(u)));

    console.log('✅ Users seeded successfully');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding users:', err);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedUsers();
