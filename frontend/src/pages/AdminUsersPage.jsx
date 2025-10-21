import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Filter, Eye, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useAdminStore } from "../store/adminStore";
import AdminLayout from "../components/AdminLayout";
import { formatDate } from "../utils/date";

const AdminUsersPage = () => {
	const { users, getAllUsers, isLoading } = useAdminStore();
	const [currentPage, setCurrentPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [search, setSearch] = useState("");
	const [showFilters, setShowFilters] = useState(false);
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
				return "bg-red-500/20 text-red-400 border-red-500/50";
			case "admin":
				return "bg-purple-500/20 text-purple-400 border-purple-500/50";
			default:
				return "bg-blue-500/20 text-blue-400 border-blue-500/50";
		}
	};

	return (
		<AdminLayout>
			<div className='space-y-6 h-full flex flex-col'>
				{/* Search and Filter Header */}
				<div className='bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl border border-gray-700 p-6'>
					<form onSubmit={handleSearch} className='flex gap-4 mb-4'>
						<div className='flex-1 relative'>
							<Search className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400' />
							<input
								type='text'
								placeholder='Search by name, email, or ID...'
								value={search}
								onChange={(e) => setSearch(e.target.value)}
								className='w-full pl-10 pr-4 py-3 bg-gray-900 bg-opacity-50 rounded-lg border border-gray-700 focus:border-green-500 focus:ring-2 focus:ring-green-500 text-white placeholder-gray-400 transition duration-200'
							/>
						</div>
						<button
							type='button'
							onClick={() => setShowFilters(!showFilters)}
							className={`px-6 py-3 rounded-lg border transition-all flex items-center gap-2 ${
								showFilters
									? "bg-green-500 bg-opacity-20 border-green-500 text-green-400"
									: "bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600"
							}`}
						>
							<Filter className='w-5 h-5' />
							Filters
						</button>
						{(search || filters.role !== "all" || filters.isVerified !== "all" || filters.isBanned !== "all") && (
							<button
								type='button'
								onClick={clearFilters}
								className='px-6 py-3 bg-red-500 bg-opacity-20 border border-red-500 text-red-400 rounded-lg hover:bg-red-500 hover:bg-opacity-30 transition-all flex items-center gap-2'
							>
								<X className='w-5 h-5' />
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
							className='grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-700'
						>
							<div>
								<label className='block text-sm font-medium text-gray-400 mb-2'>Role</label>
								<select
									value={filters.role}
									onChange={(e) => handleFilterChange("role", e.target.value)}
									className='w-full px-4 py-2 bg-gray-900 bg-opacity-50 rounded-lg border border-gray-700 focus:border-green-500 text-white'
								>
									<option value='all'>All Roles</option>
									<option value='user'>User</option>
									<option value='admin'>Admin</option>
									<option value='superadmin'>Super Admin</option>
								</select>
							</div>
							<div>
								<label className='block text-sm font-medium text-gray-400 mb-2'>Verified</label>
								<select
									value={filters.isVerified}
									onChange={(e) => handleFilterChange("isVerified", e.target.value)}
									className='w-full px-4 py-2 bg-gray-900 bg-opacity-50 rounded-lg border border-gray-700 focus:border-green-500 text-white'
								>
									<option value='all'>All</option>
									<option value='true'>Verified</option>
									<option value='false'>Not Verified</option>
								</select>
							</div>
							<div>
								<label className='block text-sm font-medium text-gray-400 mb-2'>Status</label>
								<select
									value={filters.isBanned}
									onChange={(e) => handleFilterChange("isBanned", e.target.value)}
									className='w-full px-4 py-2 bg-gray-900 bg-opacity-50 rounded-lg border border-gray-700 focus:border-green-500 text-white'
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
				<div className='flex-1 bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl border border-gray-700 overflow-hidden flex flex-col'>
					<div className='flex-1 overflow-x-auto'>
						<table className='w-full'>
							<thead className='sticky top-0 bg-gray-700/50 backdrop-blur-xl border-b border-gray-700'>
								<tr>
									<th className='px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider'>
										User
									</th>
									<th className='px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider'>
										Role
									</th>
									<th className='px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider'>
										Status
									</th>
									<th className='px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider'>
										Joined
									</th>
									<th className='px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider'>
										Actions
									</th>
								</tr>
							</thead>
							<tbody className='divide-y divide-gray-700'>
								{isLoading ? (
									<tr>
										<td colSpan='5' className='px-6 py-12 text-center'>
											<div className='flex items-center justify-center'>
												<div className='animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-green-500'></div>
											</div>
										</td>
									</tr>
								) : users && users.length === 0 ? (
									<tr>
										<td colSpan='5' className='px-6 py-12 text-center text-gray-400'>
											No users found
										</td>
									</tr>
								) : (
									users &&
									users.map((user) => (
										<tr key={user._id} className='hover:bg-gray-700/30 transition-colors'>
											<td className='px-6 py-4 whitespace-nowrap'>
												<div className='flex items-center gap-3'>
													{user.avatar ? (
														<img
															src={user.avatar}
															alt={user.name}
															className='w-10 h-10 rounded-full object-cover'
														/>
													) : (
														<div className='w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center text-white font-bold'>
															{user.name?.charAt(0).toUpperCase()}
														</div>
													)}
													<div>
														<p className='font-semibold text-white'>{user.name}</p>
														<p className='text-sm text-gray-400'>{user.email}</p>
													</div>
												</div>
											</td>
											<td className='px-6 py-4 whitespace-nowrap'>
												<span
													className={`px-3 py-1 text-xs font-semibold rounded-full border ${getRoleBadgeColor(
														user.role
													)}`}
												>
													{user.role.toUpperCase()}
												</span>
											</td>
											<td className='px-6 py-4 whitespace-nowrap'>
												<div className='flex flex-col gap-1'>
													{user.isVerified ? (
														<span className='text-xs text-green-400'>✓ Verified</span>
													) : (
														<span className='text-xs text-yellow-400'>○ Not Verified</span>
													)}
													{user.isBanned ? (
														<span className='text-xs text-red-400'>✕ Banned</span>
													) : (
														<span className='text-xs text-green-400'>✓ Active</span>
													)}
												</div>
											</td>
											<td className='px-6 py-4 whitespace-nowrap text-sm text-gray-300'>
												{formatDate(user.createdAt)}
											</td>
											<td className='px-6 py-4 whitespace-nowrap'>
												<Link to={`/admin/users/${user._id}`}>
													<motion.button
														whileHover={{ scale: 1.05 }}
														whileTap={{ scale: 0.95 }}
														className='p-2 bg-blue-500 bg-opacity-20 hover:bg-opacity-30 text-blue-400 rounded-lg transition-all'
													>
														<Eye className='w-5 h-5' />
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
						<div className='flex items-center justify-between px-6 py-4 bg-gray-700/30 border-t border-gray-700'>
							<div className='text-sm text-gray-400'>
								Page {currentPage} of {totalPages}
							</div>
							<div className='flex items-center gap-2'>
								<motion.button
									whileHover={{ scale: 1.05 }}
									whileTap={{ scale: 0.95 }}
									onClick={() => handlePageChange(currentPage - 1)}
									disabled={currentPage === 1}
									className='p-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all'
								>
									<ChevronLeft className='w-5 h-5' />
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
												className={`px-4 py-2 rounded-lg font-medium transition-all ${
													currentPage === page
														? "bg-green-500 text-white"
														: "bg-gray-700 hover:bg-gray-600 text-white"
												}`}
											>
												{page}
											</motion.button>
										);
									} else if (page === currentPage - 2 || page === currentPage + 2) {
										return (
											<span key={page} className='px-2 text-gray-400'>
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
									className='p-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all'
								>
									<ChevronRight className='w-5 h-5' />
								</motion.button>
							</div>
						</div>
					)}
				</div>
			</div>
		</AdminLayout>
	);
};

export default AdminUsersPage;
