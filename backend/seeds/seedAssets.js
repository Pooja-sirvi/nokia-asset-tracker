import mongoose from "mongoose";
import Asset from "../models/Asset.js";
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

// Sample asset data
const assets = [
  // Available Assets (not assigned)
  {
    serial: "DELL-LT-001",
    manufacturer: "Dell",
    model: "Latitude 5420",
    date: new Date("2023-01-15"),
    costCenterId: "CC001",
    status: "available",
  },
  {
    serial: "HP-LT-002",
    manufacturer: "HP",
    model: "EliteBook 840 G8",
    date: new Date("2023-02-20"),
    costCenterId: "CC001",
    status: "available",
  },
  {
    serial: "LENOVO-LT-003",
    manufacturer: "Lenovo",
    model: "ThinkPad X1 Carbon",
    date: new Date("2023-03-10"),
    costCenterId: "CC002",
    status: "available",
  },
  {
    serial: "DELL-LT-004",
    manufacturer: "Dell",
    model: "XPS 13",
    date: new Date("2023-04-05"),
    costCenterId: "CC002",
    status: "available",
  },
  {
    serial: "APPLE-MB-005",
    manufacturer: "Apple",
    model: "MacBook Pro 14",
    date: new Date("2023-05-12"),
    costCenterId: "CC003",
    status: "available",
  },

  // Assigned Assets
  {
    serial: "DELL-LT-006",
    manufacturer: "Dell",
    model: "Latitude 5420",
    date: new Date("2023-01-20"),
    costCenterId: "CC001",
    status: "assigned",
    assignedTo: {
      firstName: "John",
      lastName: "Smith",
      employeeId: "EMP001",
      email: "john.smith@company.com",
      lineManagerId: "MGR001",
      lineManagerEmail: "manager1@company.com",
      costCenterId: "CC001",
    },
  },
  {
    serial: "HP-LT-007",
    manufacturer: "HP",
    model: "EliteBook 840 G8",
    date: new Date("2023-02-15"),
    costCenterId: "CC001",
    status: "assigned",
    assignedTo: {
      firstName: "Sarah",
      lastName: "Johnson",
      employeeId: "EMP002",
      email: "sarah.johnson@company.com",
      lineManagerId: "MGR001",
      lineManagerEmail: "manager1@company.com",
      costCenterId: "CC001",
    },
  },
  {
    serial: "LENOVO-LT-008",
    manufacturer: "Lenovo",
    model: "ThinkPad X1 Carbon",
    date: new Date("2023-03-08"),
    costCenterId: "CC002",
    status: "assigned",
    assignedTo: {
      firstName: "Michael",
      lastName: "Brown",
      employeeId: "EMP003",
      email: "michael.brown@company.com",
      lineManagerId: "MGR002",
      lineManagerEmail: "manager2@company.com",
      costCenterId: "CC002",
    },
  },
  {
    serial: "DELL-LT-009",
    manufacturer: "Dell",
    model: "XPS 13",
    date: new Date("2023-04-10"),
    costCenterId: "CC002",
    status: "assigned",
    assignedTo: {
      firstName: "Emily",
      lastName: "Davis",
      employeeId: "EMP004",
      email: "emily.davis@company.com",
      lineManagerId: "MGR002",
      lineManagerEmail: "manager2@company.com",
      costCenterId: "CC002",
    },
  },
  {
    serial: "APPLE-MB-010",
    manufacturer: "Apple",
    model: "MacBook Pro 14",
    date: new Date("2023-05-18"),
    costCenterId: "CC003",
    status: "assigned",
    assignedTo: {
      firstName: "David",
      lastName: "Wilson",
      employeeId: "EMP005",
      email: "david.wilson@company.com",
      lineManagerId: "MGR003",
      lineManagerEmail: "manager3@company.com",
      costCenterId: "CC003",
    },
  },

  // More available assets
  {
    serial: "HP-MON-011",
    manufacturer: "HP",
    model: "Z27 Monitor",
    date: new Date("2023-06-01"),
    costCenterId: "CC001",
    status: "available",
  },
  {
    serial: "DELL-MON-012",
    manufacturer: "Dell",
    model: "U2720Q",
    date: new Date("2023-06-05"),
    costCenterId: "CC002",
    status: "available",
  },
  {
    serial: "LOGITECH-KB-013",
    manufacturer: "Logitech",
    model: "MX Keys",
    date: new Date("2023-06-10"),
    costCenterId: "CC001",
    status: "available",
  },
  {
    serial: "LOGITECH-MS-014",
    manufacturer: "Logitech",
    model: "MX Master 3",
    date: new Date("2023-06-12"),
    costCenterId: "CC002",
    status: "available",
  },
  {
    serial: "LENOVO-LT-015",
    manufacturer: "Lenovo",
    model: "ThinkPad T14",
    date: new Date("2023-07-01"),
    costCenterId: "CC003",
    status: "available",
  },
];

// Seed function
const seedAssets = async () => {
  try {
    await connectDB();

    // Clear existing assets (optional - comment out if you want to keep existing data)
    console.log("🗑️  Clearing existing assets...");
    await Asset.deleteMany({});

    // Insert new assets
    console.log("📝 Adding assets...");
    const result = await Asset.insertMany(assets);

    console.log(`✅ Successfully added ${result.length} assets!`);
    console.log("\n📋 Asset Summary:");

    const available = result.filter((a) => a.status === "available");
    const assigned = result.filter((a) => a.status === "assigned");

    console.log(`   📦 Available: ${available.length} assets`);
    available.forEach((asset) => {
      console.log(
        `      - ${asset.serial} | ${asset.manufacturer} ${asset.model} | Cost Center: ${asset.costCenterId}`
      );
    });

    console.log(`\n   ✅ Assigned: ${assigned.length} assets`);
    assigned.forEach((asset) => {
      console.log(
        `      - ${asset.serial} | ${asset.manufacturer} ${asset.model} | Assigned to: ${asset.assignedTo.firstName} ${asset.assignedTo.lastName} (${asset.assignedTo.employeeId})`
      );
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding assets:", error);
    process.exit(1);
  }
};

// Run the seed
seedAssets();
