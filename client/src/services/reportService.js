import api from "./api";

const reportService = {
  // Bulk upload assets from CSV/Excel file
  bulkUpload: async (file, costCenterId) => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("costCenterId", costCenterId);

      const response = await api.post("/reports/assets/bulk-upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      // Backend returns { success: true, message, summary, errors } directly
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message || "Failed to upload file",
      };
    }
  },

  // Generate report (exports CSV)
  generateReport: async (filters = {}) => {
    try {
      const params = new URLSearchParams(filters).toString();
      const response = await api.get(`/reports/assets?${params}`, {
        responseType: "blob", // Important for file download
      });

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `asset_report_${filters.costCenterId || "all"}_${Date.now()}.csv`
      );
      document.body.appendChild(link);
      link.click();
      link.remove();

      return { success: true, message: "Report downloaded successfully" };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message || "Failed to generate report",
      };
    }
  },
};

export default reportService;
