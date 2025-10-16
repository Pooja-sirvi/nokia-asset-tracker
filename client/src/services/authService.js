import api from "./api";

const authService = {
  // Login user
  login: async (email, password) => {
    try {
      const response = await api.post("/auth/login", { email, password });
      if (response.data.success) {
        // Backend returns { success: true, user, token } directly (not nested in data.data)
        const { token, user } = response.data;
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        return { success: true, data: { token, user } };
      }
      return {
        success: false,
        message: response.data.error?.message || "Login failed",
      };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.error?.message ||
          "Network error. Please try again.",
      };
    }
  },

  // Logout user
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  // Get current user from localStorage
  getCurrentUser: () => {
    try {
      const user = localStorage.getItem("user");
      return user ? JSON.parse(user) : null;
    } catch (error) {
      return null;
    }
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem("token");
  },
};

export default authService;
