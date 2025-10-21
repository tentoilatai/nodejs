import { motion } from "framer-motion";
import { useAuthStore } from "../store/authStore";
import { formatDate } from "../utils/date";
import { Link } from "react-router-dom";
import PersonIcon from '@mui/icons-material/Person';
import SecurityIcon from '@mui/icons-material/Security';
import HistoryIcon from '@mui/icons-material/History';
import LockIcon from '@mui/icons-material/Lock';
import LogoutIcon from '@mui/icons-material/Logout';
import colors from "../styles/colors";

const DashboardPage = () => {
	const { user, logout } = useAuthStore();

	const handleLogout = () => {
		logout();
	};

	return (
		<div className='min-h-screen p-8' style={{ backgroundColor: colors.gray100 }}>
			<motion.div
				initial={{ opacity: 0, scale: 0.95 }}
				animate={{ opacity: 1, scale: 1 }}
				exit={{ opacity: 0, scale: 0.95 }}
				transition={{ duration: 0.5 }}
				className='max-w-4xl w-full mx-auto'
			>
				{/* Header */}
				<div className='mb-8'>
					<h2 className='text-4xl font-bold mb-2' style={{ color: colors.primary }}>
						Dashboard
					</h2>
					<p style={{ color: colors.textSecondary }}>Welcome back, {user.name}!</p>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
					{/* Left Column - Profile Info */}
					<div className='lg:col-span-2 space-y-6'>
						<motion.div
							className='p-6 rounded-xl shadow'
							style={{ backgroundColor: colors.bgCard, border: `1px solid ${colors.border}` }}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.1 }}
						>
							<h3 className='text-xl font-semibold mb-4' style={{ color: colors.textPrimary }}>Profile Information</h3>
							<div className='space-y-3'>
								<div className='flex items-center gap-3'>
									<PersonIcon style={{ fontSize: 20, color: colors.primary }} />
									<div>
										<p className='text-sm' style={{ color: colors.textSecondary }}>Name</p>
										<p className='font-medium' style={{ color: colors.textPrimary }}>{user.name}</p>
									</div>
								</div>
								<div className='flex items-center gap-3'>
									<PersonIcon style={{ fontSize: 20, color: colors.primary }} />
									<div>
										<p className='text-sm' style={{ color: colors.textSecondary }}>Email</p>
										<p className='font-medium' style={{ color: colors.textPrimary }}>{user.email}</p>
									</div>
								</div>
								<div className='flex items-center gap-3'>
									<SecurityIcon style={{ fontSize: 20, color: colors.primary }} />
									<div>
										<p className='text-sm' style={{ color: colors.textSecondary }}>Role</p>
										<p className='font-medium capitalize' style={{ color: colors.textPrimary }}>{user.role}</p>
									</div>
								</div>
							</div>
						</motion.div>

						<motion.div
							className='p-6 rounded-xl shadow'
							style={{ backgroundColor: colors.bgCard, border: `1px solid ${colors.border}` }}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.2 }}
						>
							<h3 className='text-xl font-semibold mb-4' style={{ color: colors.textPrimary }}>Account Activity</h3>
							<div className='space-y-3'>
								<div>
									<p className='text-sm' style={{ color: colors.textSecondary }}>Joined</p>
									<p className='font-medium' style={{ color: colors.textPrimary }}>
										{new Date(user.createdAt).toLocaleDateString("en-US", {
											year: "numeric",
											month: "long",
											day: "numeric",
										})}
									</p>
								</div>
								<div>
									<p className='text-sm' style={{ color: colors.textSecondary }}>Last Login</p>
									<p className='font-medium' style={{ color: colors.textPrimary }}>{formatDate(user.lastLogin)}</p>
								</div>
							</div>
						</motion.div>
					</div>

					{/* Right Column - Quick Actions */}
					<div className='space-y-4'>
						<motion.div
							initial={{ opacity: 0, x: 20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: 0.3 }}
						>
							<h3 className='text-lg font-semibold mb-4' style={{ color: colors.textPrimary }}>Quick Actions</h3>
							<div className='space-y-4'>
								<Link to='/profile'>
									<motion.button
										whileHover={{ scale: 1.02 }}
										whileTap={{ scale: 0.98 }}
										className='w-full py-3 px-4 font-semibold rounded-lg shadow-lg transition-all flex items-center justify-center gap-2'
										style={{ backgroundColor: colors.primary, color: colors.textLight }}
									>
										<PersonIcon style={{ fontSize: 20 }} />
										My Profile
									</motion.button>
								</Link>
								
								{(user.role === 'admin' || user.role === 'superadmin') && (
									<Link to='/admin/dashboard'>
										<motion.button
											whileHover={{ scale: 1.02 }}
											whileTap={{ scale: 0.98 }}
											className='w-full py-3 px-4 font-semibold rounded-lg shadow-lg transition-all flex items-center justify-center gap-2'
											style={{ backgroundColor: colors.info, color: colors.textLight }}
										>
											<SecurityIcon style={{ fontSize: 20 }} />
											Admin Dashboard
										</motion.button>
									</Link>
								)}
								
								<Link to='/sessions'>
									<motion.button
										whileHover={{ scale: 1.02 }}
										whileTap={{ scale: 0.98 }}
										className='w-full py-3 px-4 font-semibold rounded-lg shadow-lg transition-all flex items-center justify-center gap-2'
										style={{ backgroundColor: colors.warning, color: colors.textLight }}
									>
										<LockIcon style={{ fontSize: 20 }} />
										Active Sessions
									</motion.button>
								</Link>
								
								<Link to='/login-history'>
									<motion.button
										whileHover={{ scale: 1.02 }}
										whileTap={{ scale: 0.98 }}
										className='w-full py-3 px-4 font-semibold rounded-lg shadow-lg transition-all flex items-center justify-center gap-2'
										style={{ backgroundColor: colors.success, color: colors.textLight }}
									>
										<HistoryIcon style={{ fontSize: 20 }} />
										Login History
									</motion.button>
								</Link>

								<motion.button
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
									onClick={handleLogout}
									className='w-full py-3 px-4 font-semibold rounded-lg shadow-lg transition-all flex items-center justify-center gap-2'
									style={{ backgroundColor: colors.danger, color: colors.textLight }}
								>
									<LogoutIcon style={{ fontSize: 20 }} />
									Logout
								</motion.button>
							</div>
						</motion.div>
					</div>
				</div>
			</motion.div>
		</div>
	);
};

export default DashboardPage;
