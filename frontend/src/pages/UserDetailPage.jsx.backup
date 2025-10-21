import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
	ArrowLeft,
	Mail,
	Calendar,
	Shield,
	CheckCircle,
	XCircle,
	Edit,
	Key,
	Ban,
	Trash2,
	Activity,
	AlertTriangle,
} from "lucide-react";
import { useAdminStore } from "../store/adminStore";
import { formatDate } from "../utils/date";
import AdminLayout from "../components/AdminLayout";
import EditUserModal from "../components/EditUserModal";
import BanUserModal from "../components/BanUserModal";
import ChangeRoleModal from "../components/ChangeRoleModal";
import ResetPasswordModal from "../components/ResetPasswordModal";
import DeleteUserConfirmModal from "../components/DeleteUserConfirmModal";

const UserDetailPage = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const { selectedUser, getUserById, unbanUser, isLoading } = useAdminStore();
	const [showEditModal, setShowEditModal] = useState(false);
	const [showBanModal, setShowBanModal] = useState(false);
	const [showRoleModal, setShowRoleModal] = useState(false);
	const [showPasswordModal, setShowPasswordModal] = useState(false);
	const [showDeleteModal, setShowDeleteModal] = useState(false);

	useEffect(() => {
		getUserById(id);
	}, [id, getUserById]);

	const handleUnban = async () => {
		if (confirm("Are you sure you want to unban this user?")) {
			await unbanUser(id);
			getUserById(id);
		}
	};

	const handleSuccess = () => {
		getUserById(id);
	};

	const getRoleBadgeColor = (role) => {
		switch (role) {
			case "superadmin":
				return "bg-red-500/20 text-red-400 border-red-500/50";
			case "admin":
				return "bg-purple-500/20 text-purple-400 border-purple-500/50";
			default:
				return "bg-blue-500/20 text-blue-400 border-blue-500/50";
		}
	};

	if (isLoading || !selectedUser) {
		return (
			<AdminLayout>
				<div className='flex items-center justify-center h-full'>
					<div className='animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500'></div>
				</div>
			</AdminLayout>
		);
	}

	return (
		<AdminLayout>
			<div className='space-y-6'>
				{/* Back Button */}
				<button
					onClick={() => navigate("/admin/users")}
					className='flex items-center gap-2 text-gray-400 hover:text-white transition-colors'
				>
					<ArrowLeft className='w-4 h-4' />
					Back to Users
				</button>

				{/* Ban Alert */}
				{selectedUser.isBanned && (
					<motion.div
						initial={{ opacity: 0, y: -20 }}
						animate={{ opacity: 1, y: 0 }}
						className='bg-red-900/20 border border-red-500/50 rounded-2xl p-6'
					>
						<div className='flex items-start gap-3'>
							<AlertTriangle className='w-6 h-6 text-red-500 flex-shrink-0 mt-0.5' />
							<div className='flex-1'>
								<h3 className='text-lg font-semibold text-red-400 mb-2'>This user is banned</h3>
								<p className='text-sm text-red-300 mb-2'>
									<span className='font-semibold'>Reason:</span> {selectedUser.banReason || "No reason provided"}
								</p>
								<p className='text-sm text-red-300'>
									<span className='font-semibold'>Banned on:</span> {formatDate(selectedUser.bannedAt)}
								</p>
							</div>
						</div>
					</motion.div>
				)}

				<div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
					{/* User Info Card */}
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						className='lg:col-span-1 bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl border border-gray-700 p-6'
					>
						<div className='flex flex-col items-center text-center mb-6'>
							{selectedUser.avatar ? (
								<img
									src={selectedUser.avatar}
									alt={selectedUser.name}
									className='w-32 h-32 rounded-full object-cover mb-4'
								/>
							) : (
								<div className='w-32 h-32 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center text-white text-5xl font-bold mb-4'>
									{selectedUser.name?.charAt(0).toUpperCase()}
								</div>
							)}
							<h2 className='text-2xl font-bold text-white mb-2'>{selectedUser.name}</h2>
							<span
								className={`px-4 py-1.5 text-sm font-semibold rounded-full border ${getRoleBadgeColor(
									selectedUser.role
								)}`}
							>
								{selectedUser.role.toUpperCase()}
							</span>
						</div>

						<div className='space-y-4'>
							<div className='flex items-center gap-3 text-gray-300'>
								<Mail className='w-5 h-5 text-gray-400' />
								<div className='flex-1'>
									<p className='text-sm text-gray-400'>Email</p>
									<p className='font-medium'>{selectedUser.email}</p>
								</div>
								{selectedUser.isVerified && <CheckCircle className='w-5 h-5 text-green-400' />}
							</div>
							<div className='flex items-center gap-3 text-gray-300'>
								<Calendar className='w-5 h-5 text-gray-400' />
								<div>
									<p className='text-sm text-gray-400'>Member Since</p>
									<p className='font-medium'>{formatDate(selectedUser.createdAt)}</p>
								</div>
							</div>
							<div className='flex items-center gap-3 text-gray-300'>
								<Activity className='w-5 h-5 text-gray-400' />
								<div>
									<p className='text-sm text-gray-400'>Last Login</p>
									<p className='font-medium'>{formatDate(selectedUser.lastLogin)}</p>
								</div>
							</div>
							{selectedUser.bio && (
								<div className='pt-4 border-t border-gray-700'>
									<p className='text-sm text-gray-400 mb-2'>Bio</p>
									<p className='text-gray-300'>{selectedUser.bio}</p>
								</div>
							)}
						</div>
					</motion.div>

					{/* Actions Card */}
					<motion.div
						initial={{ opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						className='lg:col-span-2 bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl border border-gray-700 p-6'
					>
						<h3 className='text-xl font-bold text-white mb-6'>Actions</h3>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								onClick={() => setShowEditModal(true)}
								className='flex items-center gap-3 px-6 py-4 bg-blue-500 bg-opacity-20 hover:bg-opacity-30 text-blue-400 rounded-xl border border-blue-500/30 hover:border-blue-500 transition-all'
							>
								<Edit className='w-5 h-5' />
								<div className='text-left'>
									<p className='font-semibold'>Edit User</p>
									<p className='text-xs opacity-75'>Update user information</p>
								</div>
							</motion.button>

							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								onClick={() => setShowRoleModal(true)}
								className='flex items-center gap-3 px-6 py-4 bg-purple-500 bg-opacity-20 hover:bg-opacity-30 text-purple-400 rounded-xl border border-purple-500/30 hover:border-purple-500 transition-all'
							>
								<Shield className='w-5 h-5' />
								<div className='text-left'>
									<p className='font-semibold'>Change Role</p>
									<p className='text-xs opacity-75'>Modify user permissions</p>
								</div>
							</motion.button>

							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								onClick={() => setShowPasswordModal(true)}
								className='flex items-center gap-3 px-6 py-4 bg-yellow-500 bg-opacity-20 hover:bg-opacity-30 text-yellow-400 rounded-xl border border-yellow-500/30 hover:border-yellow-500 transition-all'
							>
								<Key className='w-5 h-5' />
								<div className='text-left'>
									<p className='font-semibold'>Reset Password</p>
									<p className='text-xs opacity-75'>Set new password</p>
								</div>
							</motion.button>

							{selectedUser.isBanned ? (
								<motion.button
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
									onClick={handleUnban}
									className='flex items-center gap-3 px-6 py-4 bg-green-500 bg-opacity-20 hover:bg-opacity-30 text-green-400 rounded-xl border border-green-500/30 hover:border-green-500 transition-all'
								>
									<CheckCircle className='w-5 h-5' />
									<div className='text-left'>
										<p className='font-semibold'>Unban User</p>
										<p className='text-xs opacity-75'>Restore access</p>
									</div>
								</motion.button>
							) : (
								<motion.button
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
									onClick={() => setShowBanModal(true)}
									className='flex items-center gap-3 px-6 py-4 bg-orange-500 bg-opacity-20 hover:bg-opacity-30 text-orange-400 rounded-xl border border-orange-500/30 hover:border-orange-500 transition-all'
								>
									<Ban className='w-5 h-5' />
									<div className='text-left'>
										<p className='font-semibold'>Ban User</p>
										<p className='text-xs opacity-75'>Restrict access</p>
									</div>
								</motion.button>
							)}

							<Link to={`/admin/users/${id}/activity`} className='md:col-span-2'>
								<motion.button
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
									className='w-full flex items-center gap-3 px-6 py-4 bg-cyan-500 bg-opacity-20 hover:bg-opacity-30 text-cyan-400 rounded-xl border border-cyan-500/30 hover:border-cyan-500 transition-all'
								>
									<Activity className='w-5 h-5' />
									<div className='text-left'>
										<p className='font-semibold'>View Activity</p>
										<p className='text-xs opacity-75'>See user activity history</p>
									</div>
								</motion.button>
							</Link>

							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								onClick={() => setShowDeleteModal(true)}
								className='md:col-span-2 flex items-center gap-3 px-6 py-4 bg-red-500 bg-opacity-20 hover:bg-opacity-30 text-red-400 rounded-xl border border-red-500/30 hover:border-red-500 transition-all'
							>
								<Trash2 className='w-5 h-5' />
								<div className='text-left'>
									<p className='font-semibold'>Delete User</p>
									<p className='text-xs opacity-75'>Permanently remove user</p>
								</div>
							</motion.button>
						</div>
					</motion.div>
				</div>
			</div>

			{/* Modals */}
			{showEditModal && (
				<EditUserModal user={selectedUser} onClose={() => setShowEditModal(false)} onSuccess={handleSuccess} />
			)}
			{showBanModal && (
				<BanUserModal user={selectedUser} onClose={() => setShowBanModal(false)} onSuccess={handleSuccess} />
			)}
			{showRoleModal && (
				<ChangeRoleModal user={selectedUser} onClose={() => setShowRoleModal(false)} onSuccess={handleSuccess} />
			)}
			{showPasswordModal && (
				<ResetPasswordModal
					user={selectedUser}
					onClose={() => setShowPasswordModal(false)}
					onSuccess={handleSuccess}
				/>
			)}
			{showDeleteModal && (
				<DeleteUserConfirmModal
					user={selectedUser}
					onClose={() => setShowDeleteModal(false)}
					onSuccess={() => navigate("/admin/users")}
				/>
			)}
		</AdminLayout>
	);
};

export default UserDetailPage;
