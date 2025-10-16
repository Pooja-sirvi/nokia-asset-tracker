import mongoose from "mongoose";
import Request from "../models/Request.js";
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

// Sample request data
const requests = [
  // Pending requests
  {
    assetSerial: "DELL-LT-006",
    manufacturer: "Dell",
    model: "Latitude 5420",
    employeeId: "EMP001",
    managerId: "MGR001",
    type: "return",
    reason: "Employee leaving the company",
    status: "pending",
    requestDate: new Date("2024-10-10"),
  },
  {
    assetSerial: "HP-LT-007",
    manufacturer: "HP",
    model: "EliteBook 840 G8",
    employeeId: "EMP002",
    managerId: "MGR001",
    type: "replacement",
    reason: "Laptop screen is broken, need replacement",
    status: "pending",
    requestDate: new Date("2024-10-11"),
  },
  {
    assetSerial: "LENOVO-LT-008",
    manufacturer: "Lenovo",
    model: "ThinkPad X1 Carbon",
    employeeId: "EMP003",
    managerId: "MGR002",
    type: "return",
    reason: "Employee transferred to different department",
    status: "pending",
    requestDate: new Date("2024-10-12"),
  },

  // Approved requests
  {
    assetSerial: "DELL-LT-009",
    manufacturer: "Dell",
    model: "XPS 13",
    employeeId: "EMP004",
    managerId: "MGR002",
    type: "replacement",
    reason: "Hard drive failure, laptop not booting",
    status: "approved",
    requestDate: new Date("2024-10-05"),
    approvalDate: new Date("2024-10-06"),
    approvedBy: "admin@company.com",
  },
  {
    assetSerial: "APPLE-MB-010",
    manufacturer: "Apple",
    model: "MacBook Pro 14",
    employeeId: "EMP005",
    managerId: "MGR003",
    type: "return",
    reason: "Employee resigned",
    status: "approved",
    requestDate: new Date("2024-10-03"),
    approvalDate: new Date("2024-10-04"),
    approvedBy: "admin@company.com",
  },

  // Rejected requests
  {
    assetSerial: "DELL-LT-006",
    manufacturer: "Dell",
    model: "Latitude 5420",
    employeeId: "EMP001",
    managerId: "MGR001",
    type: "replacement",
    reason: "Want a newer model",
    status: "rejected",
    requestDate: new Date("2024-10-01"),
    rejectionDate: new Date("2024-10-02"),
    rejectedBy: "admin@company.com",
    rejectionReason:
      "Current asset is less than 6 months old and functioning properly",
  },
  {
    assetSerial: "HP-LT-007",
    manufacturer: "HP",
    model: "EliteBook 840 G8",
    employeeId: "EMP002",
    managerId: "MGR001",
    type: "return",
    reason: "Don't need it anymore",
    status: "rejected",
    requestDate: new Date("2024-09-28"),
    rejectionDate: new Date("2024-09-29"),
    rejectedBy: "manager1@company.com",
    rejectionReason: "Asset is required for your role",
  },
];

// Seed function
const seedRequests = async () => {
  try {
    await connectDB();

    // Clear existing requests (optional - comment out if you want to keep existing data)
    console.log("🗑️  Clearing existing requests...");
    await Request.deleteMany({});

    // Insert new requests
    console.log("📝 Adding requests...");
    const result = await Request.insertMany(requests);

    console.log(`✅ Successfully added ${result.length} requests!`);
    console.log("\n📋 Request Summary:");

    const pending = result.filter((r) => r.status === "pending");
    const approved = result.filter((r) => r.status === "approved");
    const rejected = result.filter((r) => r.status === "rejected");

    console.log(`\n   ⏳ Pending Requests (${pending.length}):`);
    pending.forEach((req) => {
      console.log(
        `      - ${req.type.toUpperCase()} | ${req.assetSerial} | Employee: ${
          req.employeeId
        } | Reason: ${req.reason}`
      );
    });

    console.log(`\n   ✅ Approved Requests (${approved.length}):`);
    approved.forEach((req) => {
      console.log(
        `      - ${req.type.toUpperCase()} | ${req.assetSerial} | Employee: ${
          req.employeeId
        } | Approved by: ${req.approvedBy}`
      );
    });

    console.log(`\n   ❌ Rejected Requests (${rejected.length}):`);
    rejected.forEach((req) => {
      console.log(
        `      - ${req.type.toUpperCase()} | ${req.assetSerial} | Employee: ${
          req.employeeId
        } | Rejected by: ${req.rejectedBy}`
      );
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding requests:", error);
    process.exit(1);
  }
};

// Run the seed
seedRequests();
