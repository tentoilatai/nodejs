import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
	LayoutDashboard,
	Users,
	FileText,
	Shield,
	LogOut,
	Menu,
	X,
	ChevronLeft,
	User,
	Settings,
} from "lucide-react";
import { useAuthStore } from "../store/authStore";

const AdminLayout = ({ children }) => {
	const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const location = useLocation();
	const navigate = useNavigate();
	const { user, logout } = useAuthStore();

	const menuItems = [
		{
			path: "/admin/dashboard",
			icon: LayoutDashboard,
			label: "Dashboard",
		},
		{
			path: "/admin/users",
			icon: Users,
			label: "Users",
		},
		{
			path: "/admin/audit-logs",
			icon: FileText,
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
		<div className='h-screen w-screen overflow-hidden bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900 flex'>
			{/* Desktop Sidebar */}
			<motion.aside
				initial={false}
				animate={{ width: sidebarCollapsed ? "80px" : "280px" }}
				className='hidden lg:flex flex-col bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl border-r border-gray-700'
			>
				{/* Logo & Toggle */}
				<div className='flex items-center justify-between p-4 border-b border-gray-700'>
					{!sidebarCollapsed && (
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							className='flex items-center gap-2'
						>
							<Shield className='w-8 h-8 text-green-400' />
							<span className='text-xl font-bold text-white'>Admin Panel</span>
						</motion.div>
					)}
					<button
						onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
						className='p-2 hover:bg-gray-700 rounded-lg transition-colors'
					>
						<ChevronLeft
							className={`w-5 h-5 text-gray-400 transition-transform ${
								sidebarCollapsed ? "rotate-180" : ""
							}`}
						/>
					</button>
				</div>

				{/* Navigation */}
				<nav className='flex-1 overflow-y-auto p-4 space-y-2'>
					{menuItems.map((item) => {
						const Icon = item.icon;
						const active = isActive(item.path);
						return (
							<Link key={item.path} to={item.path}>
								<motion.div
									whileHover={{ x: 5 }}
									className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
										active
											? "bg-green-500 bg-opacity-20 text-green-400 border border-green-500"
											: "text-gray-400 hover:bg-gray-700 hover:text-white"
									}`}
								>
									<Icon className='w-5 h-5 flex-shrink-0' />
									{!sidebarCollapsed && (
										<span className='font-medium whitespace-nowrap'>{item.label}</span>
									)}
								</motion.div>
							</Link>
						);
					})}
				</nav>

				{/* User Info & Actions */}
				<div className='border-t border-gray-700 p-4 space-y-2'>
					<Link to='/profile'>
						<motion.div
							whileHover={{ x: 5 }}
							className='flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-700 hover:text-white transition-colors'
						>
							<User className='w-5 h-5 flex-shrink-0' />
							{!sidebarCollapsed && <span className='font-medium whitespace-nowrap'>My Profile</span>}
						</motion.div>
					</Link>
					<Link to='/'>
						<motion.div
							whileHover={{ x: 5 }}
							className='flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-700 hover:text-white transition-colors'
						>
							<Settings className='w-5 h-5 flex-shrink-0' />
							{!sidebarCollapsed && <span className='font-medium whitespace-nowrap'>Dashboard</span>}
						</motion.div>
					</Link>
					<motion.button
						whileHover={{ x: 5 }}
						onClick={handleLogout}
						className='w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500 hover:bg-opacity-20 hover:text-red-300 transition-colors'
					>
						<LogOut className='w-5 h-5 flex-shrink-0' />
						{!sidebarCollapsed && <span className='font-medium whitespace-nowrap'>Logout</span>}
					</motion.button>

					{!sidebarCollapsed && (
						<div className='mt-4 pt-4 border-t border-gray-700'>
							<div className='flex items-center gap-3 px-2'>
								<div className='w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center text-white font-bold'>
									{user?.name?.charAt(0).toUpperCase()}
								</div>
								<div className='flex-1 min-w-0'>
									<p className='text-sm font-semibold text-white truncate'>{user?.name}</p>
									<p className='text-xs text-gray-400 truncate'>{user?.email}</p>
								</div>
							</div>
						</div>
					)}
				</div>
			</motion.aside>

			{/* Mobile Menu Button */}
			<button
				onClick={() => setMobileMenuOpen(true)}
				className='lg:hidden fixed top-4 left-4 z-40 p-3 bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-lg border border-gray-700'
			>
				<Menu className='w-6 h-6 text-white' />
			</button>

			{/* Mobile Sidebar */}
			<AnimatePresence>
				{mobileMenuOpen && (
					<>
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							onClick={() => setMobileMenuOpen(false)}
							className='lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40'
						/>
						<motion.aside
							initial={{ x: "-100%" }}
							animate={{ x: 0 }}
							exit={{ x: "-100%" }}
							transition={{ type: "spring", damping: 20 }}
							className='lg:hidden fixed left-0 top-0 bottom-0 w-80 bg-gray-800 bg-opacity-95 backdrop-filter backdrop-blur-xl border-r border-gray-700 z-50 flex flex-col'
						>
							{/* Mobile Header */}
							<div className='flex items-center justify-between p-4 border-b border-gray-700'>
								<div className='flex items-center gap-2'>
									<Shield className='w-8 h-8 text-green-400' />
									<span className='text-xl font-bold text-white'>Admin Panel</span>
								</div>
								<button
									onClick={() => setMobileMenuOpen(false)}
									className='p-2 hover:bg-gray-700 rounded-lg transition-colors'
								>
									<X className='w-6 h-6 text-gray-400' />
								</button>
							</div>

							{/* Mobile Navigation */}
							<nav className='flex-1 overflow-y-auto p-4 space-y-2'>
								{menuItems.map((item) => {
									const Icon = item.icon;
									const active = isActive(item.path);
									return (
										<Link key={item.path} to={item.path} onClick={() => setMobileMenuOpen(false)}>
											<div
												className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
													active
														? "bg-green-500 bg-opacity-20 text-green-400 border border-green-500"
														: "text-gray-400 hover:bg-gray-700 hover:text-white"
												}`}
											>
												<Icon className='w-5 h-5' />
												<span className='font-medium'>{item.label}</span>
											</div>
										</Link>
									);
								})}
							</nav>

							{/* Mobile User Info */}
							<div className='border-t border-gray-700 p-4 space-y-2'>
								<Link to='/profile' onClick={() => setMobileMenuOpen(false)}>
									<div className='flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-700 hover:text-white transition-colors'>
										<User className='w-5 h-5' />
										<span className='font-medium'>My Profile</span>
									</div>
								</Link>
								<Link to='/' onClick={() => setMobileMenuOpen(false)}>
									<div className='flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-700 hover:text-white transition-colors'>
										<Settings className='w-5 h-5' />
										<span className='font-medium'>Dashboard</span>
									</div>
								</Link>
								<button
									onClick={handleLogout}
									className='w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500 hover:bg-opacity-20 hover:text-red-300 transition-colors'
								>
									<LogOut className='w-5 h-5' />
									<span className='font-medium'>Logout</span>
								</button>

								<div className='mt-4 pt-4 border-t border-gray-700'>
									<div className='flex items-center gap-3 px-2'>
										<div className='w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center text-white font-bold'>
											{user?.name?.charAt(0).toUpperCase()}
										</div>
										<div className='flex-1 min-w-0'>
											<p className='text-sm font-semibold text-white truncate'>{user?.name}</p>
											<p className='text-xs text-gray-400 truncate'>{user?.email}</p>
										</div>
									</div>
								</div>
							</div>
						</motion.aside>
					</>
				)}
			</AnimatePresence>

			{/* Main Content */}
			<main className='flex-1 overflow-hidden flex flex-col'>
				{/* Header */}
				<header className='h-16 flex items-center justify-between px-8 bg-gray-800 bg-opacity-30 backdrop-filter backdrop-blur-xl border-b border-gray-700'>
					<div className='flex items-center gap-4'>
						<h1 className='text-2xl font-bold text-white hidden md:block'>
							{menuItems.find((item) => isActive(item.path))?.label || "Admin Panel"}
						</h1>
					</div>
					<div className='flex items-center gap-4'>
						<div className='hidden md:flex items-center gap-2 px-3 py-1.5 bg-green-500 bg-opacity-20 rounded-full border border-green-500'>
							<Shield className='w-4 h-4 text-green-400' />
							<span className='text-sm font-semibold text-green-400'>{user?.role?.toUpperCase()}</span>
						</div>
					</div>
				</header>

				{/* Content Area */}
				<div className='flex-1 overflow-y-auto p-8'>{children}</div>
			</main>
		</div>
	);
};

export default AdminLayout;
