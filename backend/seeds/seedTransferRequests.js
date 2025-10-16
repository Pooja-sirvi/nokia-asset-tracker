import mongoose from "mongoose";
import TransferRequest from "../models/TransferRequest.js";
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

// Sample transfer request data
const transferRequests = [
  // Pending transfer requests
  {
    employeeId: "EMP001",
    currentManagerId: "MGR001",
    newManagerId: "MGR002",
    newManagerName: "Manager Two",
    newManagerEmail: "manager2@company.com",
    newCostCenterId: "CC002",
    transferReason: "Employee promoted to new department",
    status: "pending",
    requestDate: new Date("2024-10-10"),
  },
  {
    employeeId: "EMP003",
    currentManagerId: "MGR002",
    newManagerId: "MGR003",
    newManagerName: "Manager Three",
    newManagerEmail: "manager3@company.com",
    newCostCenterId: "CC003",
    transferReason: "Organizational restructuring",
    status: "pending",
    requestDate: new Date("2024-10-11"),
  },
  {
    employeeId: "EMP007",
    currentManagerId: "MGR001",
    newManagerId: "MGR003",
    newManagerName: "Manager Three",
    newManagerEmail: "manager3@company.com",
    newCostCenterId: "CC003",
    transferReason: "Employee requested transfer to different team",
    status: "pending",
    requestDate: new Date("2024-10-12"),
  },

  // Approved transfer requests
  {
    employeeId: "EMP005",
    currentManagerId: "MGR003",
    newManagerId: "MGR001",
    newManagerName: "Manager One",
    newManagerEmail: "manager1@company.com",
    newCostCenterId: "CC001",
    transferReason: "Team consolidation",
    status: "approved",
    requestDate: new Date("2024-10-05"),
    approvedBy: "admin@company.com",
  },
  {
    employeeId: "EMP008",
    currentManagerId: "MGR002",
    newManagerId: "MGR001",
    newManagerName: "Manager One",
    newManagerEmail: "manager1@company.com",
    newCostCenterId: "CC001",
    transferReason: "Project requirements",
    status: "approved",
    requestDate: new Date("2024-10-03"),
    approvedBy: "admin@company.com",
  },

  // Rejected transfer requests
  {
    employeeId: "EMP002",
    currentManagerId: "MGR001",
    newManagerId: "MGR003",
    newManagerName: "Manager Three",
    newManagerEmail: "manager3@company.com",
    newCostCenterId: "CC003",
    transferReason: "Personal preference",
    status: "rejected",
    requestDate: new Date("2024-10-01"),
    rejectedBy: "admin@company.com",
    rejectionReason:
      "Current team needs the employee for ongoing critical projects",
  },
  {
    employeeId: "EMP004",
    currentManagerId: "MGR002",
    newManagerId: "MGR001",
    newManagerName: "Manager One",
    newManagerEmail: "manager1@company.com",
    newCostCenterId: "CC001",
    transferReason: "Want to change teams",
    status: "rejected",
    requestDate: new Date("2024-09-28"),
    rejectedBy: "manager2@company.com",
    rejectionReason:
      "Employee recently joined the team, need to complete 6 months minimum",
  },
];

// Seed function
const seedTransferRequests = async () => {
  try {
    await connectDB();

    // Clear existing transfer requests (optional - comment out if you want to keep existing data)
    console.log("🗑️  Clearing existing transfer requests...");
    await TransferRequest.deleteMany({});

    // Insert new transfer requests
    console.log("📝 Adding transfer requests...");
    const result = await TransferRequest.insertMany(transferRequests);

    console.log(`✅ Successfully added ${result.length} transfer requests!`);
    console.log("\n📋 Transfer Request Summary:");

    const pending = result.filter((r) => r.status === "pending");
    const approved = result.filter((r) => r.status === "approved");
    const rejected = result.filter((r) => r.status === "rejected");

    console.log(`\n   ⏳ Pending Transfer Requests (${pending.length}):`);
    pending.forEach((req) => {
      console.log(
        `      - Employee: ${req.employeeId} | From: ${req.currentManagerId} → To: ${req.newManagerId} (${req.newCostCenterId})`
      );
      console.log(`        Reason: ${req.transferReason}`);
    });

    console.log(`\n   ✅ Approved Transfer Requests (${approved.length}):`);
    approved.forEach((req) => {
      console.log(
        `      - Employee: ${req.employeeId} | From: ${req.currentManagerId} → To: ${req.newManagerId} (${req.newCostCenterId})`
      );
      console.log(`        Approved by: ${req.approvedBy}`);
    });

    console.log(`\n   ❌ Rejected Transfer Requests (${rejected.length}):`);
    rejected.forEach((req) => {
      console.log(
        `      - Employee: ${req.employeeId} | From: ${req.currentManagerId} → To: ${req.newManagerId}`
      );
      console.log(
        `        Rejected by: ${req.rejectedBy} | Reason: ${req.rejectionReason}`
      );
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding transfer requests:", error);
    process.exit(1);
  }
};

// Run the seed
seedTransferRequests();
