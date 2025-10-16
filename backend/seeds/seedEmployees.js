import mongoose from "mongoose";
import Employee from "../models/Employee.js";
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

// Sample employee data
const employees = [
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

// Seed function
const seedEmployees = async () => {
  try {
    await connectDB();

    // Clear existing employees (optional - comment out if you want to keep existing data)
    console.log("🗑️  Clearing existing employees...");
    await Employee.deleteMany({});

    // Insert new employees
    console.log("📝 Adding employees...");
    const result = await Employee.insertMany(employees);

    console.log(`✅ Successfully added ${result.length} employees!`);
    console.log("\n📋 Employee Summary:");
    result.forEach((emp) => {
      console.log(
        `   - ${emp.firstName} ${emp.lastName} (${emp.employeeId}) - Manager: ${emp.lineManagerId}`
      );
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding employees:", error);
    process.exit(1);
  }
};

// Run the seed
seedEmployees();
