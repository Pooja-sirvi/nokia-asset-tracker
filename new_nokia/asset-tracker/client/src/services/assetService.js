import api from "./api";

const assetService = {
  // Get all assets (filtered by user role and cost centers)
  getAllAssets: async (filters = {}) => {
    try {
      // Build query params, filtering out empty values
      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v != null && v !== "")
      );
      const params = new URLSearchParams(cleanFilters).toString();
      const url = params ? `/assets?${params}` : "/assets";
      const response = await api.get(url);
      // Backend returns { success: true, assets, pagination } directly
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message || "Failed to fetch assets",
      };
    }
  },

  // Add a new asset
  addAsset: async (assetData) => {
    try {
      const response = await api.post("/assets", assetData);
      // Backend returns { success: true, message, asset }
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.error?.message || "Failed to add asset",
      };
    }
  },

  // Assign asset to employee
  assignAsset: async (serial, employeeData) => {
    try {
      const response = await api.put(`/assets/${serial}/assign`, employeeData);
      // Backend returns { success: true, message, asset }
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message || "Failed to assign asset",
      };
    }
  },

  // Reissue asset (admin only)
  reissueAsset: async (serial, employeeData) => {
    try {
      const response = await api.put(`/assets/${serial}/reissue`, employeeData);
      // Backend returns { success: true, message, asset }
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message || "Failed to reissue asset",
      };
    }
  },

  // Delete/Archive asset (admin only)
  deleteAsset: async (serial, reason) => {
    try {
      const response = await api.delete(`/assets/${serial}`, {
        data: { reason },
      });
      // Backend returns { success: true, message }
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message || "Failed to delete asset",
      };
    }
  },

  // Get deleted assets history (admin only)
  getDeletedAssets: async () => {
    try {
      const response = await api.get("/assets/history");
      // Backend returns { success: true, deletedAssets }
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message ||
          "Failed to fetch deleted assets",
      };
    }
  },

  // Search assets
  searchAssets: async (query) => {
    try {
      const response = await api.get(`/assets?search=${query}`);
      // Backend returns { success: true, assets, filters }
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message || "Failed to search assets",
      };
    }
  },
};

export default assetService;
