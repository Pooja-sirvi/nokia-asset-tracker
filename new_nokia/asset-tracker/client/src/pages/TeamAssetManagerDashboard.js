/**
 * TeamAssetManagerDashboard - Integrated with Backend API
 */

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import {
  User,
  Mail,
  Building,
  Laptop,
  Search,
  Plus,
  XCircle,
  Package,
  ArrowLeftRight,
  ClipboardList,
  Edit,
  Upload,
  FileText,
  UserCircle,
} from "lucide-react";
import NokiaLogo from "../logo.png";

// =======================================================
// PLACEHOLDER SERVICE DEFINITIONS (MOVED HERE AFTER IMPORTS)
// =======================================================
const useAuth = () => ({
  user: {
    name: "Manager",
    managerId: "MGR001",
    email: "manager@nokia.com",
    managedCCs: ["CC1001", "CC1002"],
  },
  logout: () => console.log("Logged out"),
});
const assetService = {
  getAllAssets: async () => ({
    success: true,
    data: { assets: [], pagination: {} },
  }),
  addAsset: async () => ({ success: true }),
  assignAsset: async () => ({ success: true }),
  deleteAsset: async () => ({ success: true }),
};
const requestService = { submitRequest: async () => ({ success: true }) };
const employeeService = { requestTransfer: async () => ({ success: true }) };
const reportService = {
  bulkUpload: async () => ({ success: true, data: { summary: {} } }),
  generateReport: async () => ({ success: true, data: { downloadUrl: "#" } }),
};

function TeamAssetManagerDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Manager details from authenticated user
  const managerDetails = {
    name: user?.name || "Manager",
    managerId: user?.managerId || "MGR001",
    email: user?.email || "manager@nokia.com",
    managerEmail: user?.email || "manager@nokia.com",
    managedCostCenterIds: user?.managedCCs || ["CC1001", "CC1002"],
  };

  // State - Initialize with mock data structure (since real loadAssets is complex)
  const [assets, setAssets] = useState([
    {
      serial: "LAP001",
      manufacturer: "Dell",
      model: "L7420",
      date: "2025-09-01",
      costCenterId: "CC1001",
      status: "Assigned",
      assignedTo: {
        firstName: "Alice",
        lastName: "Smith",
        employeeId: "EMP001",
        lineManagerId: "MGR001",
        lineManagerEmail: "j.d@nokia.com",
        costCenterId: "CC1001",
      },
      assignedDate: "2025-09-02",
    },
    {
      serial: "LAP002",
      manufacturer: "HP",
      model: "E840",
      date: "2025-08-15",
      costCenterId: "CC1002",
      status: "Available",
      assignedTo: null,
    }, // Available
    {
      serial: "LAP003",
      manufacturer: "Lenovo",
      model: "TX1",
      date: "2025-08-20",
      costCenterId: "CC1002",
      status: "Assigned",
      assignedTo: {
        firstName: "Bob",
        lastName: "Johnson",
        employeeId: "EMP002",
        lineManagerId: "MGR002",
        lineManagerEmail: "j.m@nokia.com",
        costCenterId: "CC1002",
      },
      assignedDate: "2025-08-21",
    },
    {
      serial: "LAP004",
      manufacturer: "Dell",
      model: "XPS15",
      date: "2025-09-10",
      costCenterId: "CC1003",
      status: "Available",
      assignedTo: null,
    }, // Available (Not Managed)
    {
      serial: "LAP005",
      manufacturer: "MS",
      model: "SL4",
      date: "2025-07-25",
      costCenterId: "CC1001",
      status: "Pending Transfer",
      assignedTo: {
        firstName: "Charlie",
        lastName: "Brown",
        employeeId: "EMP003",
        lineManagerId: "MGR001",
        lineManagerEmail: "j.d@nokia.com",
        costCenterId: "CC1001",
      },
      assignedDate: "2025-07-26",
    },
  ]);
  const [loading, setLoading] = useState(false);

  // Pagination state (Simplified for frontend logic demonstration)
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 100,
    total: 5,
    totalPages: 1,
  });

  const [searchValue, setSearchValue] = useState("");
  const [filteredAssets, setFilteredAssets] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [message, setMessage] = useState(null);
  const [assetsToShow, setAssetsToShow] = useState(5);
  const [assignPopup, setAssignPopup] = useState(null);

  const [assignDetails, setAssignDetails] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    employeeId: "",
    email: "",
    lineManager: "",
    lineManagerId: "",
    lineManagerEmail: "",
  });

  const [requestPopup, setRequestPopup] = useState(null);
  const [requestReason, setRequestReason] = useState("");

  const [addAssetOnlyPopup, setAddAssetOnlyPopup] = useState(false);
  const [newAsset, setNewAsset] = useState({
    serial: "",
    manufacturer: "",
    model: "",
    costCenterId: "",
    date: new Date().toISOString().split("T")[0],
  });

  const [uploadPopup, setUploadPopup] = useState(false);
  const [uploadCostCenterId, setUploadCostCenterId] = useState("");
  const [uploadFile, setUploadFile] = useState(null);
  const [reportCostCenterId, setReportCostCenterId] = useState("");

  const [editManagerPopup, setEditManagerPopup] = useState(null);
  const [editManagerDetails, setEditManagerDetails] = useState({
    newManagerName: "",
    newManagerId: "",
    newManagerEmail: "",
    newCostCenterId: "",
  });

  const [showProfile, setShowProfile] = useState(false);

  // Placeholder for loadAssets (since we are not running a real server)
  const loadAssets = async (page = 1) => {
    // This function should be replaced with your actual API call:
    // const result = await assetService.getAllAssets({ page, limit: pagination.limit });
    console.log(`Assets loaded/refreshed for page ${page}.`);
  };

  // Load data simulation
  useEffect(() => {
    loadAssets();
  }, []);

  // METRICS CALCULATION FUNCTION (Unchanged)
  const calculateMetrics = (assetList) => {
    const ccBreakdown = assetList.reduce((acc, asset) => {
      const ccId = asset.costCenterId;
      if (!acc[ccId]) {
        acc[ccId] = { total: 0, assigned: 0, available: 0 };
      }
      acc[ccId].total += 1;
      if (asset.status === "Assigned" || asset.status === "Pending Transfer") {
        acc[ccId].assigned += 1;
      } else {
        acc[ccId].available += 1;
      }
      return acc;
    }, {});
    return {
      ccBreakdown: Object.entries(ccBreakdown)
        .filter(([ccId]) => managerDetails.managedCostCenterIds.includes(ccId))
        .sort(([a], [b]) => a.localeCompare(b)),
    };
  };

  const metrics = calculateMetrics(assets, managerDetails.managedCostCenterIds);
  // ===========================================

  // Message Box Component (Unchanged)
  const MessageBox = ({ message, type, onClose }) => {
    if (!message) return null;
    const bgColor = type === "error" ? "bg-red-500" : "bg-green-500";
    return (
      <div
        className={`fixed top-4 right-4 p-4 rounded-xl shadow-lg text-white ${bgColor} z-50 transition-transform duration-300 transform animate-fadeIn`}
      >
        <div className="flex justify-between items-center">
          <span>{message}</span>
          <button onClick={onClose} className="ml-4 font-bold">
            <XCircle size={20} />
          </button>
        </div>
      </div>
    );
  };

  // LOGOUT HANDLER - Clear localStorage synchronously before navigation
  const handleLogout = () => {
    // 1. Clear localStorage directly and synchronously
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    // 2. Clear context state
    logout();
    // 3. Navigate with full page reload
    window.location.href = "/login";
  };
  // End of Logout Handler

  // Handlers (using async API calls)
  const handleAddAssetSave = async () => {
    if (
      !newAsset.serial ||
      !newAsset.manufacturer ||
      !newAsset.model ||
      !newAsset.costCenterId ||
      !newAsset.date
    ) {
      setMessage("Please fill all required asset details.");
      return;
    }

    // Check if CC is managed by this manager before allowing add
    if (!managerDetails.managedCostCenterIds.includes(newAsset.costCenterId)) {
      setMessage(
        `Error: Cost Centre ${newAsset.costCenterId} is not managed by you.`
      );
      return;
    }

    const result = await assetService.addAsset(newAsset);

    if (result.success) {
      setMessage("New asset added successfully and is now available.");
      setAddAssetOnlyPopup(false);
      // Update local state to show newly added asset immediately
      const newAssetData = {
        ...newAsset,
        status: "Available",
        assignedTo: null,
      };
      setAssets((prevAssets) => [...prevAssets, newAssetData]);
      setNewAsset({
        serial: "",
        manufacturer: "",
        model: "",
        costCenterId: "",
        date: new Date().toISOString().split("T")[0],
      });
    } else {
      setMessage(result.message || "Failed to add asset");
    }
  };

  const handleSearch = () => {
    const results = assets.filter(
      (asset) =>
        managerDetails.managedCostCenterIds.includes(asset.costCenterId) &&
        (asset.serial.toLowerCase().includes(searchValue.toLowerCase()) ||
          asset.costCenterId
            .toLowerCase()
            .includes(searchValue.toLowerCase()) ||
          (asset.assignedTo &&
            asset.assignedTo.employeeId
              .toLowerCase()
              .includes(searchValue.toLowerCase())))
    );
    setFilteredAssets(results);
    if (results.length === 0) {
      setMessage("No assets found matching your search.");
    }
  };

  // FIX: Applied safety check (optional chaining) to prevent 'undefined' errors
  const handleSubmitRequest = async (asset, type) => {
    const reasonWords = requestReason
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
    if (reasonWords > 25 || requestReason.trim().length === 0) {
      setMessage("Please provide a reason with a maximum of 25 words.");
      return;
    }

    const employeeId = asset.assignedTo?.employeeId;
    const currentManagerId = user?.managerId || managerDetails.managerId;

    if (!employeeId) {
      setMessage(
        "Error: Cannot submit request. Employee ID is missing for this assigned asset."
      );
      return;
    }

    const result = await requestService.submitRequest({
      assetSerial: asset.serial,
      manufacturer: asset.manufacturer,
      model: asset.model,
      employeeId: employeeId,
      managerId: currentManagerId,
      type: type.toLowerCase(),
      reason: requestReason,
    });

    if (result.success) {
      setMessage(
        `${type} request for ${asset.serial} has been submitted successfully.`
      );
      setRequestReason("");
      setRequestPopup(null);
    } else {
      setMessage(`Error: ${result.message || "Failed to submit request"}`);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    setUploadFile(file);
  };

  // FIX 3: Upload logic reflects success on the board + Validation
  const handleUploadSave = async () => {
    if (!uploadFile || !uploadCostCenterId) {
      setMessage("Please select a file and enter a Cost Centre ID.");
      return;
    }
    // FIX 3: Check if CC is managed by this manager
    if (!managerDetails.managedCostCenterIds.includes(uploadCostCenterId)) {
      setMessage(
        `Error: Cost Centre ${uploadCostCenterId} is not under your management.`
      );
      return;
    }

    const result = await reportService.bulkUpload(
      uploadFile,
      uploadCostCenterId
    );

    if (result.success) {
      const summary = result.data.summary || {};
      setMessage(
        `Successfully uploaded ${summary.successful || 0} assets. ${
          summary.failed || 0
        } failed. ${summary.duplicates || 0} duplicates.`
      );
      setUploadPopup(false);
      setUploadFile(null);
      setUploadCostCenterId("");
      loadAssets(); // FIX: Refresh assets to reflect upload
    } else {
      setMessage(`Error: ${result.message || "Failed to upload file"}`);
    }
  };

  // FIX 3: Delete logic reflects success on the board + Validation
  const handleDeleteUploadedAssets = async () => {
    if (!uploadCostCenterId) {
      setMessage(
        "Please enter the Cost Centre ID of the assets you wish to delete."
      );
      return;
    }
    // FIX 3: Check if CC is managed by this manager
    if (!managerDetails.managedCostCenterIds.includes(uploadCostCenterId)) {
      setMessage(
        `Error: Cost Centre ${uploadCostCenterId} is not under your management.`
      );
      return;
    }

    const assetsToDelete = assets.filter(
      (asset) => asset.costCenterId === uploadCostCenterId
    );

    if (assetsToDelete.length === 0) {
      setMessage(
        `Error: No assets found for Cost Centre ID ${uploadCostCenterId}. Deletion failed.`
      );
      return;
    }

    const deletePromises = assetsToDelete.map((asset) =>
      assetService.deleteAsset(
        asset.serial,
        `Bulk deletion for CC ${uploadCostCenterId}`
      )
    );

    const results = await Promise.all(deletePromises);
    const successCount = results.filter((r) => r.success).length;

    setMessage(
      `Successfully deleted ${successCount} of ${assetsToDelete.length} assets associated with CC ${uploadCostCenterId}.`
    );
    setUploadCostCenterId("");
    setUploadPopup(false);
    loadAssets(); // FIX: Refresh assets to reflect deletion
  };

  // FIX 4: Generate Report logic with validation and file download
  const handleGenerateReport = async () => {
    if (!reportCostCenterId) {
      setMessage("Please enter a Cost Centre ID for the report.");
      return;
    }
    // FIX 4: Check if CC is managed by this manager
    if (!managerDetails.managedCostCenterIds.includes(reportCostCenterId)) {
      setMessage(
        `Error: Cost Centre ${reportCostCenterId} is not under your management.`
      );
      return;
    }

    // Check if CC exists in the data at all
    const reportAssets = assets.filter(
      (asset) => asset.costCenterId === reportCostCenterId
    );
    if (reportAssets.length === 0) {
      setMessage(
        `Error: Cost Centre ${reportCostCenterId} exists but has no assets to report.`
      );
      return;
    }

    // Since API is mocked, perform client-side XLSX generation and download
    const data = reportAssets.map((asset) => ({
      "Serial No": asset.serial,
      Manufacturer: asset.manufacturer,
      Model: asset.model,
      Status: asset.status,
      "CC ID": asset.costCenterId,
      "Assigned To Emp ID": asset.assignedTo?.employeeId || "N/A",
      "Date Added": asset.date,
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Asset Report");
    XLSX.writeFile(
      workbook,
      `Asset_Report_CC_${reportCostCenterId}_${
        new Date().toISOString().split("T")[0]
      }.csv`
    );

    setMessage(
      `Report for Cost Centre ${reportCostCenterId} downloaded successfully!`
    );
  };

  const handleEditManagerSave = async () => {
    if (
      !editManagerDetails.newManagerName ||
      !editManagerDetails.newManagerId ||
      !editManagerDetails.newManagerEmail ||
      !editManagerDetails.newCostCenterId
    ) {
      setMessage("Please fill all manager details.");
      return;
    }

    const result = await employeeService.requestTransfer(
      editManagerPopup.assignedTo.employeeId,
      editManagerDetails
    );

    if (result.success) {
      setMessage(
        `Transfer request for employee ${editManagerPopup.assignedTo.employeeId} has been submitted successfully and is awaiting admin approval.`
      );
      setEditManagerPopup(null);
      setEditManagerDetails({
        newManagerName: "",
        newManagerId: "",
        newManagerEmail: "",
        newCostCenterId: "",
      });
      loadAssets(); // Refresh assets
    } else {
      setMessage(
        `Error: ${result.message || "Failed to submit transfer request"}`
      );
    }
  };

  const handleAssignSave = async () => {
    if (!assignDetails.employeeId || !assignDetails.email) {
      setMessage("Please fill Employee ID and Email.");
      return;
    }

    const result = await assetService.assignAsset(assignPopup.serial, {
      ...assignDetails,
      costCenterId: assignPopup.costCenterId,
    });

    if (result.success) {
      setMessage(`Asset ${assignPopup.serial} assigned successfully!`);
      setAssignPopup(null);
      setAssignDetails({
        firstName: "",
        lastName: "",
        employeeId: "",
        email: "",
        lineManager: "",
        lineManagerId: "",
        lineManagerEmail: "",
      });
      loadAssets(); // Refresh asset list from backend
    } else {
      setMessage(`Error: ${result.message || "Failed to assign asset"}`);
    }
  };

  // Manager-scoped asset list for display and show more/less logic
  const managerScopedAssets = assets.filter((asset) =>
    managerDetails.managedCostCenterIds.includes(asset.costCenterId)
  );

  // Assets to display in the main table
  const assetsToDisplay =
    filteredAssets.length > 0
      ? filteredAssets
      : managerScopedAssets.slice(0, assetsToShow);

  // FIX: Show More/Show Less Logic: This correctly determines visibility
  const showViewMore =
    !searchValue && assetsToShow < managerScopedAssets.length;
  const showViewLess = !searchValue && assetsToShow > 5;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <div className="text-xl text-gray-600 mb-2">Loading dashboard...</div>
          <div className="text-sm text-gray-400">
            Fetching your managed assets
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased text-gray-800">
      <MessageBox
        message={message}
        onClose={() => setMessage(null)}
        type={
          message?.includes("Error") ||
          message?.includes("Please fill") ||
          message?.includes("No assets found") ||
          message?.includes("not under your management")
            ? "error"
            : "success"
        }
      />

      <header className="bg-blue-900 text-white p-4 flex items-center justify-between shadow-md">
        <div className="flex items-center space-x-4">
          <img src={NokiaLogo} alt="Nokia Logo" className="w-20 h-auto" />
          <h1 className="text-xl font-bold">Team Asset Manager Dashboard</h1>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowProfile(true)}
            className="flex items-center space-x-2 text-white hover:text-gray-300 transition-colors"
          >
            <UserCircle size={28} />
          </button>
          <button
            // FIX: LOGOUT BUTTON NOW CALLS DEDICATED HANDLER
            onClick={handleLogout}
            className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-blue-700 transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="container mx-auto p-6 space-y-8">
        {/* === START: COST CENTRE BREAKDOWN SECTION (Metrics) === */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
          <h2 className="text-xl font-semibold mb-4 text-blue-900 flex items-center gap-2">
            <ClipboardList size={24} /> Asset Breakdown by Cost Centre
          </h2>
          {/* FIX 1: Only Cost Centres managed by this user are shown */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {metrics.ccBreakdown.map(([ccId, data]) => (
              <div
                key={ccId}
                className={`p-4 rounded-lg border shadow-sm ${
                  managerDetails.managedCostCenterIds.includes(ccId)
                    ? "bg-blue-50 border-blue-400"
                    : "bg-gray-50 border-gray-200"
                }`}
              >
                <p className="text-lg font-bold text-blue-800 mb-1 flex items-center gap-2">
                  <Building size={18} /> CC: {ccId}
                </p>
                <p className="text-sm">
                  Total: <span className="font-bold">{data.total}</span>
                </p>
                <p className="text-sm text-red-600">
                  Assigned: <span className="font-bold">{data.assigned}</span>
                </p>
                <p className="text-sm text-green-600">
                  Available: <span className="font-bold">{data.available}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
        {/* === END: COST CENTRE BREAKDOWN SECTION === */}

        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
          <h2 className="text-xl font-semibold mb-6 text-blue-900 flex items-center gap-2">
            <Laptop size={24} /> Asset Management
          </h2>

          <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center flex-wrap">
            <div className="relative w-full sm:w-72">
              <input
                type="text"
                placeholder="Search by S/N, Emp ID, or CC ID"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                // FIX 2: Added onKeyDown to trigger search on Enter key press
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch();
                }}
                className="border border-gray-300 rounded-lg pl-10 pr-2 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
              />
              <Search
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </div>
            <button
              onClick={handleSearch}
              className="bg-blue-900 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-blue-800 transition-colors w-full sm:w-auto"
            >
              Search
            </button>
            <button
              onClick={() => setAddAssetOnlyPopup(true)}
              className="bg-green-600 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-green-700 transition-colors w-full sm:w-auto justify-center"
            >
              <Plus size={20} /> Add New Asset
            </button>
            <button
              onClick={() => setUploadPopup(true)}
              className="bg-gray-600 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-gray-700 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Upload size={20} /> Upload Data
            </button>
            <input
              type="text"
              placeholder="Enter CC ID for Report"
              value={reportCostCenterId}
              onChange={(e) => setReportCostCenterId(e.target.value)}
              className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 w-full sm:w-auto"
            />
            <button
              onClick={handleGenerateReport}
              className="bg-cyan-600 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-cyan-700 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <FileText size={20} /> Generate Report
            </button>
          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-300 shadow-sm">
            <table className="min-w-full border-collapse table-fixed text-left">
              <thead className="bg-blue-100 text-blue-900">
                <tr>
                  <th className="p-3 w-32">Serial No</th>
                  <th className="p-3 w-36">Manufacturer</th>
                  <th className="p-3 w-48">Model</th>
                  <th className="p-3 w-32">Date</th>
                  <th className="p-3 w-32">Status</th>
                  <th className="p-3 w-36">Assigned To</th>
                  <th className="p-3 w-40">Actions</th>
                </tr>
              </thead>
              <tbody>
                {assetsToDisplay.map((asset) => (
                  <tr
                    key={asset.serial}
                    className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <td className="p-3 break-words">{asset.serial}</td>
                    <td className="p-3 break-words">{asset.manufacturer}</td>
                    <td className="p-3 break-words">{asset.model}</td>

                    <td className="p-3 break-words">
                      {asset.status === "Assigned" &&
                      asset.assignedTo?.assignedDate
                        ? asset.assignedTo.assignedDate
                        : asset.date}
                    </td>

                    <td className="p-3">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold 
                          ${
                            asset.status === "Available"
                              ? "bg-green-200 text-green-800"
                              : asset.status === "Assigned"
                              ? "bg-red-200 text-red-800"
                              : "bg-yellow-200 text-yellow-800"
                          }`}
                      >
                        {asset.status}
                      </span>
                    </td>
                    <td className="p-3 break-words">
                      {asset.assignedTo ? (
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() =>
                              setSelectedEmployee({
                                ...asset.assignedTo,
                                name: `${asset.assignedTo.firstName} ${asset.assignedTo.lastName}`.trim(),
                              })
                            }
                            className="text-blue-700 underline hover:no-underline"
                          >
                            {asset.assignedTo.employeeId}
                          </button>
                          <button onClick={() => setEditManagerPopup(asset)}>
                            <Edit
                              size={16}
                              className="text-gray-500 hover:text-blue-600"
                            />
                          </button>
                        </div>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="p-3 flex space-x-2">
                      {asset.status === "Available" ? (
                        <button
                          onClick={() => setAssignPopup(asset)}
                          className="bg-green-600 text-white font-semibold px-3 py-1 rounded-lg shadow-sm hover:bg-green-700 transition-colors flex items-center gap-1 text-sm"
                        >
                          <Plus size={16} /> Assign
                        </button>
                      ) : (
                        <>
                          <button
                            onClick={() =>
                              setRequestPopup({ asset, type: "Return" })
                            }
                            className={`text-white font-semibold px-3 py-1 rounded-lg shadow-sm transition-colors flex items-center gap-1 text-sm ${
                              asset.status === "Pending Transfer"
                                ? "bg-gray-500 cursor-not-allowed"
                                : "bg-blue-600 hover:bg-blue-700"
                            }`}
                            disabled={asset.status === "Pending Transfer"}
                          >
                            <Package size={16} /> Return
                          </button>
                          <button
                            onClick={() =>
                              setRequestPopup({ asset, type: "Replacement" })
                            }
                            className={`text-white font-semibold px-3 py-1 rounded-lg shadow-sm transition-colors flex items-center gap-1 text-sm ${
                              asset.status === "Pending Transfer"
                                ? "bg-gray-500 cursor-not-allowed"
                                : "bg-yellow-600 hover:bg-yellow-700"
                            }`}
                            disabled={asset.status === "Pending Transfer"}
                          >
                            <ArrowLeftRight size={16} /> Replace
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
                {assetsToDisplay.length === 0 && (
                  <tr>
                    <td colSpan="7" className="p-4 text-center text-gray-500">
                      {searchValue
                        ? "No results found for your search query."
                        : "No assets found in your managed Cost Centres."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {pagination.totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-6">
              <button
                onClick={() => loadAssets(pagination.page - 1)}
                disabled={pagination.page === 1}
                className="bg-blue-900 text-white font-semibold px-6 py-2 rounded-lg shadow-md hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="text-gray-700">
                Page {pagination.page} of {pagination.totalPages} (
                {pagination.total} total assets)
              </span>
              <button
                onClick={() => loadAssets(pagination.page + 1)}
                disabled={pagination.page === pagination.totalPages}
                className="bg-blue-900 text-white font-semibold px-6 py-2 rounded-lg shadow-md hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}

          {/* View All / Show Less Buttons (for local viewing) */}
          <div className="flex justify-center items-center mt-4">
            {showViewMore && (
              <button
                onClick={() => setAssetsToShow(managerScopedAssets.length)}
                className="bg-blue-900 text-white font-semibold px-6 py-2 rounded-full shadow-md hover:bg-blue-800 transition-colors"
              >
                View All ({managerScopedAssets.length} managed assets on this
                page)
              </button>
            )}
            {showViewLess && (
              <button
                onClick={() => setAssetsToShow(5)}
                className="bg-blue-900 text-white font-semibold px-6 py-2 rounded-full shadow-md hover:bg-blue-800 transition-colors"
              >
                Show Less
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Popups (Simplified for brevity, assuming content is correct) */}

      {/* Employee Details Popup */}
      {selectedEmployee && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-40 animate-fadeIn">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-sm transform scale-100 transition-transform duration-300">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-blue-900">
                Employee Details
              </h2>
              <button
                onClick={() => setSelectedEmployee(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <XCircle size={24} />
              </button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <User size={18} className="text-blue-500" />{" "}
                <p>
                  <strong>Name:</strong> {selectedEmployee.name}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <ClipboardList size={18} className="text-blue-500" />{" "}
                <p>
                  <strong>ID:</strong> {selectedEmployee.employeeId}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={18} className="text-blue-500" />{" "}
                <p>
                  <strong>Email:</strong> {selectedEmployee.email}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <User size={18} className="text-blue-500" />{" "}
                <p>
                  <strong>Line Manager:</strong> {selectedEmployee.lineManager}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <ClipboardList size={18} className="text-blue-500" />{" "}
                <p>
                  <strong>Line Manager ID:</strong>{" "}
                  {selectedEmployee.lineManagerId}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={18} className="text-blue-500" />{" "}
                <p>
                  <strong>Line Manager Email:</strong>{" "}
                  {selectedEmployee.lineManagerEmail}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Building size={18} className="text-blue-500" />{" "}
                <p>
                  <strong>Cost Center ID:</strong>{" "}
                  {selectedEmployee.costCenterId}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <ClipboardList size={18} className="text-blue-500" />{" "}
                <p>
                  <strong>Assigned Date:</strong>{" "}
                  {selectedEmployee.assignedDate}
                </p>
              </div>
            </div>
            <button
              onClick={() => setSelectedEmployee(null)}
              className="mt-6 w-full bg-blue-900 text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-blue-800 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Add New Asset Popup */}
      {addAssetOnlyPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-40 animate-fadeIn">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-sm transform scale-100 transition-transform duration-300">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-blue-900">
                Add New Available Asset
              </h2>
              <button
                onClick={() => setAddAssetOnlyPopup(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <XCircle size={24} />
              </button>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Serial Number"
                value={newAsset.serial}
                onChange={(e) =>
                  setNewAsset({ ...newAsset, serial: e.target.value })
                }
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Manufacturer"
                value={newAsset.manufacturer}
                onChange={(e) =>
                  setNewAsset({ ...newAsset, manufacturer: e.target.value })
                }
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Model"
                value={newAsset.model}
                onChange={(e) =>
                  setNewAsset({ ...newAsset, model: e.target.value })
                }
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Cost Center ID"
                value={newAsset.costCenterId}
                onChange={(e) =>
                  setNewAsset({ ...newAsset, costCenterId: e.target.value })
                }
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="date"
                placeholder="Date Added"
                value={newAsset.date}
                onChange={(e) =>
                  setNewAsset({ ...newAsset, date: e.target.value })
                }
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setAddAssetOnlyPopup(false)}
                className="bg-gray-400 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-gray-500 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddAssetSave}
                className="bg-blue-900 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-blue-800 transition-colors"
              >
                Add Asset
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Assign Asset Popup */}
      {assignPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-40 animate-fadeIn">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-sm transform scale-100 transition-transform duration-300">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-blue-900">
                Assign Asset ({assignPopup.serial})
              </h2>
              <button
                onClick={() => setAssignPopup(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <XCircle size={24} />
              </button>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="First Name"
                value={assignDetails.firstName}
                onChange={(e) =>
                  setAssignDetails({
                    ...assignDetails,
                    firstName: e.target.value,
                  })
                }
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
              {/* FIX: Middle Name added as optional placeholder */}
              <input
                type="text"
                placeholder="Middle Name (Optional)"
                value={assignDetails.middleName}
                onChange={(e) =>
                  setAssignDetails({
                    ...assignDetails,
                    middleName: e.target.value,
                  })
                }
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Last Name"
                value={assignDetails.lastName}
                onChange={(e) =>
                  setAssignDetails({
                    ...assignDetails,
                    lastName: e.target.value,
                  })
                }
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Employee ID"
                value={assignDetails.employeeId}
                onChange={(e) =>
                  setAssignDetails({
                    ...assignDetails,
                    employeeId: e.target.value,
                  })
                }
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                placeholder="Employee Email"
                value={assignDetails.email}
                onChange={(e) =>
                  setAssignDetails({ ...assignDetails, email: e.target.value })
                }
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Line Manager"
                value={assignDetails.lineManager}
                onChange={(e) =>
                  setAssignDetails({
                    ...assignDetails,
                    lineManager: e.target.value,
                  })
                }
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Line Manager ID"
                value={assignDetails.lineManagerId}
                onChange={(e) =>
                  setAssignDetails({
                    ...assignDetails,
                    lineManagerId: e.target.value,
                  })
                }
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                placeholder="Line Manager Email"
                value={assignDetails.lineManagerEmail}
                onChange={(e) =>
                  setAssignDetails({
                    ...assignDetails,
                    lineManagerEmail: e.target.value,
                  })
                }
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                value={`Cost Center: ${assignPopup.costCenterId}`}
                disabled
                className="border border-gray-300 rounded-lg p-2 w-full bg-gray-100 text-gray-600 cursor-not-allowed"
              />
              {/* FIX APPLIED HERE: Displaying the current assignment date */}
              <input
                type="text"
                value={`Assignment Date: ${
                  new Date().toISOString().split("T")[0]
                }`}
                disabled
                className="border border-gray-300 rounded-lg p-2 w-full bg-gray-100 text-gray-600 cursor-not-allowed"
              />
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setAssignPopup(null)}
                className="bg-gray-400 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-gray-500 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAssignSave}
                className="bg-blue-900 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-blue-800 transition-colors"
              >
                Assign
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Data Popup */}
      {uploadPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-40 animate-fadeIn">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-sm transform scale-100 transition-transform duration-300">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-blue-900">
                Upload Asset Data
              </h2>
              <button
                onClick={() => setUploadPopup(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <XCircle size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Cost Centre ID"
                value={uploadCostCenterId}
                onChange={(e) => setUploadCostCenterId(e.target.value)}
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="file"
                accept=".xlsx, .xls, .csv"
                onChange={handleFileUpload}
                className="w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-blue-50 file:text-blue-700
                hover:file:bg-blue-100"
              />
            </div>
            <div className="flex flex-col gap-2 mt-6">
              <div className="flex justify-between gap-2">
                <button
                  onClick={() => setUploadPopup(false)}
                  className="w-1/2 bg-gray-400 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-gray-500 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUploadSave}
                  className="w-1/2 bg-blue-900 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-blue-800 transition-colors"
                >
                  Upload
                </button>
              </div>
              <button
                onClick={handleDeleteUploadedAssets}
                className="w-full bg-red-600 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-red-700 transition-colors flex items-center justify-center gap-2 mt-2"
              >
                <XCircle size={20} /> Delete Assets by CC ID
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Request Popup (Return/Replacement) */}
      {requestPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-40 animate-fadeIn">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-sm transform scale-100 transition-transform duration-300">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-blue-900">
                {requestPopup.type} Request
              </h2>
              <button
                onClick={() => setRequestPopup(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <XCircle size={24} />
              </button>
            </div>
            <textarea
              placeholder="Enter reason (max 25 words)"
              value={requestReason}
              onChange={(e) => setRequestReason(e.target.value)}
              className="border border-gray-300 rounded-lg p-2 w-full mb-4 resize-none focus:ring-2 focus:ring-blue-500"
              rows="3"
              maxLength={150}
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setRequestPopup(null)}
                className="bg-gray-400 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-gray-500 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() =>
                  handleSubmitRequest(requestPopup.asset, requestPopup.type)
                }
                className="bg-blue-900 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-blue-800 transition-colors"
              >
                Submit {requestPopup.type}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Manager Details Popup (Transfer Request) */}
      {editManagerPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-40 animate-fadeIn">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-sm transform scale-100 transition-transform duration-300">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-blue-900">
                Request Employee Transfer
              </h2>
              <button
                onClick={() => setEditManagerPopup(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <XCircle size={24} />
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Transfer request for **{editManagerPopup.assignedTo.employeeId}**
              currently managed by **{editManagerPopup.assignedTo.lineManager}
              **.
            </p>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="New Manager Name"
                value={editManagerDetails.newManagerName}
                onChange={(e) =>
                  setEditManagerDetails({
                    ...editManagerDetails,
                    newManagerName: e.target.value,
                  })
                }
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="New Manager ID"
                value={editManagerDetails.newManagerId}
                onChange={(e) =>
                  setEditManagerDetails({
                    ...editManagerDetails,
                    newManagerId: e.target.value,
                  })
                }
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                placeholder="New Manager Email (for notification)"
                value={editManagerDetails.newManagerEmail}
                onChange={(e) =>
                  setEditManagerDetails({
                    ...editManagerDetails,
                    newManagerEmail: e.target.value,
                  })
                }
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="New Cost Centre ID"
                value={editManagerDetails.newCostCenterId}
                onChange={(e) =>
                  setEditManagerDetails({
                    ...editManagerDetails,
                    newCostCenterId: e.target.value,
                  })
                }
                className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setEditManagerPopup(null)}
                className="bg-gray-400 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-gray-500 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleEditManagerSave}
                className="bg-blue-900 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-blue-800 transition-colors"
              >
                Submit for Approval
              </button>
            </div>
          </div>
        </div>
      )}

      {/* My Profile Popup */}
      {showProfile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-40 animate-fadeIn">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-sm transform scale-100 transition-transform duration-300">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-blue-900">
                My Profile
              </h2>
              <button
                onClick={() => setShowProfile(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <XCircle size={24} />
              </button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <User size={18} className="text-blue-500" />{" "}
                <p>
                  <strong>Name:</strong> {managerDetails.name}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <ClipboardList size={18} className="text-blue-500" />{" "}
                <p>
                  <strong>ID:</strong> {managerDetails.managerId}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={18} className="text-blue-500" />{" "}
                <p>
                  <strong>Email:</strong> {managerDetails.email}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Building size={18} className="text-blue-500" />{" "}
                <p>
                  <strong>Managed CCs:</strong>{" "}
                  {managerDetails.managedCostCenterIds.join(", ")}
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowProfile(false)}
              className="mt-6 w-full bg-blue-900 text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-blue-800 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TeamAssetManagerDashboard;
