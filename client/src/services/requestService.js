import api from "./api";

const requestService = {
  // Submit a return/replacement request (manager)
  submitRequest: async (requestData) => {
    try {
      const response = await api.post("/requests", requestData);
      // Backend returns { success: true, message, request } directly
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message || "Failed to submit request",
      };
    }
  },

  // Get all requests (filtered by role)
  getAllRequests: async () => {
    try {
      const response = await api.get("/requests");
      // Backend returns { success: true, requests } directly
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message || "Failed to fetch requests",
      };
    }
  },

  // Approve request (admin only)
  approveRequest: async (requestId) => {
    try {
      const response = await api.put(`/requests/${requestId}/approve`);
      // Backend returns { success: true, message, request } directly
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message || "Failed to approve request",
      };
    }
  },

  // Reject request (admin only)
  rejectRequest: async (requestId, rejectionReason) => {
    try {
      const response = await api.put(`/requests/${requestId}/reject`, {
        rejectionReason,
      });
      // Backend returns { success: true, message, request } directly
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message || "Failed to reject request",
      };
    }
  },
};

export default requestService;
