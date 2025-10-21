import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CloseIcon from '@mui/icons-material/Close';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { useAdminStore } from "../store/adminStore";
import AdminLayout from "../components/AdminLayout";
import AddUserModal from "../components/AddUserModal";
import { formatDate } from "../utils/date";
import colors from "../styles/colors";

const AdminUsersPage = () => {
	const { users, getAllUsers, isLoading } = useAdminStore();
	const [currentPage, setCurrentPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [search, setSearch] = useState("");
	const [showFilters, setShowFilters] = useState(false);
	const [showAddModal, setShowAddModal] = useState(false);
	const [filters, setFilters] = useState({
		role: "all",
		isVerified: "all",
		isBanned: "all",
	});
	const limit = 10;

	useEffect(() => {
		fetchUsers();
	}, [currentPage, search, filters]);

	const fetchUsers = async () => {
		const filterParams = {
			role: filters.role !== "all" ? filters.role : undefined,
			isVerified: filters.isVerified !== "all" ? filters.isVerified === "true" : undefined,
			isBanned: filters.isBanned !== "all" ? filters.isBanned === "true" : undefined,
		};

		const result = await getAllUsers(currentPage, limit, search, filterParams.role, filterParams.isVerified, filterParams.isBanned);
		if (result) {
			setTotalPages(Math.ceil(result.total / limit));
		}
	};

	const handlePageChange = (page) => {
		if (page >= 1 && page <= totalPages) {
			setCurrentPage(page);
		}
	};

	const handleSearch = (e) => {
		e.preventDefault();
		setCurrentPage(1);
		fetchUsers();
	};

	const handleFilterChange = (key, value) => {
		setFilters({ ...filters, [key]: value });
		setCurrentPage(1);
	};

	const clearFilters = () => {
		setFilters({
			role: "all",
			isVerified: "all",
			isBanned: "all",
		});
		setSearch("");
		setCurrentPage(1);
	};

	const getRoleBadgeColor = (role) => {
		switch (role) {
			case "superadmin":
				return { backgroundColor: colors.dangerLight, color: colors.danger, borderColor: colors.danger };
			case "admin":
				return { backgroundColor: colors.primaryLight, color: colors.primary, borderColor: colors.primary };
			default:
				return { backgroundColor: colors.infoLight, color: colors.info, borderColor: colors.info };
		}
	};

	return (
		<AdminLayout>
			<div className='space-y-6 h-full flex flex-col'>
				{/* Search and Filter Header */}
				<div className='rounded-2xl shadow-sm p-6' style={{ backgroundColor: colors.bgCard, border: `1px solid ${colors.border}` }}>
					<form onSubmit={handleSearch} className='flex gap-4 mb-4'>
						<div className='flex-1 relative'>
							<SearchIcon style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 20, color: colors.textSecondary }} />
							<input
								type='text'
								placeholder='Search by name, email, or ID...'
								value={search}
								onChange={(e) => setSearch(e.target.value)}
								className='w-full pl-10 pr-4 py-3 rounded-lg transition duration-200'
								style={{ 
									backgroundColor: colors.bgLight, 
									border: `1px solid ${colors.border}`,
									color: colors.textPrimary
								}}
								onFocus={(e) => e.target.style.borderColor = colors.primary}
								onBlur={(e) => e.target.style.borderColor = colors.border}
							/>
						</div>
						<motion.button
							type='button'
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							onClick={() => setShowAddModal(true)}
							className='px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 shadow min-h-[44px]'
							style={{ backgroundColor: colors.primary, color: colors.textLight }}
						>
							<PersonAddIcon style={{ fontSize: 20 }} />
							Add User
						</motion.button>
						<button
							type='button'
							onClick={() => setShowFilters(!showFilters)}
							className='px-6 py-3 rounded-lg transition-all flex items-center gap-2'
							style={{
								backgroundColor: showFilters ? colors.primaryLight : colors.bgLight,
								border: `1px solid ${showFilters ? colors.primary : colors.border}`,
								color: showFilters ? colors.primary : colors.textPrimary
							}}
						>
							<FilterListIcon style={{ fontSize: 20 }} />
							Filters
						</button>
						{(search || filters.role !== "all" || filters.isVerified !== "all" || filters.isBanned !== "all") && (
							<button
								type='button'
								onClick={clearFilters}
								className='px-6 py-3 rounded-lg transition-all flex items-center gap-2'
								style={{ 
									backgroundColor: colors.dangerLight, 
									border: `1px solid ${colors.danger}`, 
									color: colors.danger 
								}}
							>
								<CloseIcon style={{ fontSize: 20 }} />
								Clear
							</button>
						)}
					</form>

					{/* Filters Panel */}
					{showFilters && (
						<motion.div
							initial={{ opacity: 0, height: 0 }}
							animate={{ opacity: 1, height: "auto" }}
							exit={{ opacity: 0, height: 0 }}
							className='grid grid-cols-1 md:grid-cols-3 gap-4 pt-4'
							style={{ borderTop: `1px solid ${colors.border}` }}
						>
							<div>
								<label className='block text-sm font-medium mb-2' style={{ color: colors.textSecondary }}>Role</label>
								<select
									value={filters.role}
									onChange={(e) => handleFilterChange("role", e.target.value)}
									className='w-full px-4 py-2 rounded-lg'
									style={{ 
										backgroundColor: colors.bgLight, 
										border: `1px solid ${colors.border}`,
										color: colors.textPrimary
									}}
								>
									<option value='all'>All Roles</option>
									<option value='user'>User</option>
									<option value='admin'>Admin</option>
									<option value='superadmin'>Super Admin</option>
								</select>
							</div>
							<div>
								<label className='block text-sm font-medium mb-2' style={{ color: colors.textSecondary }}>Verified</label>
								<select
									value={filters.isVerified}
									onChange={(e) => handleFilterChange("isVerified", e.target.value)}
									className='w-full px-4 py-2 rounded-lg'
									style={{ 
										backgroundColor: colors.bgLight, 
										border: `1px solid ${colors.border}`,
										color: colors.textPrimary
									}}
								>
									<option value='all'>All</option>
									<option value='true'>Verified</option>
									<option value='false'>Not Verified</option>
								</select>
							</div>
							<div>
								<label className='block text-sm font-medium mb-2' style={{ color: colors.textSecondary }}>Status</label>
								<select
									value={filters.isBanned}
									onChange={(e) => handleFilterChange("isBanned", e.target.value)}
									className='w-full px-4 py-2 rounded-lg'
									style={{ 
										backgroundColor: colors.bgLight, 
										border: `1px solid ${colors.border}`,
										color: colors.textPrimary
									}}
								>
									<option value='all'>All</option>
									<option value='false'>Active</option>
									<option value='true'>Banned</option>
								</select>
							</div>
						</motion.div>
					)}
				</div>

				{/* Users Table */}
				<div className='flex-1 rounded-2xl overflow-hidden flex flex-col shadow' style={{ backgroundColor: colors.bgCard, border: `1px solid ${colors.border}` }}>
					<div className='flex-1 overflow-x-auto'>
						<table className='w-full'>
							<thead className='sticky top-0' style={{ backgroundColor: colors.gray100, borderBottom: `1px solid ${colors.border}` }}>
								<tr>
									<th className='px-6 py-4 text-left text-xs font-medium uppercase tracking-wider' style={{ color: colors.textSecondary }}>
										User
									</th>
									<th className='px-6 py-4 text-left text-xs font-medium uppercase tracking-wider' style={{ color: colors.textSecondary }}>
										Role
									</th>
									<th className='px-6 py-4 text-left text-xs font-medium uppercase tracking-wider' style={{ color: colors.textSecondary }}>
										Status
									</th>
									<th className='px-6 py-4 text-left text-xs font-medium uppercase tracking-wider' style={{ color: colors.textSecondary }}>
										Joined
									</th>
									<th className='px-6 py-4 text-left text-xs font-medium uppercase tracking-wider' style={{ color: colors.textSecondary }}>
										Actions
									</th>
								</tr>
							</thead>
							<tbody style={{ borderTop: `1px solid ${colors.border}` }}>
								{isLoading ? (
									<tr>
										<td colSpan='5' className='px-6 py-12 text-center'>
											<div className='flex items-center justify-center'>
												<div className='animate-spin rounded-full h-8 w-8 border-t-2 border-b-2' style={{ borderColor: colors.primary }}></div>
											</div>
										</td>
									</tr>
								) : users && users.length === 0 ? (
									<tr>
										<td colSpan='5' className='px-6 py-12 text-center' style={{ color: colors.textSecondary }}>
											No users found
										</td>
									</tr>
								) : (
									users &&
									users.map((user) => (
										<tr key={user._id} className='transition-colors' style={{ borderBottom: `1px solid ${colors.border}` }}
											onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.gray100}
											onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
										>
											<td className='px-6 py-4 whitespace-nowrap'>
												<div className='flex items-center gap-3'>
													{user.avatar ? (
														<img
															src={user.avatar}
															alt={user.name}
															className='w-10 h-10 rounded-full object-cover'
														/>
													) : (
														<div className='w-10 h-10 rounded-full flex items-center justify-center font-bold' style={{ backgroundColor: colors.primary, color: colors.textLight }}>
															{user.name?.charAt(0).toUpperCase()}
														</div>
													)}
													<div>
														<p className='font-semibold' style={{ color: colors.textPrimary }}>{user.name}</p>
														<p className='text-sm' style={{ color: colors.textSecondary }}>{user.email}</p>
													</div>
												</div>
											</td>
											<td className='px-6 py-4 whitespace-nowrap'>
												<span
													className='px-3 py-1 text-xs font-semibold rounded-full border'
													style={getRoleBadgeColor(user.role)}
												>
													{user.role.toUpperCase()}
												</span>
											</td>
											<td className='px-6 py-4 whitespace-nowrap'>
												<div className='flex flex-col gap-1'>
													{user.isVerified ? (
														<span className='text-xs' style={{ color: colors.success }}>✓ Verified</span>
													) : (
														<span className='text-xs' style={{ color: colors.warning }}>○ Not Verified</span>
													)}
													{user.isBanned ? (
														<span className='text-xs' style={{ color: colors.danger }}>✕ Banned</span>
													) : (
														<span className='text-xs' style={{ color: colors.success }}>✓ Active</span>
													)}
												</div>
											</td>
											<td className='px-6 py-4 whitespace-nowrap text-sm' style={{ color: colors.textPrimary }}>
												{formatDate(user.createdAt)}
											</td>
											<td className='px-6 py-4 whitespace-nowrap'>
												<Link to={`/admin/users/${user._id}`}>
													<motion.button
														whileHover={{ scale: 1.05 }}
														whileTap={{ scale: 0.95 }}
														className='p-2 rounded-lg transition-all'
														style={{ backgroundColor: colors.primaryLight, color: colors.primary }}
													>
														<VisibilityIcon style={{ fontSize: 20 }} />
													</motion.button>
												</Link>
											</td>
										</tr>
									))
								)}
							</tbody>
						</table>
					</div>

					{/* Pagination */}
					{totalPages > 1 && (
						<div className='flex items-center justify-between px-6 py-4' style={{ backgroundColor: colors.gray100, borderTop: `1px solid ${colors.border}` }}>
							<div className='text-sm' style={{ color: colors.textSecondary }}>
								Page {currentPage} of {totalPages}
							</div>
							<div className='flex items-center gap-2'>
								<motion.button
									whileHover={{ scale: 1.05 }}
									whileTap={{ scale: 0.95 }}
									onClick={() => handlePageChange(currentPage - 1)}
									disabled={currentPage === 1}
									className='p-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all'
									style={{ backgroundColor: colors.bgLight, color: colors.textPrimary, border: `1px solid ${colors.border}` }}
								>
									<ChevronLeftIcon style={{ fontSize: 20 }} />
								</motion.button>
								{[...Array(totalPages)].map((_, i) => {
									const page = i + 1;
									if (
										page === 1 ||
										page === totalPages ||
										(page >= currentPage - 1 && page <= currentPage + 1)
									) {
										return (
											<motion.button
												key={page}
												whileHover={{ scale: 1.05 }}
												whileTap={{ scale: 0.95 }}
												onClick={() => handlePageChange(page)}
												className='px-4 py-2 rounded-lg font-medium transition-all'
												style={currentPage === page
													? { backgroundColor: colors.primary, color: colors.textLight }
													: { backgroundColor: colors.bgLight, color: colors.textPrimary, border: `1px solid ${colors.border}` }
												}
											>
												{page}
											</motion.button>
										);
									} else if (page === currentPage - 2 || page === currentPage + 2) {
										return (
											<span key={page} className='px-2' style={{ color: colors.textSecondary }}>
												...
											</span>
										);
									}
									return null;
								})}
								<motion.button
									whileHover={{ scale: 1.05 }}
									whileTap={{ scale: 0.95 }}
									onClick={() => handlePageChange(currentPage + 1)}
									disabled={currentPage === totalPages}
									className='p-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all'
									style={{ backgroundColor: colors.bgLight, color: colors.textPrimary, border: `1px solid ${colors.border}` }}
								>
									<ChevronRightIcon style={{ fontSize: 20 }} />
								</motion.button>
							</div>
						</div>
					)}
				</div>
			</div>

			{/* Add User Modal */}
			{showAddModal && (
				<AddUserModal
					onClose={() => setShowAddModal(false)}
					onSuccess={() => {
						setShowAddModal(false);
						fetchUsers();
					}}
				/>
			)}
		</AdminLayout>
	);
};

export default AdminUsersPage;
