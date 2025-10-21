import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useAuthStore } from "../store/authStore";
import { useProfileStore } from "../store/profileStore";
import { User, Mail, Calendar, Shield, Edit2, Key, Trash2, Activity } from "lucide-react";
import { formatDate } from "../utils/date";
import EditProfileModal from "../components/EditProfileModal";
import ChangePasswordModal from "../components/ChangePasswordModal";
import DeleteAccountModal from "../components/DeleteAccountModal";
import { Link } from "react-router-dom";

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
			<div className='min-h-screen flex items-center justify-center'>
				<div className='animate-spin rounded-full h-16 w-16 border-b-2 border-green-500'></div>
			</div>
		);
	}

	if (!profile) {
		return null;
	}

	return (
		<div className='min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900 flex items-center justify-center relative overflow-hidden p-4'>
			{/* Background decorations */}
			<div className='absolute inset-0 overflow-hidden'>
				<div className='absolute -top-40 -left-40 w-80 h-80 bg-green-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob'></div>
				<div className='absolute -bottom-40 -right-40 w-80 h-80 bg-emerald-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000'></div>
			</div>

			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				className='max-w-4xl w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden relative z-10'
			>
				{/* Header */}
				<div className='bg-gradient-to-r from-green-500 to-emerald-600 p-6'>
					<h2 className='text-3xl font-bold text-white text-center'>My Profile</h2>
				</div>

				<div className='p-8'>
					{/* Profile Info */}
					<div className='flex flex-col md:flex-row gap-8 mb-8'>
						{/* Avatar */}
						<div className='flex flex-col items-center'>
							<div className='w-32 h-32 rounded-full overflow-hidden border-4 border-green-500 bg-gray-700 flex items-center justify-center'>
								{profile.avatar ? (
									<img src={profile.avatar} alt='Avatar' className='w-full h-full object-cover' />
								) : (
									<User className='w-16 h-16 text-gray-400' />
								)}
							</div>
							{profile.role && (
								<div className='mt-3 px-4 py-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full'>
									<span className='text-white font-semibold capitalize'>{profile.role}</span>
								</div>
							)}
						</div>

						{/* Info */}
						<div className='flex-1 space-y-4'>
							<div className='flex items-start gap-3'>
								<User className='w-5 h-5 text-green-500 mt-1' />
								<div>
									<p className='text-gray-400 text-sm'>Name</p>
									<p className='text-white text-lg font-medium'>{profile.name}</p>
								</div>
							</div>

							<div className='flex items-start gap-3'>
								<Mail className='w-5 h-5 text-green-500 mt-1' />
								<div>
									<p className='text-gray-400 text-sm'>Email</p>
									<p className='text-white text-lg'>{profile.email}</p>
									{profile.isVerified && (
										<span className='inline-block mt-1 px-2 py-1 bg-green-500 bg-opacity-20 text-green-400 text-xs rounded'>
											Verified
										</span>
									)}
								</div>
							</div>

							{profile.bio && (
								<div className='flex items-start gap-3'>
									<User className='w-5 h-5 text-green-500 mt-1' />
									<div>
										<p className='text-gray-400 text-sm'>Bio</p>
										<p className='text-white'>{profile.bio}</p>
									</div>
								</div>
							)}

							<div className='flex items-start gap-3'>
								<Calendar className='w-5 h-5 text-green-500 mt-1' />
								<div>
									<p className='text-gray-400 text-sm'>Member Since</p>
									<p className='text-white'>{formatDate(profile.createdAt)}</p>
								</div>
							</div>

							{profile.lastLogin && (
								<div className='flex items-start gap-3'>
									<Calendar className='w-5 h-5 text-green-500 mt-1' />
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
						<div className='mb-8 p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg'>
							<p className='text-red-400 font-semibold'>⚠️ Your account is banned</p>
							{profile.banReason && <p className='text-red-300 text-sm mt-1'>Reason: {profile.banReason}</p>}
						</div>
					)}

					{/* Action Buttons */}
					<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8'>
						<motion.button
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							onClick={() => setShowEditModal(true)}
							className='flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200'
						>
							<Edit2 className='w-5 h-5' />
							Edit Profile
						</motion.button>

						<motion.button
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							onClick={() => setShowPasswordModal(true)}
							className='flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200'
						>
							<Key className='w-5 h-5' />
							Change Password
						</motion.button>

						<Link to='/sessions'>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								className='w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200'
							>
								<Shield className='w-5 h-5' />
								Sessions
							</motion.button>
						</Link>

						<Link to='/login-history'>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								className='w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200'
							>
								<Activity className='w-5 h-5' />
								Login History
							</motion.button>
						</Link>
					</div>

					{/* Danger Zone */}
					<div className='border-t border-gray-700 pt-6'>
						<h3 className='text-red-400 font-semibold mb-3'>Danger Zone</h3>
						<motion.button
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							onClick={() => setShowDeleteModal(true)}
							className='flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200'
						>
							<Trash2 className='w-5 h-5' />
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
