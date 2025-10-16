import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import dotenv from "dotenv";

dotenv.config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1);
  }
};

// Sample user data
const users = [
  // Admin users
  {
    name: "Admin User",
    email: "admin@company.com",
    password: "admin123", // Will be hashed
    role: "admin",
    managerId: null,
    costCenterId: "CC000", // Admin cost center
  },
  {
    name: "Super Admin",
    email: "superadmin@company.com",
    password: "admin123",
    role: "admin",
    managerId: null,
    costCenterId: "CC000",
  },

  // Team Asset Manager users (managers)
  {
    name: "Manager One",
    email: "manager1@company.com",
    password: "manager123",
    role: "manager",
    managerId: "MGR001",
    costCenterId: "CC001",
  },
  {
    name: "Manager Two",
    email: "manager2@company.com",
    password: "manager123",
    role: "manager",
    managerId: "MGR002",
    costCenterId: "CC002",
  },
  {
    name: "Manager Three",
    email: "manager3@company.com",
    password: "manager123",
    role: "manager",
    managerId: "MGR003",
    costCenterId: "CC003",
  },
];

// Seed function
const seedUsers = async () => {
  try {
    await connectDB();

    // Clear existing users (optional - comment out if you want to keep existing data)
    console.log("🗑️  Clearing existing users...");
    await User.deleteMany({});

    // Hash passwords and insert users
    console.log("📝 Adding users with hashed passwords...");
    
    const hashedUsers = await Promise.all(
      users.map(async (user) => {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        return {
          ...user,
          password: hashedPassword,
        };
      })
    );

    const result = await User.insertMany(hashedUsers);

    console.log(`✅ Successfully added ${result.length} users!`);
    console.log("\n📋 User Summary:");

    const admins = result.filter((u) => u.role === "admin");
    const managers = result.filter((u) => u.role === "manager");

    console.log(`\n   👑 Admin Users (${admins.length}):`);
    admins.forEach((user) => {
      console.log(`      - ${user.name} (${user.email})`);
    });

    console.log(`\n   👤 Manager Users (${managers.length}):`);
    managers.forEach((user) => {
      console.log(
        `      - ${user.name} (${user.email}) | Manager ID: ${user.managerId} | Cost Center: ${user.costCenterId}`
      );
    });

    console.log("\n🔑 Login Credentials:");
    console.log("   Admin: admin@company.com / admin123");
    console.log("   Manager: manager1@company.com / manager123");
    console.log("   Manager: manager2@company.com / manager123");
    console.log("   Manager: manager3@company.com / manager123");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding users:", error);
    process.exit(1);
  }
};

// Run the seed
seedUsers();

