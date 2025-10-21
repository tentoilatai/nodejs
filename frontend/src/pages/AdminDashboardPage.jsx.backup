import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, UserCheck, UserX, TrendingUp, Shield, FileText, ArrowRight } from "lucide-react";
import { useAdminStore } from "../store/adminStore";
import { useAuthStore } from "../store/authStore";
import AdminLayout from "../components/AdminLayout";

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

	const StatCard = ({ icon: Icon, title, value, subtext, iconColor, delay = 0 }) => (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay }}
			className='bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl border border-gray-700 p-6 hover:border-green-500 transition-all'
		>
			<div className='flex items-center gap-4'>
				<div className={`p-4 rounded-xl ${iconColor}`}>
					<Icon className='w-7 h-7 text-white' />
				</div>
				<div className='flex-1'>
					<p className='text-gray-400 text-sm font-medium'>{title}</p>
					<p className='text-4xl font-bold text-white mt-2'>{value}</p>
					{subtext && <p className='text-sm text-gray-500 mt-1'>{subtext}</p>}
				</div>
			</div>
		</motion.div>
	);

	if (isLoading || !stats) {
		return (
			<AdminLayout>
				<div className='flex items-center justify-center h-full'>
					<div className='animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500'></div>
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
					className='bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-2xl p-6'
				>
					<h2 className='text-2xl font-bold text-white mb-2'>Welcome back, {user?.name}!</h2>
					<p className='text-gray-400'>Here's what's happening with your platform today.</p>
				</motion.div>

				{/* Stats Grid */}
				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
					<StatCard
						icon={Users}
						title='Total Users'
						value={stats.totalUsers || 0}
						iconColor='bg-gradient-to-br from-blue-500 to-blue-600'
						delay={0.1}
					/>
					<StatCard
						icon={UserCheck}
						title='Verified Users'
						value={stats.verifiedUsers || 0}
						subtext={`${verifiedPercentage}% of total`}
						iconColor='bg-gradient-to-br from-green-500 to-green-600'
						delay={0.2}
					/>
					<StatCard
						icon={UserX}
						title='Banned Users'
						value={stats.bannedUsers || 0}
						subtext={`${bannedPercentage}% of total`}
						iconColor='bg-gradient-to-br from-red-500 to-red-600'
						delay={0.3}
					/>
					<StatCard
						icon={TrendingUp}
						title='New Users (7d)'
						value={stats.newUsers7Days || 0}
						subtext={`${stats.newUsers30Days || 0} in 30 days`}
						iconColor='bg-gradient-to-br from-purple-500 to-purple-600'
						delay={0.4}
					/>
				</div>

				{/* Role Distribution */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.5 }}
					className='bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl border border-gray-700 p-6'
				>
					<h3 className='text-xl font-bold text-white mb-6 flex items-center gap-2'>
						<Shield className='w-5 h-5 text-green-400' />
						Role Distribution
					</h3>
					<div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
						<div className='text-center p-6 bg-blue-500 bg-opacity-10 rounded-xl border border-blue-500/30'>
							<p className='text-4xl font-bold text-blue-400'>{stats.roleDistribution?.user || 0}</p>
							<p className='text-gray-400 mt-2'>Users</p>
							<p className='text-xs text-gray-500 mt-1'>
								{stats.totalUsers > 0
									? ((stats.roleDistribution?.user / stats.totalUsers) * 100).toFixed(1)
									: 0}
								%
							</p>
						</div>
						<div className='text-center p-6 bg-purple-500 bg-opacity-10 rounded-xl border border-purple-500/30'>
							<p className='text-4xl font-bold text-purple-400'>{stats.roleDistribution?.admin || 0}</p>
							<p className='text-gray-400 mt-2'>Admins</p>
							<p className='text-xs text-gray-500 mt-1'>
								{stats.totalUsers > 0
									? ((stats.roleDistribution?.admin / stats.totalUsers) * 100).toFixed(1)
									: 0}
								%
							</p>
						</div>
						<div className='text-center p-6 bg-red-500 bg-opacity-10 rounded-xl border border-red-500/30'>
							<p className='text-4xl font-bold text-red-400'>{stats.roleDistribution?.superadmin || 0}</p>
							<p className='text-gray-400 mt-2'>Super Admins</p>
							<p className='text-xs text-gray-500 mt-1'>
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
					className='bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl border border-gray-700 p-6'
				>
					<h3 className='text-xl font-bold text-white mb-6'>Quick Actions</h3>
					<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
						<Link to='/admin/users'>
							<motion.div
								whileHover={{ scale: 1.02, x: 5 }}
								className='flex items-center justify-between p-4 bg-gradient-to-r from-blue-500/10 to-blue-600/10 border border-blue-500/30 rounded-xl hover:border-blue-500 transition-all cursor-pointer'
							>
								<div className='flex items-center gap-3'>
									<div className='p-3 bg-blue-500 bg-opacity-20 rounded-lg'>
										<Users className='w-5 h-5 text-blue-400' />
									</div>
									<div>
										<p className='font-semibold text-white'>Manage Users</p>
										<p className='text-sm text-gray-400'>View and manage all users</p>
									</div>
								</div>
								<ArrowRight className='w-5 h-5 text-blue-400' />
							</motion.div>
						</Link>
						<Link to='/admin/audit-logs'>
							<motion.div
								whileHover={{ scale: 1.02, x: 5 }}
								className='flex items-center justify-between p-4 bg-gradient-to-r from-purple-500/10 to-purple-600/10 border border-purple-500/30 rounded-xl hover:border-purple-500 transition-all cursor-pointer'
							>
								<div className='flex items-center gap-3'>
									<div className='p-3 bg-purple-500 bg-opacity-20 rounded-lg'>
										<FileText className='w-5 h-5 text-purple-400' />
									</div>
									<div>
										<p className='font-semibold text-white'>Audit Logs</p>
										<p className='text-sm text-gray-400'>View system activity</p>
									</div>
								</div>
								<ArrowRight className='w-5 h-5 text-purple-400' />
							</motion.div>
						</Link>
					</div>
				</motion.div>
			</div>
		</AdminLayout>
	);
};

export default AdminDashboardPage;
