import api from "./api";

const employeeService = {
  // Get employee by ID
  getEmployee: async (employeeId) => {
    try {
      const response = await api.get(`/employees/${employeeId}`);
      // Backend returns { success: true, employee } directly
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message || "Failed to fetch employee",
      };
    }
  },

  // Create new employee
  createEmployee: async (employeeData) => {
    try {
      const response = await api.post("/employees", employeeData);
      // Backend returns { success: true, message, employee } directly
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message || "Failed to create employee",
      };
    }
  },

  // Update employee details
  updateEmployee: async (employeeId, employeeData) => {
    try {
      const response = await api.put(`/employees/${employeeId}`, employeeData);
      // Backend returns { success: true, message, employee } directly
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message || "Failed to update employee",
      };
    }
  },

  // Request employee transfer (manager)
  requestTransfer: async (employeeId, transferData) => {
    try {
      const response = await api.put(
        `/employees/${employeeId}/manager`,
        transferData
      );
      // Backend returns { success: true, message, transferRequest } directly
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message || "Failed to request transfer",
      };
    }
  },

  // Get all transfer requests (admin only)
  getTransferRequests: async () => {
    try {
      const response = await api.get("/employees/transfer-requests");
      // Backend returns { success: true, transferRequests } directly
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message ||
          "Failed to fetch transfer requests",
      };
    }
  },

  // Approve transfer request (admin only)
  approveTransfer: async (requestId) => {
    try {
      const response = await api.put(
        `/employees/transfer-requests/${requestId}/approve`
      );
      // Backend returns { success: true, message, request } directly
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message || "Failed to approve transfer",
      };
    }
  },

  // Reject transfer request (admin only)
  rejectTransfer: async (requestId, rejectionReason) => {
    try {
      const response = await api.put(
        `/employees/transfer-requests/${requestId}/reject`,
        {
          rejectionReason,
        }
      );
      // Backend returns { success: true, message, request } directly
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message || "Failed to reject transfer",
      };
    }
  },
};

export default employeeService;
