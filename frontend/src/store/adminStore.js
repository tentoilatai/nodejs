import { create } from "zustand";
import axios from "axios";
import toast from "react-hot-toast";

const API_URL = import.meta.env.MODE === "development" ? "http://localhost:5000/api" : "/api";

axios.defaults.withCredentials = true;

export const useAdminStore = create((set) => ({
	stats: null,
	users: [],
	selectedUser: null,
	auditLogs: [],
	isLoading: false,
	error: null,

	// Get dashboard stats
	getDashboardStats: async () => {
		set({ isLoading: true, error: null });
		try {
			const response = await axios.get(`${API_URL}/admin/dashboard/stats`);
			set({ stats: response.data, isLoading: false });
			return response.data;
		} catch (error) {
			set({ error: error.response?.data?.message || "Error fetching stats", isLoading: false });
			throw error;
		}
	},

	// Get all users with filters
	getAllUsers: async (page = 1, limit = 10, search = "", role = "", isVerified = "", isBanned = "") => {
		set({ isLoading: true, error: null });
		try {
			const params = new URLSearchParams();
			if (page) params.append("page", page);
			if (limit) params.append("limit", limit);
			if (search) params.append("search", search);
			if (role) params.append("role", role);
			if (isVerified !== "") params.append("isVerified", isVerified);
			if (isBanned !== "") params.append("isBanned", isBanned);

			const response = await axios.get(`${API_URL}/admin/users?${params.toString()}`);
			set({ users: response.data.users, isLoading: false });
			return response.data;
		} catch (error) {
			set({ error: error.response?.data?.message || "Error fetching users", isLoading: false });
			throw error;
		}
	},

	// Get user by ID
	getUserById: async (id) => {
		set({ isLoading: true, error: null });
		try {
			const response = await axios.get(`${API_URL}/admin/users/${id}`);
			set({ selectedUser: response.data.user, isLoading: false });
			return response.data;
		} catch (error) {
			set({ error: error.response?.data?.message || "Error fetching user", isLoading: false });
			throw error;
		}
	},

	// Get user activity
	getUserActivity: async (id, page = 1, limit = 20) => {
		set({ isLoading: true, error: null });
		try {
			const response = await axios.get(`${API_URL}/admin/users/${id}/activity?page=${page}&limit=${limit}`);
			set({ isLoading: false });
			return response.data;
		} catch (error) {
			set({ error: error.response?.data?.message || "Error fetching activity", isLoading: false });
			throw error;
		}
	},

	// Update user
	updateUser: async (id, data) => {
		set({ isLoading: true, error: null });
		try {
			const response = await axios.put(`${API_URL}/admin/users/${id}`, data);
			set({ isLoading: false });
			toast.success("User updated successfully");
			return response.data;
		} catch (error) {
			const errorMessage = error.response?.data?.message || "Error updating user";
			set({ error: errorMessage, isLoading: false });
			toast.error(errorMessage);
			throw error;
		}
	},

	// Change user role
	changeUserRole: async (id, role) => {
		set({ isLoading: true, error: null });
		try {
			const response = await axios.put(`${API_URL}/admin/users/${id}/role`, { role });
			set({ isLoading: false });
			toast.success(`User role changed to ${role}`);
			return response.data;
		} catch (error) {
			const errorMessage = error.response?.data?.message || "Error changing role";
			set({ error: errorMessage, isLoading: false });
			toast.error(errorMessage);
			throw error;
		}
	},

	// Ban user
	banUser: async (id, reason) => {
		set({ isLoading: true, error: null });
		try {
			const response = await axios.post(`${API_URL}/admin/users/${id}/ban`, { reason });
			set({ isLoading: false });
			toast.success("User banned successfully");
			return response.data;
		} catch (error) {
			const errorMessage = error.response?.data?.message || "Error banning user";
			set({ error: errorMessage, isLoading: false });
			toast.error(errorMessage);
			throw error;
		}
	},

	// Unban user
	unbanUser: async (id) => {
		set({ isLoading: true, error: null });
		try {
			const response = await axios.post(`${API_URL}/admin/users/${id}/unban`);
			set({ isLoading: false });
			toast.success("User unbanned successfully");
			return response.data;
		} catch (error) {
			const errorMessage = error.response?.data?.message || "Error unbanning user";
			set({ error: errorMessage, isLoading: false });
			toast.error(errorMessage);
			throw error;
		}
	},

	// Delete user
	deleteUser: async (id) => {
		set({ isLoading: true, error: null });
		try {
			const response = await axios.delete(`${API_URL}/admin/users/${id}`);
			set({ isLoading: false });
			toast.success("User deleted successfully");
			return response.data;
		} catch (error) {
			const errorMessage = error.response?.data?.message || "Error deleting user";
			set({ error: errorMessage, isLoading: false });
			toast.error(errorMessage);
			throw error;
		}
	},

	// Reset user password
	resetUserPassword: async (id, newPassword) => {
		set({ isLoading: true, error: null });
		try {
			const response = await axios.post(`${API_URL}/admin/users/${id}/reset-password`, { newPassword });
			set({ isLoading: false });
			toast.success("Password reset successfully");
			return response.data;
		} catch (error) {
			const errorMessage = error.response?.data?.message || "Error resetting password";
			set({ error: errorMessage, isLoading: false });
			toast.error(errorMessage);
			throw error;
		}
	},

	// Get audit logs
	getAuditLogs: async (page = 1, limit = 20, userId = "", action = "", status = "") => {
		set({ isLoading: true, error: null });
		try {
			const params = new URLSearchParams();
			if (page) params.append("page", page);
			if (limit) params.append("limit", limit);
			if (userId) params.append("userId", userId);
			if (action) params.append("action", action);
			if (status) params.append("status", status);

			const response = await axios.get(`${API_URL}/admin/audit-logs?${params.toString()}`);
			set({ auditLogs: response.data.logs, isLoading: false });
			return response.data;
		} catch (error) {
			set({ error: error.response?.data?.message || "Error fetching audit logs", isLoading: false });
			throw error;
		}
	},

	// Clear errors
	clearError: () => set({ error: null }),

	// Clear selected user
	clearSelectedUser: () => set({ selectedUser: null }),
}));
