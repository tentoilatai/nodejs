import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EmailIcon from '@mui/icons-material/Email';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ShieldIcon from '@mui/icons-material/Shield';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import EditIcon from '@mui/icons-material/Edit';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import BlockIcon from '@mui/icons-material/Block';
import DeleteIcon from '@mui/icons-material/Delete';
import TimelineIcon from '@mui/icons-material/Timeline';
import WarningIcon from '@mui/icons-material/Warning';
import { useAdminStore } from "../store/adminStore";
import { formatDate } from "../utils/date";
import AdminLayout from "../components/AdminLayout";
import colors from "../styles/colors";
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
					className='flex items-center gap-2 transition-colors'
					style={{ color: colors.textSecondary }}
					onMouseEnter={(e) => e.currentTarget.style.color = colors.primary}
					onMouseLeave={(e) => e.currentTarget.style.color = colors.textSecondary}
				>
					<ArrowBackIcon style={{ fontSize: 20 }} />
					<span>Back to Users</span>
				</button>

				{/* Ban Alert */}
				{selectedUser.isBanned && (
					<motion.div
						initial={{ opacity: 0, y: -20 }}
						animate={{ opacity: 1, y: 0 }}
						className='rounded-2xl p-6'
						style={{ 
							backgroundColor: `${colors.danger}1A`,
							border: `1px solid ${colors.danger}66`
						}}
					>
						<div className='flex items-start gap-3'>
							<WarningIcon style={{ fontSize: 28, color: colors.danger, flexShrink: 0 }} />
							<div className='flex-1'>
								<h3 className='text-lg font-semibold mb-2' style={{ color: colors.danger }}>
									This user is banned
								</h3>
								<p className='text-sm mb-2' style={{ color: colors.danger, opacity: 0.9 }}>
									<span className='font-semibold'>Reason:</span> {selectedUser.banReason || "No reason provided"}
								</p>
								<p className='text-sm' style={{ color: colors.danger, opacity: 0.9 }}>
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
						className='lg:col-span-1 rounded-2xl p-6'
						style={{ 
							backgroundColor: colors.bgCard,
							border: `1px solid ${colors.border}`
						}}
					>
						<div className='flex flex-col items-center text-center mb-6'>
							{selectedUser.avatar ? (
								<img
									src={selectedUser.avatar}
									alt={selectedUser.name}
									className='w-32 h-32 rounded-full object-cover mb-4'
								/>
							) : (
								<div 
									className='w-32 h-32 rounded-full flex items-center justify-center text-5xl font-bold mb-4'
									style={{ 
										backgroundColor: colors.primary,
										color: colors.textLight
									}}
								>
									{selectedUser.name?.charAt(0).toUpperCase()}
								</div>
							)}
							<h2 className='text-2xl font-bold mb-2' style={{ color: colors.textPrimary }}>
								{selectedUser.name}
							</h2>
							<span
								className={`px-4 py-1.5 text-sm font-semibold rounded-full border ${getRoleBadgeColor(
									selectedUser.role
								)}`}
							>
								{selectedUser.role.toUpperCase()}
							</span>
						</div>

						<div className='space-y-4'>
							<div className='flex items-center gap-3'>
								<EmailIcon style={{ fontSize: 24, color: colors.textSecondary }} />
								<div className='flex-1'>
									<p className='text-sm' style={{ color: colors.textSecondary }}>Email</p>
									<p className='font-medium' style={{ color: colors.textPrimary }}>{selectedUser.email}</p>
								</div>
								{selectedUser.isVerified && <CheckCircleIcon style={{ fontSize: 24, color: colors.success }} />}
							</div>
							<div className='flex items-center gap-3'>
								<CalendarTodayIcon style={{ fontSize: 24, color: colors.textSecondary }} />
								<div>
									<p className='text-sm' style={{ color: colors.textSecondary }}>Member Since</p>
									<p className='font-medium' style={{ color: colors.textPrimary }}>{formatDate(selectedUser.createdAt)}</p>
								</div>
							</div>
							<div className='flex items-center gap-3'>
								<TimelineIcon style={{ fontSize: 24, color: colors.textSecondary }} />
								<div>
									<p className='text-sm' style={{ color: colors.textSecondary }}>Last Login</p>
									<p className='font-medium' style={{ color: colors.textPrimary }}>{formatDate(selectedUser.lastLogin)}</p>
								</div>
							</div>
							{selectedUser.bio && (
								<div className='pt-4' style={{ borderTop: `1px solid ${colors.border}` }}>
									<p className='text-sm mb-2' style={{ color: colors.textSecondary }}>Bio</p>
									<p style={{ color: colors.textPrimary }}>{selectedUser.bio}</p>
								</div>
							)}
						</div>
					</motion.div>

					{/* Actions Card */}
					<motion.div
						initial={{ opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						className='lg:col-span-2 rounded-2xl p-6'
						style={{ 
							backgroundColor: colors.bgCard,
							border: `1px solid ${colors.border}`
						}}
					>
						<h3 className='text-xl font-bold mb-6' style={{ color: colors.textPrimary }}>Actions</h3>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
							{/* Edit User */}
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								onClick={() => setShowEditModal(true)}
								className='flex items-center gap-3 px-6 py-4 rounded-xl border transition-all min-h-[72px]'
								style={{
									backgroundColor: `${colors.primary}1A`,
									borderColor: `${colors.primary}66`,
									color: colors.primary
								}}
								onMouseEnter={(e) => {
									e.currentTarget.style.backgroundColor = `${colors.primary}26`;
									e.currentTarget.style.borderColor = colors.primary;
								}}
								onMouseLeave={(e) => {
									e.currentTarget.style.backgroundColor = `${colors.primary}1A`;
									e.currentTarget.style.borderColor = `${colors.primary}66`;
								}}
							>
								<EditIcon style={{ fontSize: 24 }} />
								<div className='text-left'>
									<p className='font-semibold'>Edit User</p>
									<p className='text-xs opacity-75'>Update user information</p>
								</div>
							</motion.button>

							{/* Change Role */}
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								onClick={() => setShowRoleModal(true)}
								className='flex items-center gap-3 px-6 py-4 rounded-xl border transition-all min-h-[72px]'
								style={{
									backgroundColor: '#6f42c11A',
									borderColor: '#6f42c166',
									color: '#6f42c1'
								}}
								onMouseEnter={(e) => {
									e.currentTarget.style.backgroundColor = '#6f42c126';
									e.currentTarget.style.borderColor = '#6f42c1';
								}}
								onMouseLeave={(e) => {
									e.currentTarget.style.backgroundColor = '#6f42c11A';
									e.currentTarget.style.borderColor = '#6f42c166';
								}}
							>
								<ShieldIcon style={{ fontSize: 24 }} />
								<div className='text-left'>
									<p className='font-semibold'>Change Role</p>
									<p className='text-xs opacity-75'>Modify user permissions</p>
								</div>
							</motion.button>

							{/* Reset Password */}
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								onClick={() => setShowPasswordModal(true)}
								className='flex items-center gap-3 px-6 py-4 rounded-xl border transition-all min-h-[72px]'
								style={{
									backgroundColor: `${colors.warning}1A`,
									borderColor: `${colors.warning}66`,
									color: colors.warning
								}}
								onMouseEnter={(e) => {
									e.currentTarget.style.backgroundColor = `${colors.warning}26`;
									e.currentTarget.style.borderColor = colors.warning;
								}}
								onMouseLeave={(e) => {
									e.currentTarget.style.backgroundColor = `${colors.warning}1A`;
									e.currentTarget.style.borderColor = `${colors.warning}66`;
								}}
							>
								<VpnKeyIcon style={{ fontSize: 24 }} />
								<div className='text-left'>
									<p className='font-semibold'>Reset Password</p>
									<p className='text-xs opacity-75'>Set new password</p>
								</div>
							</motion.button>

							{/* Ban/Unban Button */}
							{selectedUser.isBanned ? (
								<motion.button
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
									onClick={handleUnban}
									className='flex items-center gap-3 px-6 py-4 rounded-xl border transition-all min-h-[72px]'
									style={{
										backgroundColor: `${colors.success}1A`,
										borderColor: `${colors.success}66`,
										color: colors.success
									}}
									onMouseEnter={(e) => {
										e.currentTarget.style.backgroundColor = `${colors.success}26`;
										e.currentTarget.style.borderColor = colors.success;
									}}
									onMouseLeave={(e) => {
										e.currentTarget.style.backgroundColor = `${colors.success}1A`;
										e.currentTarget.style.borderColor = `${colors.success}66`;
									}}
								>
									<CheckCircleIcon style={{ fontSize: 24 }} />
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
									className='flex items-center gap-3 px-6 py-4 rounded-xl border transition-all min-h-[72px]'
									style={{
										backgroundColor: '#ff851b1A',
										borderColor: '#ff851b66',
										color: '#ff851b'
									}}
									onMouseEnter={(e) => {
										e.currentTarget.style.backgroundColor = '#ff851b26';
										e.currentTarget.style.borderColor = '#ff851b';
									}}
									onMouseLeave={(e) => {
										e.currentTarget.style.backgroundColor = '#ff851b1A';
										e.currentTarget.style.borderColor = '#ff851b66';
									}}
								>
									<BlockIcon style={{ fontSize: 24 }} />
									<div className='text-left'>
										<p className='font-semibold'>Ban User</p>
										<p className='text-xs opacity-75'>Restrict access</p>
									</div>
								</motion.button>
							)}

							{/* View Activity */}
							<Link to={`/admin/users/${id}/activity`} className='md:col-span-2'>
								<motion.button
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
									className='w-full flex items-center gap-3 px-6 py-4 rounded-xl border transition-all min-h-[72px]'
									style={{
										backgroundColor: `${colors.info}1A`,
										borderColor: `${colors.info}66`,
										color: colors.info
									}}
									onMouseEnter={(e) => {
										e.currentTarget.style.backgroundColor = `${colors.info}26`;
										e.currentTarget.style.borderColor = colors.info;
									}}
									onMouseLeave={(e) => {
										e.currentTarget.style.backgroundColor = `${colors.info}1A`;
										e.currentTarget.style.borderColor = `${colors.info}66`;
									}}
								>
									<TimelineIcon style={{ fontSize: 24 }} />
									<div className='text-left'>
										<p className='font-semibold'>View Activity</p>
										<p className='text-xs opacity-75'>See user activity history</p>
									</div>
								</motion.button>
							</Link>

							{/* Delete User */}
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								onClick={() => setShowDeleteModal(true)}
								className='md:col-span-2 flex items-center gap-3 px-6 py-4 rounded-xl border transition-all min-h-[72px]'
								style={{
									backgroundColor: `${colors.danger}1A`,
									borderColor: `${colors.danger}66`,
									color: colors.danger
								}}
								onMouseEnter={(e) => {
									e.currentTarget.style.backgroundColor = `${colors.danger}26`;
									e.currentTarget.style.borderColor = colors.danger;
								}}
								onMouseLeave={(e) => {
									e.currentTarget.style.backgroundColor = `${colors.danger}1A`;
									e.currentTarget.style.borderColor = `${colors.danger}66`;
								}}
							>
								<DeleteIcon style={{ fontSize: 24 }} />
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