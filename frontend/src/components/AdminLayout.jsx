import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import DescriptionIcon from '@mui/icons-material/Description';
import SecurityIcon from '@mui/icons-material/Security';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import PersonIcon from '@mui/icons-material/Person';
import HomeIcon from '@mui/icons-material/Home';
import { useAuthStore } from "../store/authStore";
import colors from "../styles/colors";

const AdminLayout = ({ children }) => {
	const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const location = useLocation();
	const navigate = useNavigate();
	const { user, logout } = useAuthStore();

	const menuItems = [
		{
			path: "/admin/dashboard",
			icon: DashboardIcon,
			label: "Dashboard",
		},
		{
			path: "/admin/users",
			icon: PeopleIcon,
			label: "Users",
		},
		{
			path: "/admin/audit-logs",
			icon: DescriptionIcon,
			label: "Audit Logs",
		},
	];

	const isActive = (path) => {
		if (path === "/admin/dashboard") {
			return location.pathname === path;
		}
		return location.pathname.startsWith(path);
	};

	const handleLogout = () => {
		logout();
		navigate("/login");
	};

	return (
		<div className='h-screen w-screen overflow-hidden flex' style={{ backgroundColor: colors.bgLight }}>
			{/* Desktop Sidebar */}
			<motion.aside
				initial={false}
				animate={{ width: sidebarCollapsed ? "80px" : "280px" }}
				className='hidden lg:flex flex-col shadow-lg'
				style={{ backgroundColor: colors.bgCard, borderRight: `1px solid ${colors.border}` }}
			>
				{/* Logo & Toggle */}
				<div className='flex items-center justify-between p-4' style={{ borderBottom: `1px solid ${colors.border}` }}>
					{!sidebarCollapsed && (
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							className='flex items-center gap-2'
						>
							<SecurityIcon style={{ fontSize: 32, color: colors.primary }} />
							<span className='text-xl font-bold' style={{ color: colors.textPrimary }}>Admin Panel</span>
						</motion.div>
					)}
					<button
						onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
						className='p-2 rounded-lg transition-colors'
						style={{ color: colors.textSecondary }}
						onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.gray100}
						onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
					>
						<ChevronLeftIcon
							style={{
								fontSize: 24,
								transform: sidebarCollapsed ? "rotate(180deg)" : "rotate(0)",
								transition: "transform 0.3s",
							}}
						/>
					</button>
				</div>

				{/* Navigation Menu */}
				<nav className='flex-1 overflow-y-auto p-4 space-y-2'>
					{menuItems.map((item) => {
						const Icon = item.icon;
						const active = isActive(item.path);
						return (
							<Link key={item.path} to={item.path}>
								<motion.div
									whileHover={{ scale: 1.03 }}
									whileTap={{ scale: 0.98 }}
									className='flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all'
									style={{
										backgroundColor: active ? colors.primary : 'transparent',
										color: active ? colors.textLight : colors.textPrimary,
									}}
								>
									<Icon style={{ fontSize: 24 }} />
									{!sidebarCollapsed && <span className='font-medium'>{item.label}</span>}
								</motion.div>
							</Link>
						);
					})}
				</nav>

				{/* Bottom Section */}
				<div className='p-4 space-y-2' style={{ borderTop: `1px solid ${colors.border}` }}>
					{/* User Dashboard Link */}
					<Link to='/'>
						<motion.div
							whileHover={{ scale: 1.03 }}
							whileTap={{ scale: 0.98 }}
							className='flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all'
							style={{ color: colors.textPrimary }}
							onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.gray100}
							onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
						>
							<HomeIcon style={{ fontSize: 24 }} />
							{!sidebarCollapsed && <span className='font-medium'>User Dashboard</span>}
						</motion.div>
					</Link>

					{/* My Profile Link */}
					<Link to='/profile'>
						<motion.div
							whileHover={{ scale: 1.03 }}
							whileTap={{ scale: 0.98 }}
							className='flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all'
							style={{ color: colors.textPrimary }}
							onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.gray100}
							onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
						>
							<PersonIcon style={{ fontSize: 24 }} />
							{!sidebarCollapsed && <span className='font-medium'>My Profile</span>}
						</motion.div>
					</Link>

					{/* Logout Button */}
					<motion.button
						whileHover={{ scale: 1.03 }}
						whileTap={{ scale: 0.98 }}
						onClick={handleLogout}
						className='w-full flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all'
						style={{ color: colors.danger }}
						onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.dangerLight}
						onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
					>
						<LogoutIcon style={{ fontSize: 24 }} />
						{!sidebarCollapsed && <span className='font-medium'>Logout</span>}
					</motion.button>
				</div>

				{/* User Info */}
				{!sidebarCollapsed && (
					<div className='p-4' style={{ borderTop: `1px solid ${colors.border}` }}>
						<div className='flex items-center gap-3'>
							{user.avatar ? (
								<img src={user.avatar} alt={user.name} className='w-10 h-10 rounded-full object-cover' />
							) : (
								<div
									className='w-10 h-10 rounded-full flex items-center justify-center font-bold'
									style={{ backgroundColor: colors.primary, color: colors.textLight }}
								>
									{user.name?.charAt(0).toUpperCase()}
								</div>
							)}
							<div className='flex-1 min-w-0'>
								<p className='font-semibold truncate' style={{ color: colors.textPrimary }}>
									{user.name}
								</p>
								<p className='text-xs truncate capitalize' style={{ color: colors.textSecondary }}>
									{user.role}
								</p>
							</div>
						</div>
					</div>
				)}
			</motion.aside>

			{/* Mobile Menu Button */}
			<button
				onClick={() => setMobileMenuOpen(true)}
				className='lg:hidden fixed top-4 left-4 z-40 p-3 rounded-lg shadow-lg'
				style={{ backgroundColor: colors.primary, color: colors.textLight }}
			>
				<MenuIcon style={{ fontSize: 24 }} />
			</button>

			{/* Mobile Sidebar */}
			<AnimatePresence>
				{mobileMenuOpen && (
					<>
						{/* Backdrop */}
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							onClick={() => setMobileMenuOpen(false)}
							className='lg:hidden fixed inset-0 z-40'
							style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
						/>

						{/* Mobile Sidebar */}
						<motion.aside
							initial={{ x: -280 }}
							animate={{ x: 0 }}
							exit={{ x: -280 }}
							className='lg:hidden fixed left-0 top-0 bottom-0 w-[280px] z-50 flex flex-col shadow-2xl'
							style={{ backgroundColor: colors.bgCard }}
						>
							{/* Header */}
							<div className='flex items-center justify-between p-4' style={{ borderBottom: `1px solid ${colors.border}` }}>
								<div className='flex items-center gap-2'>
									<SecurityIcon style={{ fontSize: 32, color: colors.primary }} />
									<span className='text-xl font-bold' style={{ color: colors.textPrimary }}>Admin Panel</span>
								</div>
								<button
									onClick={() => setMobileMenuOpen(false)}
									className='p-2 rounded-lg'
									style={{ color: colors.textSecondary }}
								>
									<CloseIcon style={{ fontSize: 24 }} />
								</button>
							</div>

							{/* Navigation Menu */}
							<nav className='flex-1 overflow-y-auto p-4 space-y-2'>
								{menuItems.map((item) => {
									const Icon = item.icon;
									const active = isActive(item.path);
									return (
										<Link key={item.path} to={item.path} onClick={() => setMobileMenuOpen(false)}>
											<motion.div
												whileTap={{ scale: 0.98 }}
												className='flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all'
												style={{
													backgroundColor: active ? colors.primary : 'transparent',
													color: active ? colors.textLight : colors.textPrimary,
												}}
											>
												<Icon style={{ fontSize: 24 }} />
												<span className='font-medium'>{item.label}</span>
											</motion.div>
										</Link>
									);
								})}
							</nav>

							{/* Bottom Section */}
							<div className='p-4 space-y-2' style={{ borderTop: `1px solid ${colors.border}` }}>
								<Link to='/' onClick={() => setMobileMenuOpen(false)}>
									<motion.div
										whileTap={{ scale: 0.98 }}
										className='flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all'
										style={{ color: colors.textPrimary }}
										onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.gray100}
										onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
									>
										<HomeIcon style={{ fontSize: 24 }} />
										<span className='font-medium'>User Dashboard</span>
									</motion.div>
								</Link>

								<Link to='/profile' onClick={() => setMobileMenuOpen(false)}>
									<motion.div
										whileTap={{ scale: 0.98 }}
										className='flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all'
										style={{ color: colors.textPrimary }}
										onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.gray100}
										onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
									>
										<PersonIcon style={{ fontSize: 24 }} />
										<span className='font-medium'>My Profile</span>
									</motion.div>
								</Link>

								<motion.button
									whileTap={{ scale: 0.98 }}
									onClick={handleLogout}
									className='w-full flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all'
									style={{ color: colors.danger }}
									onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.dangerLight}
									onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
								>
									<LogoutIcon style={{ fontSize: 24 }} />
									<span className='font-medium'>Logout</span>
								</motion.button>
							</div>

							{/* User Info */}
							<div className='p-4' style={{ borderTop: `1px solid ${colors.border}` }}>
								<div className='flex items-center gap-3'>
									{user.avatar ? (
										<img src={user.avatar} alt={user.name} className='w-10 h-10 rounded-full object-cover' />
									) : (
										<div
											className='w-10 h-10 rounded-full flex items-center justify-center font-bold'
											style={{ backgroundColor: colors.primary, color: colors.textLight }}
										>
											{user.name?.charAt(0).toUpperCase()}
										</div>
									)}
									<div className='flex-1 min-w-0'>
										<p className='font-semibold truncate' style={{ color: colors.textPrimary }}>
											{user.name}
										</p>
										<p className='text-xs truncate capitalize' style={{ color: colors.textSecondary }}>
											{user.role}
										</p>
									</div>
								</div>
							</div>
						</motion.aside>
					</>
				)}
			</AnimatePresence>

			{/* Main Content */}
			<div className='flex-1 flex flex-col overflow-hidden'>
				{/* Header Bar */}
				<header className='h-16 flex items-center justify-between px-8 shadow-sm' style={{ backgroundColor: colors.bgCard, borderBottom: `1px solid ${colors.border}` }}>
					<h2 className='text-xl font-semibold' style={{ color: colors.textPrimary }}>
						{menuItems.find((item) => isActive(item.path))?.label || "Admin"}
					</h2>
					<div className='flex items-center gap-2 px-3 py-1 rounded-full' style={{ backgroundColor: colors.primaryLight }}>
						<SecurityIcon style={{ fontSize: 16, color: colors.primary }} />
						<span className='text-sm font-semibold capitalize' style={{ color: colors.primary }}>
							{user.role}
						</span>
					</div>
				</header>

				{/* Page Content */}
				<main className='flex-1 overflow-y-auto p-8' style={{ backgroundColor: colors.gray100 }}>
					{children}
				</main>
			</div>
		</div>
	);
};

export default AdminLayout;
