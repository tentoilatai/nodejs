import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useAuthStore } from "../store/authStore";
import { useProfileStore } from "../store/profileStore";
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import SecurityIcon from '@mui/icons-material/Security';
import EditIcon from '@mui/icons-material/Edit';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import DeleteIcon from '@mui/icons-material/Delete';
import HistoryIcon from '@mui/icons-material/History';
import CircularProgress from '@mui/material/CircularProgress';
import { formatDate } from "../utils/date";
import EditProfileModal from "../components/EditProfileModal";
import ChangePasswordModal from "../components/ChangePasswordModal";
import DeleteAccountModal from "../components/DeleteAccountModal";
import { Link } from "react-router-dom";
import colors from "../styles/colors";

const ProfilePage = () => {
	const { user } = useAuthStore();
	const { profile, getProfile, isLoading } = useProfileStore();
	const [showEditModal, setShowEditModal] = useState(false);
	const [showPasswordModal, setShowPasswordModal] = useState(false);
	const [showDeleteModal, setShowDeleteModal] = useState(false);

	useEffect(() => {
		getProfile();
	}, [getProfile]);

	if (isLoading) {
		return (
			<div className='min-h-screen flex items-center justify-center' style={{ backgroundColor: colors.gray100 }}>
				<CircularProgress size={64} style={{ color: colors.primary }} />
			</div>
		);
	}

	if (!profile) {
		return null;
	}

	return (
		<div className='min-h-screen flex items-center justify-center relative overflow-hidden p-8' style={{ backgroundColor: colors.gray100 }}>
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				className='max-w-4xl w-full rounded-2xl shadow-xl overflow-hidden'
				style={{ backgroundColor: colors.bgCard, border: `1px solid ${colors.border}` }}
			>
				{/* Header */}
				<div className='p-8' style={{ backgroundColor: colors.primary }}>
					<h2 className='text-3xl font-bold text-center' style={{ color: colors.textLight }}>My Profile</h2>
				</div>

				<div className='p-8'>
					{/* Profile Info */}
					<div className='flex flex-col md:flex-row gap-8 mb-8'>
						{/* Avatar */}
						<div className='flex flex-col items-center'>
							<div className='w-32 h-32 rounded-full overflow-hidden flex items-center justify-center' style={{ backgroundColor: colors.gray200, border: `4px solid ${colors.primary}` }}>
								{profile.avatar ? (
									<img src={profile.avatar} alt='Avatar' className='w-full h-full object-cover' />
								) : (
									<PersonIcon style={{ fontSize: 64, color: colors.gray500 }} />
								)}
							</div>
							{profile.role && (
								<div className='mt-4 px-4 py-1 rounded-full' style={{ backgroundColor: colors.primary }}>
									<span style={{ color: colors.textLight }} className='font-semibold capitalize'>{profile.role}</span>
								</div>
							)}
						</div>

						{/* Info */}
						<div className='flex-1 space-y-5'>
							<div className='flex items-start gap-3'>
								<PersonIcon style={{ fontSize: 20, color: colors.primary, marginTop: 4 }} />
								<div>
									<p className='text-sm' style={{ color: colors.textSecondary }}>Name</p>
									<p className='text-lg font-medium' style={{ color: colors.textPrimary }}>{profile.name}</p>
								</div>
							</div>

							<div className='flex items-start gap-3'>
								<EmailIcon style={{ fontSize: 20, color: colors.primary, marginTop: 4 }} />
								<div>
									<p className='text-sm' style={{ color: colors.textSecondary }}>Email</p>
									<p className='text-lg' style={{ color: colors.textPrimary }}>{profile.email}</p>
									{profile.isVerified && (
										<span className='inline-block mt-1 px-2 py-1 text-xs rounded' style={{ backgroundColor: `${colors.success}22`, color: colors.success, border: `1px solid ${colors.success}` }}>
											✓ Verified
										</span>
									)}
								</div>
							</div>

							{profile.bio && (
								<div className='flex items-start gap-3'>
									<PersonIcon style={{ fontSize: 20, color: colors.primary, marginTop: 4 }} />
									<div>
										<p className='text-sm' style={{ color: colors.textSecondary }}>Bio</p>
										<p style={{ color: colors.textPrimary }}>{profile.bio}</p>
									</div>
								</div>
							)}

							<div className='flex items-start gap-3'>
								<CalendarTodayIcon style={{ fontSize: 20, color: colors.primary, marginTop: 4 }} />
								<div>
									<p className='text-sm' style={{ color: colors.textSecondary }}>Member Since</p>
									<p style={{ color: colors.textPrimary }}>{formatDate(profile.createdAt)}</p>
								</div>
							</div>

							{profile.lastLogin && (
								<div className='flex items-start gap-3'>
									<CalendarTodayIcon style={{ fontSize: 20, color: colors.primary, marginTop: 4 }} />
									<div>
										<p className='text-sm' style={{ color: colors.textSecondary }}>Last Login</p>
										<p style={{ color: colors.textPrimary }}>{formatDate(profile.lastLogin)}</p>
									</div>
								</div>
							)}
						</div>
					</div>

					{/* Ban status */}
					{profile.isBanned && (
						<div className='mb-8 p-4 rounded-lg' style={{ backgroundColor: `${colors.danger}33`, border: `1px solid ${colors.danger}` }}>
							<p className='font-semibold' style={{ color: colors.danger }}>⚠️ Your account is banned</p>
							{profile.banReason && <p className='text-sm mt-1' style={{ color: colors.danger }}>Reason: {profile.banReason}</p>}
						</div>
					)}

					{/* Action Buttons */}
					<div className='grid grid-cols-1 md:grid-cols-2 gap-5 mb-8'>
						<motion.button
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							onClick={() => setShowEditModal(true)}
							className='flex items-center justify-center gap-2 font-semibold py-3 px-6 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition duration-200'
							style={{ backgroundColor: colors.primary, color: colors.textLight, focusRingColor: colors.primary }}
							onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.primaryHover}
							onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.primary}
						>
							<EditIcon style={{ fontSize: 20 }} />
							Edit Profile
						</motion.button>

						<motion.button
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							onClick={() => setShowPasswordModal(true)}
							className='flex items-center justify-center gap-2 font-semibold py-3 px-6 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition duration-200'
							style={{ backgroundColor: colors.warning, color: colors.textLight, focusRingColor: colors.warning }}
							onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e0a800'}
							onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.warning}
						>
							<VpnKeyIcon style={{ fontSize: 20 }} />
							Change Password
						</motion.button>

						<Link to='/sessions'>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								className='w-full flex items-center justify-center gap-2 font-semibold py-3 px-6 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition duration-200'
								style={{ backgroundColor: colors.info, color: colors.textLight, focusRingColor: colors.info }}
								onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#138496'}
								onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.info}
							>
								<SecurityIcon style={{ fontSize: 20 }} />
								Sessions
							</motion.button>
						</Link>

						<Link to='/login-history'>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								className='w-full flex items-center justify-center gap-2 font-semibold py-3 px-6 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition duration-200'
								style={{ backgroundColor: colors.success, color: colors.textLight, focusRingColor: colors.success }}
								onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#218838'}
								onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.success}
							>
								<HistoryIcon style={{ fontSize: 20 }} />
								Login History
							</motion.button>
						</Link>
					</div>

					{/* Danger Zone */}
					<div className='border-t pt-8 mt-4' style={{ borderColor: colors.border }}>
						<h3 className='text-lg font-semibold mb-4' style={{ color: colors.danger }}>⚠️ Danger Zone</h3>
						<motion.button
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							onClick={() => setShowDeleteModal(true)}
							className='flex items-center gap-2 font-semibold py-3 px-6 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition duration-200'
							style={{ backgroundColor: colors.danger, color: colors.textLight, focusRingColor: colors.danger }}
							onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#c82333'}
							onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.danger}
						>
							<DeleteIcon style={{ fontSize: 20 }} />
							Delete Account
						</motion.button>
					</div>
				</div>
			</motion.div>

			{/* Modals */}
			{showEditModal && <EditProfileModal profile={profile} onClose={() => setShowEditModal(false)} />}
			{showPasswordModal && <ChangePasswordModal onClose={() => setShowPasswordModal(false)} />}
			{showDeleteModal && <DeleteAccountModal onClose={() => setShowDeleteModal(false)} />}
		</div>
	);
};

export default ProfilePage;
