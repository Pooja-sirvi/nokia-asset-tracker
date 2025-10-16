import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

// Import models
import User from "../models/User.js";
import Employee from "../models/Employee.js";
import Asset from "../models/Asset.js";
import Request from "../models/Request.js";
import TransferRequest from "../models/TransferRequest.js";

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

// Data imports
const usersData = [
  {
    name: "Admin User",
    email: "admin@company.com",
    password: "admin123",
    role: "admin",
    managerId: null,
    costCenterId: "CC000",
  },
  {
    name: "Super Admin",
    email: "superadmin@company.com",
    password: "admin123",
    role: "admin",
    managerId: null,
    costCenterId: "CC000",
  },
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

const employeesData = [
  {
    employeeId: "EMP001",
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@company.com",
    lineManagerId: "MGR001",
    lineManagerEmail: "manager1@company.com",
    costCenterId: "CC001",
  },
  {
    employeeId: "EMP002",
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@company.com",
    lineManagerId: "MGR001",
    lineManagerEmail: "manager1@company.com",
    costCenterId: "CC001",
  },
  {
    employeeId: "EMP003",
    firstName: "Michael",
    lastName: "Brown",
    email: "michael.brown@company.com",
    lineManagerId: "MGR002",
    lineManagerEmail: "manager2@company.com",
    costCenterId: "CC002",
  },
  {
    employeeId: "EMP004",
    firstName: "Emily",
    lastName: "Davis",
    email: "emily.davis@company.com",
    lineManagerId: "MGR002",
    lineManagerEmail: "manager2@company.com",
    costCenterId: "CC002",
  },
  {
    employeeId: "EMP005",
    firstName: "David",
    lastName: "Wilson",
    email: "david.wilson@company.com",
    lineManagerId: "MGR003",
    lineManagerEmail: "manager3@company.com",
    costCenterId: "CC003",
  },
  {
    employeeId: "EMP006",
    firstName: "Lisa",
    lastName: "Anderson",
    email: "lisa.anderson@company.com",
    lineManagerId: "MGR003",
    lineManagerEmail: "manager3@company.com",
    costCenterId: "CC003",
  },
  {
    employeeId: "EMP007",
    firstName: "James",
    lastName: "Taylor",
    email: "james.taylor@company.com",
    lineManagerId: "MGR001",
    lineManagerEmail: "manager1@company.com",
    costCenterId: "CC001",
  },
  {
    employeeId: "EMP008",
    firstName: "Jennifer",
    lastName: "Martinez",
    email: "jennifer.martinez@company.com",
    lineManagerId: "MGR002",
    lineManagerEmail: "manager2@company.com",
    costCenterId: "CC002",
  },
  {
    employeeId: "EMP009",
    firstName: "Robert",
    lastName: "Garcia",
    email: "robert.garcia@company.com",
    lineManagerId: "MGR003",
    lineManagerEmail: "manager3@company.com",
    costCenterId: "CC003",
  },
  {
    employeeId: "EMP010",
    firstName: "Amanda",
    lastName: "Rodriguez",
    email: "amanda.rodriguez@company.com",
    lineManagerId: "MGR001",
    lineManagerEmail: "manager1@company.com",
    costCenterId: "CC001",
  },
];

const assetsData = [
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

const requestsData = [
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
];

const transferRequestsData = [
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
];

// Master seed function
const seedAll = async () => {
  try {
    console.log("🌱 Starting database seeding...\n");
    await connectDB();

    // Clear all collections
    console.log("🗑️  Clearing all existing data...");
    await User.deleteMany({});
    await Employee.deleteMany({});
    await Asset.deleteMany({});
    await Request.deleteMany({});
    await TransferRequest.deleteMany({});
    console.log("✅ All collections cleared\n");

    // Seed Users
    console.log("👤 Seeding Users...");
    const hashedUsers = await Promise.all(
      usersData.map(async (user) => {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        return { ...user, password: hashedPassword };
      })
    );
    const users = await User.insertMany(hashedUsers);
    console.log(`✅ Added ${users.length} users\n`);

    // Seed Employees
    console.log("👥 Seeding Employees...");
    const employees = await Employee.insertMany(employeesData);
    console.log(`✅ Added ${employees.length} employees\n`);

    // Seed Assets
    console.log("📦 Seeding Assets...");
    const assets = await Asset.insertMany(assetsData);
    console.log(`✅ Added ${assets.length} assets\n`);

    // Seed Requests
    console.log("📝 Seeding Requests...");
    const requests = await Request.insertMany(requestsData);
    console.log(`✅ Added ${requests.length} requests\n`);

    // Seed Transfer Requests
    console.log("🔄 Seeding Transfer Requests...");
    const transferRequests = await TransferRequest.insertMany(
      transferRequestsData
    );
    console.log(`✅ Added ${transferRequests.length} transfer requests\n`);

    // Summary
    console.log("═══════════════════════════════════════");
    console.log("🎉 DATABASE SEEDING COMPLETED!");
    console.log("═══════════════════════════════════════");
    console.log(`\n📊 Summary:`);
    console.log(`   👤 Users: ${users.length}`);
    console.log(`   👥 Employees: ${employees.length}`);
    console.log(`   📦 Assets: ${assets.length}`);
    console.log(`   📝 Requests: ${requests.length}`);
    console.log(`   🔄 Transfer Requests: ${transferRequests.length}`);

    console.log(`\n🔑 Login Credentials:`);
    console.log(`   Admin: admin@company.com / admin123`);
    console.log(`   Manager 1: manager1@company.com / manager123`);
    console.log(`   Manager 2: manager2@company.com / manager123`);
    console.log(`   Manager 3: manager3@company.com / manager123`);

    console.log("\n✨ Your database is ready to use!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

// Run the seed
seedAll();
