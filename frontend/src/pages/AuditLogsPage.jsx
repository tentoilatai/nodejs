import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, CheckCircle, XCircle, Filter, X, Search } from "lucide-react";
import { useAdminStore } from "../store/adminStore";
import { formatDate } from "../utils/date";
import AdminLayout from "../components/AdminLayout";

const AuditLogsPage = () => {
	const { auditLogs, getAuditLogs, isLoading } = useAdminStore();
	const [currentPage, setCurrentPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [showFilters, setShowFilters] = useState(false);
	const [filters, setFilters] = useState({
		userId: "",
		action: "all",
		status: "all",
	});
	const limit = 20;

	useEffect(() => {
		fetchLogs();
	}, [currentPage, filters]);

	const fetchLogs = async () => {
		const filterParams = {
			userId: filters.userId || undefined,
			action: filters.action !== "all" ? filters.action : undefined,
			status: filters.status !== "all" ? filters.status : undefined,
		};
		const result = await getAuditLogs(currentPage, limit, filterParams.userId, filterParams.action, filterParams.status);
		if (result) {
			setTotalPages(Math.ceil(result.total / limit));
		}
	};

	const handlePageChange = (page) => {
		if (page >= 1 && page <= totalPages) {
			setCurrentPage(page);
		}
	};

	const handleFilterChange = (key, value) => {
		setFilters({ ...filters, [key]: value });
		setCurrentPage(1);
	};

	const clearFilters = () => {
		setFilters({ userId: "", action: "all", status: "all" });
		setCurrentPage(1);
	};

	const handleSearch = (e) => {
		e.preventDefault();
		setCurrentPage(1);
		fetchLogs();
	};

	const getActionColor = (action) => {
		switch (action) {
			case "LOGIN":
			case "LOGOUT":
				return "bg-blue-500/20 text-blue-400 border-blue-500/50";
			case "SIGNUP":
				return "bg-green-500/20 text-green-400 border-green-500/50";
			case "PASSWORD_CHANGE":
			case "PASSWORD_RESET":
				return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50";
			case "PROFILE_UPDATE":
				return "bg-purple-500/20 text-purple-400 border-purple-500/50";
			case "ACCOUNT_DELETED":
			case "USER_BANNED":
				return "bg-red-500/20 text-red-400 border-red-500/50";
			case "USER_UNBANNED":
			case "ROLE_CHANGED":
				return "bg-orange-500/20 text-orange-400 border-orange-500/50";
			default:
				return "bg-gray-500/20 text-gray-400 border-gray-500/50";
		}
	};

	return (
		<AdminLayout>
			<div className='space-y-6 h-full flex flex-col'>
				{/* Filters Header */}
				<div className='bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl border border-gray-700 p-6'>
					<form onSubmit={handleSearch} className='flex gap-4 mb-4'>
						<div className='flex-1 relative'>
							<Search className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400' />
							<input
								type='text'
								placeholder='Search by User ID...'
								value={filters.userId}
								onChange={(e) => setFilters({ ...filters, userId: e.target.value })}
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
						{(filters.userId || filters.action !== "all" || filters.status !== "all") && (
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
							className='grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-700'
						>
							<div>
								<label className='block text-sm font-medium text-gray-400 mb-2'>Action Type</label>
								<select
									value={filters.action}
									onChange={(e) => handleFilterChange("action", e.target.value)}
									className='w-full px-4 py-2 bg-gray-900 bg-opacity-50 rounded-lg border border-gray-700 focus:border-green-500 text-white'
								>
									<option value='all'>All Actions</option>
									<option value='LOGIN'>Login</option>
									<option value='LOGOUT'>Logout</option>
									<option value='SIGNUP'>Signup</option>
									<option value='PASSWORD_CHANGE'>Password Change</option>
									<option value='PASSWORD_RESET'>Password Reset</option>
									<option value='PROFILE_UPDATE'>Profile Update</option>
									<option value='ACCOUNT_DELETED'>Account Deleted</option>
									<option value='USER_BANNED'>User Banned</option>
									<option value='USER_UNBANNED'>User Unbanned</option>
									<option value='ROLE_CHANGED'>Role Changed</option>
								</select>
							</div>
							<div>
								<label className='block text-sm font-medium text-gray-400 mb-2'>Status</label>
								<select
									value={filters.status}
									onChange={(e) => handleFilterChange("status", e.target.value)}
									className='w-full px-4 py-2 bg-gray-900 bg-opacity-50 rounded-lg border border-gray-700 focus:border-green-500 text-white'
								>
									<option value='all'>All</option>
									<option value='SUCCESS'>Success</option>
									<option value='FAILED'>Failed</option>
								</select>
							</div>
						</motion.div>
					)}
				</div>

				{/* Audit Logs Table */}
				<div className='flex-1 bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl border border-gray-700 overflow-hidden flex flex-col'>
					<div className='flex-1 overflow-x-auto'>
						<table className='w-full'>
							<thead className='sticky top-0 bg-gray-700/50 backdrop-blur-xl border-b border-gray-700'>
								<tr>
									<th className='px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider'>
										Time
									</th>
									<th className='px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider'>
										User
									</th>
									<th className='px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider'>
										Action
									</th>
									<th className='px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider'>
										Status
									</th>
									<th className='px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider'>
										IP Address
									</th>
									<th className='px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider'>
										Details
									</th>
								</tr>
							</thead>
							<tbody className='divide-y divide-gray-700'>
								{isLoading ? (
									<tr>
										<td colSpan='6' className='px-6 py-12 text-center'>
											<div className='flex items-center justify-center'>
												<div className='animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-green-500'></div>
											</div>
										</td>
									</tr>
								) : !auditLogs || auditLogs.length === 0 ? (
									<tr>
										<td colSpan='6' className='px-6 py-12 text-center text-gray-400'>
											No audit logs found
										</td>
									</tr>
								) : (
									auditLogs.map((log) => (
										<tr key={log._id} className='hover:bg-gray-700/30 transition-colors'>
											<td className='px-6 py-4 whitespace-nowrap'>
												<div className='flex items-center gap-2 text-sm text-gray-300'>
													<Clock className='w-4 h-4 text-gray-400' />
													{formatDate(log.timestamp)}
												</div>
											</td>
											<td className='px-6 py-4 whitespace-nowrap'>
												{log.userId ? (
													<Link
														to={`/admin/users/${log.userId._id || log.userId}`}
														className='text-blue-400 hover:text-blue-300 hover:underline'
													>
														{typeof log.userId === "object" ? log.userId.email : log.userId}
													</Link>
												) : (
													<span className='text-gray-500'>System</span>
												)}
											</td>
											<td className='px-6 py-4 whitespace-nowrap'>
												<span
													className={`px-3 py-1 text-xs font-semibold rounded-full border ${getActionColor(
														log.action
													)}`}
												>
													{log.action}
												</span>
											</td>
											<td className='px-6 py-4 whitespace-nowrap'>
												<div className='flex items-center gap-2'>
													{log.status === "SUCCESS" ? (
														<CheckCircle className='w-4 h-4 text-green-500' />
													) : (
														<XCircle className='w-4 h-4 text-red-500' />
													)}
													<span
														className={`text-sm font-medium ${
															log.status === "SUCCESS" ? "text-green-400" : "text-red-400"
														}`}
													>
														{log.status}
													</span>
												</div>
											</td>
											<td className='px-6 py-4 whitespace-nowrap text-sm text-gray-300'>{log.ipAddress}</td>
											<td className='px-6 py-4 text-sm text-gray-400 max-w-xs truncate'>
												{typeof log.details === "object"
													? JSON.stringify(log.details)
													: log.details || "-"}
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
								<button
									onClick={() => handlePageChange(currentPage - 1)}
									disabled={currentPage === 1}
									className='px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all'
								>
									Previous
								</button>
								{[...Array(totalPages)].map((_, i) => {
									const page = i + 1;
									if (
										page === 1 ||
										page === totalPages ||
										(page >= currentPage - 1 && page <= currentPage + 1)
									) {
										return (
											<button
												key={page}
												onClick={() => handlePageChange(page)}
												className={`px-4 py-2 rounded-lg font-medium transition-all ${
													currentPage === page
														? "bg-green-500 text-white"
														: "bg-gray-700 hover:bg-gray-600 text-white"
												}`}
											>
												{page}
											</button>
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
								<button
									onClick={() => handlePageChange(currentPage + 1)}
									disabled={currentPage === totalPages}
									className='px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all'
								>
									Next
								</button>
							</div>
						</div>
					)}
				</div>
			</div>
		</AdminLayout>
	);
};

export default AuditLogsPage;
