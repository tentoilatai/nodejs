import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import PeopleIcon from '@mui/icons-material/People';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import BlockIcon from '@mui/icons-material/Block';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SecurityIcon from '@mui/icons-material/Security';
import DescriptionIcon from '@mui/icons-material/Description';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useAdminStore } from "../store/adminStore";
import { useAuthStore } from "../store/authStore";
import AdminLayout from "../components/AdminLayout";
import colors from "../styles/colors";

const AdminDashboardPage = () => {
	const navigate = useNavigate();
	const { user } = useAuthStore();
	const { stats, getDashboardStats, isLoading } = useAdminStore();

	useEffect(() => {
		// Check if user is admin or superadmin
		if (user.role !== "admin" && user.role !== "superadmin") {
			navigate("/");
			return;
		}
		getDashboardStats();
	}, [user, navigate, getDashboardStats]);

	const StatCard = ({ icon: Icon, title, value, subtext, bgColor, delay = 0 }) => (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay }}
			className='rounded-2xl p-6 transition-all shadow hover:shadow-lg'
			style={{ backgroundColor: colors.bgCard, border: `1px solid ${colors.border}` }}
		>
			<div className='flex items-center gap-4'>
				<div className='p-4 rounded-xl' style={{ backgroundColor: bgColor }}>
					<Icon style={{ fontSize: 28, color: colors.textLight }} />
				</div>
				<div className='flex-1'>
					<p className='text-sm font-medium' style={{ color: colors.textSecondary }}>{title}</p>
					<p className='text-4xl font-bold mt-2' style={{ color: colors.textPrimary }}>{value}</p>
					{subtext && <p className='text-sm mt-1' style={{ color: colors.textSecondary }}>{subtext}</p>}
				</div>
			</div>
		</motion.div>
	);

	if (isLoading || !stats) {
		return (
			<AdminLayout>
				<div className='flex items-center justify-center h-full'>
					<div className='animate-spin rounded-full h-12 w-12 border-t-2 border-b-2' style={{ borderColor: colors.primary }}></div>
				</div>
			</AdminLayout>
		);
	}

	const verifiedPercentage = stats.totalUsers > 0 ? ((stats.verifiedUsers / stats.totalUsers) * 100).toFixed(1) : 0;
	const bannedPercentage = stats.totalUsers > 0 ? ((stats.bannedUsers / stats.totalUsers) * 100).toFixed(1) : 0;

	return (
		<AdminLayout>
			<div className='space-y-8'>
				{/* Welcome Section */}
				<motion.div
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					className='rounded-2xl p-6'
					style={{ backgroundColor: colors.primaryLight, border: `1px solid ${colors.primary}` }}
				>
					<h2 className='text-2xl font-bold mb-2' style={{ color: colors.primary }}>Welcome back, {user?.name}!</h2>
					<p style={{ color: colors.textSecondary }}>Here's what's happening with your platform today.</p>
				</motion.div>

				{/* Stats Grid */}
				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
					<StatCard
						icon={PeopleIcon}
						title='Total Users'
						value={stats.totalUsers || 0}
						bgColor={colors.primary}
						delay={0.1}
					/>
					<StatCard
						icon={VerifiedUserIcon}
						title='Verified Users'
						value={stats.verifiedUsers || 0}
						subtext={`${verifiedPercentage}% of total`}
						bgColor={colors.success}
						delay={0.2}
					/>
					<StatCard
						icon={BlockIcon}
						title='Banned Users'
						value={stats.bannedUsers || 0}
						subtext={`${bannedPercentage}% of total`}
						bgColor={colors.danger}
						delay={0.3}
					/>
					<StatCard
						icon={TrendingUpIcon}
						title='New Users (7d)'
						value={stats.newUsers7Days || 0}
						subtext={`${stats.newUsers30Days || 0} in 30 days`}
						bgColor={colors.info}
						delay={0.4}
					/>
				</div>

				{/* Role Distribution */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.5 }}
					className='rounded-2xl p-6 shadow'
					style={{ backgroundColor: colors.bgCard, border: `1px solid ${colors.border}` }}
				>
					<h3 className='text-xl font-bold mb-6 flex items-center gap-2' style={{ color: colors.textPrimary }}>
						<SecurityIcon style={{ fontSize: 20, color: colors.primary }} />
						Role Distribution
					</h3>
					<div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
						<div className='text-center p-6 rounded-xl' style={{ backgroundColor: colors.infoLight, border: `1px solid ${colors.info}` }}>
							<p className='text-4xl font-bold' style={{ color: colors.info }}>{stats.roleDistribution?.user || 0}</p>
							<p className='mt-2' style={{ color: colors.textPrimary }}>Users</p>
							<p className='text-xs mt-1' style={{ color: colors.textSecondary }}>
								{stats.totalUsers > 0
									? ((stats.roleDistribution?.user / stats.totalUsers) * 100).toFixed(1)
									: 0}
								%
							</p>
						</div>
						<div className='text-center p-6 rounded-xl' style={{ backgroundColor: colors.primaryLight, border: `1px solid ${colors.primary}` }}>
							<p className='text-4xl font-bold' style={{ color: colors.primary }}>{stats.roleDistribution?.admin || 0}</p>
							<p className='mt-2' style={{ color: colors.textPrimary }}>Admins</p>
							<p className='text-xs mt-1' style={{ color: colors.textSecondary }}>
								{stats.totalUsers > 0
									? ((stats.roleDistribution?.admin / stats.totalUsers) * 100).toFixed(1)
									: 0}
								%
							</p>
						</div>
						<div className='text-center p-6 rounded-xl' style={{ backgroundColor: colors.dangerLight, border: `1px solid ${colors.danger}` }}>
							<p className='text-4xl font-bold' style={{ color: colors.danger }}>{stats.roleDistribution?.superadmin || 0}</p>
							<p className='mt-2' style={{ color: colors.textPrimary }}>Super Admins</p>
							<p className='text-xs mt-1' style={{ color: colors.textSecondary }}>
								{stats.totalUsers > 0
									? ((stats.roleDistribution?.superadmin / stats.totalUsers) * 100).toFixed(1)
									: 0}
								%
							</p>
						</div>
					</div>
				</motion.div>

				{/* Quick Actions */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.6 }}
					className='rounded-2xl p-6 shadow'
					style={{ backgroundColor: colors.bgCard, border: `1px solid ${colors.border}` }}
				>
					<h3 className='text-xl font-bold mb-6' style={{ color: colors.textPrimary }}>Quick Actions</h3>
					<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
						<Link to='/admin/users'>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								className='w-full flex items-center justify-between p-4 rounded-lg transition-all shadow'
								style={{ backgroundColor: colors.primary, color: colors.textLight }}
							>
								<div className='flex items-center gap-3'>
									<PeopleIcon style={{ fontSize: 24 }} />
									<div className='text-left'>
										<p className='font-semibold'>Manage Users</p>
										<p className='text-sm opacity-90'>View and manage all users</p>
									</div>
								</div>
								<ArrowForwardIcon style={{ fontSize: 20 }} />
							</motion.button>
						</Link>
						<Link to='/admin/audit-logs'>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								className='w-full flex items-center justify-between p-4 rounded-lg transition-all shadow'
								style={{ backgroundColor: colors.info, color: colors.textLight }}
							>
								<div className='flex items-center gap-3'>
									<DescriptionIcon style={{ fontSize: 24 }} />
									<div className='text-left'>
										<p className='font-semibold'>View Audit Logs</p>
										<p className='text-sm opacity-90'>Track admin activities</p>
									</div>
								</div>
								<ArrowForwardIcon style={{ fontSize: 20 }} />
							</motion.button>
						</Link>
					</div>
				</motion.div>
			</div>
		</AdminLayout>
	);
};

export default AdminDashboardPage;
