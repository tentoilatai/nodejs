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
				<div className='h-16 flex items-center px-3' style={{ borderBottom: `1px solid ${colors.border}` }}>
					{sidebarCollapsed ? (
						<div className='w-full flex justify-center'>
							<button
								onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
								className='w-12 h-12 flex items-center justify-center rounded-xl transition-colors'
								style={{ color: colors.primary }}
								onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.gray100}
								onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
							>
								<SecurityIcon style={{ fontSize: 24 }} />
							</button>
						</div>
					) : (
						<div className='flex items-center justify-between w-full px-1'>
							<motion.div
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								className='flex items-center gap-3'
							>
								<SecurityIcon style={{ fontSize: 28, color: colors.primary }} />
								<span className='text-xl font-bold' style={{ color: colors.textPrimary }}>Admin Panel</span>
							</motion.div>
							<button
								onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
								className='p-2 rounded-lg transition-colors'
								style={{ color: colors.textSecondary }}
								onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.gray100}
								onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
							>
								<ChevronLeftIcon style={{ fontSize: 22 }} />
							</button>
						</div>
					)}
				</div>

				{/* Navigation Menu */}
				<nav className='flex-1 overflow-y-auto py-4 px-3 space-y-1'>
					{menuItems.map((item) => {
						const Icon = item.icon;
						const active = isActive(item.path);
						return (
							<Link key={item.path} to={item.path}>
								<motion.div
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
									className={`flex items-center rounded-xl cursor-pointer transition-all ${
										sidebarCollapsed 
											? 'justify-center w-12 h-12 mx-auto' 
											: 'justify-start gap-4 px-4 py-3.5'
									}`}
									style={{
										backgroundColor: active ? colors.primary : 'transparent',
										color: active ? colors.textLight : colors.textPrimary,
									}}
									onMouseEnter={(e) => {
										if (!active) {
											e.currentTarget.style.backgroundColor = colors.gray100;
										}
									}}
									onMouseLeave={(e) => {
										if (!active) {
											e.currentTarget.style.backgroundColor = 'transparent';
										}
									}}
								>
									<Icon style={{ fontSize: 24, flexShrink: 0 }} />
									{!sidebarCollapsed && (
										<span className='font-medium text-[15px]'>{item.label}</span>
									)}
								</motion.div>
							</Link>
						);
					})}
				</nav>

				{/* Bottom Section */}
				<div className='py-3 px-3 space-y-1' style={{ borderTop: `1px solid ${colors.border}` }}>
					{/* User Dashboard Link */}
					<Link to='/'>
						<motion.div
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							className={`flex items-center rounded-xl cursor-pointer transition-all ${
								sidebarCollapsed 
									? 'justify-center w-12 h-12 mx-auto' 
									: 'justify-start gap-4 px-4 py-3.5'
							}`}
							style={{ color: colors.textPrimary }}
							onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.gray100}
							onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
						>
							<HomeIcon style={{ fontSize: 24, flexShrink: 0 }} />
							{!sidebarCollapsed && <span className='font-medium text-[15px]'>User Dashboard</span>}
						</motion.div>
					</Link>

					{/* My Profile Link */}
					<Link to='/profile'>
						<motion.div
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							className={`flex items-center rounded-xl cursor-pointer transition-all ${
								sidebarCollapsed 
									? 'justify-center w-12 h-12 mx-auto' 
									: 'justify-start gap-4 px-4 py-3.5'
							}`}
							style={{ color: colors.textPrimary }}
							onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.gray100}
							onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
						>
							<PersonIcon style={{ fontSize: 24, flexShrink: 0 }} />
							{!sidebarCollapsed && <span className='font-medium text-[15px]'>My Profile</span>}
						</motion.div>
					</Link>

					{/* Logout Button */}
					<div>
						<motion.div
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							onClick={handleLogout}
							className={`flex items-center rounded-xl cursor-pointer transition-all ${
								sidebarCollapsed 
									? 'justify-center w-12 h-12 mx-auto' 
									: 'justify-start gap-4 px-4 py-3.5'
							}`}
							style={{ color: colors.danger }}
							onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.dangerLight}
							onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
						>
							<LogoutIcon style={{ fontSize: 24, flexShrink: 0 }} />
							{!sidebarCollapsed && <span className='font-medium text-[15px]'>Logout</span>}
						</motion.div>
					</div>
				</div>

				{/* User Info */}
				{!sidebarCollapsed && (
					<motion.div 
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						className='p-4' 
						style={{ borderTop: `1px solid ${colors.border}` }}
					>
						<div className='flex items-center gap-3 px-2'>
							{user.avatar ? (
								<img src={user.avatar} alt={user.name} className='w-11 h-11 rounded-full object-cover ring-2 ring-offset-2' style={{ ringColor: colors.primary }} />
							) : (
								<div
									className='w-11 h-11 rounded-full flex items-center justify-center font-bold text-lg'
									style={{ backgroundColor: colors.primary, color: colors.textLight }}
								>
									{user.name?.charAt(0).toUpperCase()}
								</div>
							)}
							<div className='flex-1 min-w-0'>
								<p className='font-semibold truncate text-[15px]' style={{ color: colors.textPrimary }}>
									{user.name}
								</p>
								<p className='text-xs truncate capitalize mt-0.5' style={{ color: colors.textSecondary }}>
									{user.role}
								</p>
							</div>
						</div>
					</motion.div>
				)}

				{/* Collapsed User Avatar */}
				{sidebarCollapsed && (
					<motion.div 
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						className='p-4 flex justify-center' 
						style={{ borderTop: `1px solid ${colors.border}` }}
					>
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
					</motion.div>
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
							<div className='flex items-center justify-between p-4 h-16' style={{ borderBottom: `1px solid ${colors.border}` }}>
								<div className='flex items-center gap-3'>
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
							<nav className='flex-1 overflow-y-auto py-4 px-3 space-y-1'>
								{menuItems.map((item) => {
									const Icon = item.icon;
									const active = isActive(item.path);
									return (
										<Link key={item.path} to={item.path} onClick={() => setMobileMenuOpen(false)}>
											<motion.div
												whileTap={{ scale: 0.98 }}
												className='flex items-center justify-start gap-4 px-4 py-3.5 rounded-xl cursor-pointer transition-all'
												style={{
													backgroundColor: active ? colors.primary : 'transparent',
													color: active ? colors.textLight : colors.textPrimary,
												}}
											>
												<Icon style={{ fontSize: 24, flexShrink: 0 }} />
												<span className='font-medium text-[15px]'>{item.label}</span>
											</motion.div>
										</Link>
									);
								})}
							</nav>

							{/* Bottom Section */}
							<div className='py-3 px-3 space-y-1' style={{ borderTop: `1px solid ${colors.border}` }}>
								<Link to='/' onClick={() => setMobileMenuOpen(false)}>
									<motion.div
										whileTap={{ scale: 0.98 }}
										className='flex items-center justify-start gap-4 px-4 py-3.5 rounded-xl cursor-pointer transition-all'
										style={{ color: colors.textPrimary }}
										onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.gray100}
										onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
									>
										<HomeIcon style={{ fontSize: 24, flexShrink: 0 }} />
										<span className='font-medium text-[15px]'>User Dashboard</span>
									</motion.div>
								</Link>

								<Link to='/profile' onClick={() => setMobileMenuOpen(false)}>
									<motion.div
										whileTap={{ scale: 0.98 }}
										className='flex items-center justify-start gap-4 px-4 py-3.5 rounded-xl cursor-pointer transition-all'
										style={{ color: colors.textPrimary }}
										onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.gray100}
										onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
									>
										<PersonIcon style={{ fontSize: 24, flexShrink: 0 }} />
										<span className='font-medium text-[15px]'>My Profile</span>
									</motion.div>
								</Link>

								<div>
									<motion.div
										whileTap={{ scale: 0.98 }}
										onClick={handleLogout}
										className='flex items-center justify-start gap-4 px-4 py-3.5 rounded-xl cursor-pointer transition-all'
										style={{ color: colors.danger }}
										onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.dangerLight}
										onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
									>
										<LogoutIcon style={{ fontSize: 24, flexShrink: 0 }} />
										<span className='font-medium text-[15px]'>Logout</span>
									</motion.div>
								</div>
							</div>

							{/* User Info */}
							<div className='p-4' style={{ borderTop: `1px solid ${colors.border}` }}>
								<div className='flex items-center gap-3 px-2'>
									{user.avatar ? (
										<img src={user.avatar} alt={user.name} className='w-11 h-11 rounded-full object-cover' />
									) : (
										<div
											className='w-11 h-11 rounded-full flex items-center justify-center font-bold text-lg'
											style={{ backgroundColor: colors.primary, color: colors.textLight }}
										>
											{user.name?.charAt(0).toUpperCase()}
										</div>
									)}
									<div className='flex-1 min-w-0'>
										<p className='font-semibold truncate text-[15px]' style={{ color: colors.textPrimary }}>
											{user.name}
										</p>
										<p className='text-xs truncate capitalize mt-0.5' style={{ color: colors.textSecondary }}>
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
				<header className='h-16 flex items-center px-8 shadow-sm' style={{ backgroundColor: colors.bgCard, borderBottom: `1px solid ${colors.border}` }}>
					<h2 className='text-xl font-semibold flex-1' style={{ color: colors.textPrimary }}>
						{menuItems.find((item) => isActive(item.path))?.label || "Admin"}
					</h2>
					<div className='flex items-center gap-2 px-3 py-1.5 rounded-full' style={{ backgroundColor: colors.primaryLight }}>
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