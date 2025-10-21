import { create } from "zustand";
import axios from "axios";
import toast from "react-hot-toast";

const API_URL = import.meta.env.MODE === "development" ? "http://localhost:5000/api" : "/api";

axios.defaults.withCredentials = true;

export const useProfileStore = create((set) => ({
	profile: null,
	sessions: [],
	loginHistory: [],
	isLoading: false,
	error: null,

	// Get profile
	getProfile: async () => {
		set({ isLoading: true, error: null });
		try {
			const response = await axios.get(`${API_URL}/profile`);
			set({ profile: response.data.user, isLoading: false });
			return response.data;
		} catch (error) {
			set({ error: error.response?.data?.message || "Error fetching profile", isLoading: false });
			throw error;
		}
	},

	// Update profile
	updateProfile: async (data) => {
		set({ isLoading: true, error: null });
		try {
			const response = await axios.put(`${API_URL}/profile/update`, data);
			set({ profile: response.data.user, isLoading: false });
			toast.success("Profile updated successfully");
			return response.data;
		} catch (error) {
			const errorMessage = error.response?.data?.message || "Error updating profile";
			set({ error: errorMessage, isLoading: false });
			toast.error(errorMessage);
			throw error;
		}
	},

	// Change password
	changePassword: async (currentPassword, newPassword) => {
		set({ isLoading: true, error: null });
		try {
			const response = await axios.post(`${API_URL}/profile/change-password`, {
				currentPassword,
				newPassword,
			});
			set({ isLoading: false });
			toast.success("Password changed successfully");
			return response.data;
		} catch (error) {
			const errorMessage = error.response?.data?.message || "Error changing password";
			set({ error: errorMessage, isLoading: false });
			toast.error(errorMessage);
			throw error;
		}
	},

	// Delete account
	deleteAccount: async (password) => {
		set({ isLoading: true, error: null });
		try {
			const response = await axios.delete(`${API_URL}/profile/delete`, {
				data: { password },
			});
			set({ profile: null, isLoading: false });
			toast.success("Account deleted successfully");
			return response.data;
		} catch (error) {
			const errorMessage = error.response?.data?.message || "Error deleting account";
			set({ error: errorMessage, isLoading: false });
			toast.error(errorMessage);
			throw error;
		}
	},

	// Get active sessions
	getSessions: async () => {
		set({ isLoading: true, error: null });
		try {
			const response = await axios.get(`${API_URL}/profile/sessions`);
			set({ sessions: response.data.sessions, isLoading: false });
			return response.data;
		} catch (error) {
			set({ error: error.response?.data?.message || "Error fetching sessions", isLoading: false });
			throw error;
		}
	},

	// Logout session
	logoutSession: async (sessionId) => {
		set({ isLoading: true, error: null });
		try {
			const response = await axios.delete(`${API_URL}/profile/sessions/${sessionId}`);
			// Remove from local state
			set((state) => ({
				sessions: state.sessions.filter((s) => s._id !== sessionId),
				isLoading: false,
			}));
			toast.success("Session terminated");
			return response.data;
		} catch (error) {
			const errorMessage = error.response?.data?.message || "Error terminating session";
			set({ error: errorMessage, isLoading: false });
			toast.error(errorMessage);
			throw error;
		}
	},

	// Logout all sessions
	logoutAllSessions: async () => {
		set({ isLoading: true, error: null });
		try {
			const response = await axios.post(`${API_URL}/profile/sessions/logout-all`);
			set({ sessions: [], isLoading: false });
			toast.success("All sessions terminated");
			return response.data;
		} catch (error) {
			const errorMessage = error.response?.data?.message || "Error terminating sessions";
			set({ error: errorMessage, isLoading: false });
			toast.error(errorMessage);
			throw error;
		}
	},

	// Get login history
	getLoginHistory: async (page = 1, limit = 20) => {
		set({ isLoading: true, error: null });
		try {
			const response = await axios.get(`${API_URL}/profile/login-history?page=${page}&limit=${limit}`);
			set({ loginHistory: response.data.history, isLoading: false });
			return response.data;
		} catch (error) {
			set({ error: error.response?.data?.message || "Error fetching login history", isLoading: false });
			throw error;
		}
	},

	// Clear errors
	clearError: () => set({ error: null }),
}));
