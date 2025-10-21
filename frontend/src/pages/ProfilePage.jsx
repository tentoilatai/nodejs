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
			<div className='min-h-screen flex items-center justify-center' style={{ backgroundColor: colors.bgDark }}>
				<CircularProgress size={64} style={{ color: colors.primary }} />
			</div>
		);
	}

	if (!profile) {
		return null;
	}

	return (
		<div className='min-h-screen flex items-center justify-center relative overflow-hidden p-4' style={{ backgroundColor: colors.bgDark }}>
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				className='max-w-4xl w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden relative z-10'
			>
				{/* Header */}
				<div className='p-6' style={{ backgroundColor: colors.primary }}>
					<h2 className='text-3xl font-bold text-white text-center'>My Profile</h2>
				</div>

				<div className='p-8'>
					{/* Profile Info */}
					<div className='flex flex-col md:flex-row gap-8 mb-8'>
						{/* Avatar */}
						<div className='flex flex-col items-center'>
							<div className='w-32 h-32 rounded-full overflow-hidden bg-gray-700 flex items-center justify-center' style={{ border: `4px solid ${colors.primary}` }}>
								{profile.avatar ? (
									<img src={profile.avatar} alt='Avatar' className='w-full h-full object-cover' />
								) : (
									<PersonIcon style={{ fontSize: 64, color: colors.gray400 }} />
								)}
							</div>
							{profile.role && (
								<div className='mt-3 px-4 py-1 rounded-full' style={{ backgroundColor: colors.primary }}>
									<span className='text-white font-semibold capitalize'>{profile.role}</span>
								</div>
							)}
						</div>

						{/* Info */}
						<div className='flex-1 space-y-4'>
							<div className='flex items-start gap-3'>
								<PersonIcon style={{ fontSize: 20, color: colors.primary, marginTop: 4 }} />
								<div>
									<p className='text-gray-400 text-sm'>Name</p>
									<p className='text-white text-lg font-medium'>{profile.name}</p>
								</div>
							</div>

							<div className='flex items-start gap-3'>
								<EmailIcon style={{ fontSize: 20, color: colors.primary, marginTop: 4 }} />
								<div>
									<p className='text-gray-400 text-sm'>Email</p>
									<p className='text-white text-lg'>{profile.email}</p>
									{profile.isVerified && (
										<span className='inline-block mt-1 px-2 py-1 text-xs rounded' style={{ backgroundColor: `${colors.success}33`, color: colors.success }}>
											Verified
										</span>
									)}
								</div>
							</div>

							{profile.bio && (
								<div className='flex items-start gap-3'>
									<PersonIcon style={{ fontSize: 20, color: colors.primary, marginTop: 4 }} />
									<div>
										<p className='text-gray-400 text-sm'>Bio</p>
										<p className='text-white'>{profile.bio}</p>
									</div>
								</div>
							)}

							<div className='flex items-start gap-3'>
								<CalendarTodayIcon style={{ fontSize: 20, color: colors.primary, marginTop: 4 }} />
								<div>
									<p className='text-gray-400 text-sm'>Member Since</p>
									<p className='text-white'>{formatDate(profile.createdAt)}</p>
								</div>
							</div>

							{profile.lastLogin && (
								<div className='flex items-start gap-3'>
									<CalendarTodayIcon style={{ fontSize: 20, color: colors.primary, marginTop: 4 }} />
									<div>
										<p className='text-gray-400 text-sm'>Last Login</p>
										<p className='text-white'>{formatDate(profile.lastLogin)}</p>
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
					<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8'>
						<motion.button
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							onClick={() => setShowEditModal(true)}
							className='flex items-center justify-center gap-2 text-white font-bold py-3 px-4 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200'
							style={{ backgroundColor: colors.primary }}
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
							className='flex items-center justify-center gap-2 text-white font-bold py-3 px-4 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200'
							style={{ backgroundColor: colors.gray700 }}
							onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.gray600}
							onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.gray700}
						>
							<VpnKeyIcon style={{ fontSize: 20 }} />
							Change Password
						</motion.button>

						<Link to='/sessions'>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								className='w-full flex items-center justify-center gap-2 text-white font-bold py-3 px-4 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200'
								style={{ backgroundColor: colors.info }}
								onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.infoDark || '#138496'}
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
								className='w-full flex items-center justify-center gap-2 text-white font-bold py-3 px-4 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200'
								style={{ backgroundColor: '#6f42c1' }}
								onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#5a32a3'}
								onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#6f42c1'}
							>
								<HistoryIcon style={{ fontSize: 20 }} />
								Login History
							</motion.button>
						</Link>
					</div>

					{/* Danger Zone */}
					<div className='border-t pt-6' style={{ borderColor: colors.border }}>
						<h3 className='font-semibold mb-3' style={{ color: colors.danger }}>Danger Zone</h3>
						<motion.button
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							onClick={() => setShowDeleteModal(true)}
							className='flex items-center gap-2 text-white font-bold py-2 px-4 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200'
							style={{ backgroundColor: colors.danger }}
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
