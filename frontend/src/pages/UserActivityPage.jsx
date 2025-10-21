import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import TimelineIcon from '@mui/icons-material/Timeline';
import FilterListIcon from '@mui/icons-material/FilterList';
import CloseIcon from '@mui/icons-material/Close';
import CircularProgress from '@mui/material/CircularProgress';
import PersonIcon from '@mui/icons-material/Person';
import { useAdminStore } from "../store/adminStore";
import { formatDate } from "../utils/date";
import AdminLayout from "../components/AdminLayout";
import colors from "../styles/colors";

const UserActivityPage = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const { selectedUser, getUserById, getUserActivity, isLoading } = useAdminStore();
	const [currentPage, setCurrentPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [activities, setActivities] = useState([]);
	const [showFilters, setShowFilters] = useState(false);
	const [filters, setFilters] = useState({
		action: "all",
		status: "all",
	});
	const limit = 20;

	useEffect(() => {
		if (!selectedUser || selectedUser._id !== id) {
			getUserById(id);
		}
		fetchActivities();
	}, [id, currentPage, filters]);

	const fetchActivities = async () => {
		const filterParams = {
			action: filters.action !== "all" ? filters.action : undefined,
			status: filters.status !== "all" ? filters.status : undefined,
		};
		const result = await getUserActivity(id, currentPage, limit);
		if (result) {
			setActivities(result.logs || []);
			setTotalPages(Math.ceil((result.total || 0) / limit));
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
		setFilters({ action: "all", status: "all" });
		setCurrentPage(1);
	};

	const getActionColor = (action) => {
		switch (action) {
			case "LOGIN":
			case "LOGOUT":
				return { bg: `${colors.primary}33`, text: colors.primary, border: `${colors.primary}80` };
			case "SIGNUP":
				return { bg: `${colors.success}33`, text: colors.success, border: `${colors.success}80` };
			case "PASSWORD_CHANGE":
			case "PASSWORD_RESET":
				return { bg: `${colors.warning}33`, text: colors.warning, border: `${colors.warning}80` };
			case "PROFILE_UPDATE":
				return { bg: '#6f42c133', text: '#a855f7', border: '#6f42c180' };
			case "ACCOUNT_DELETED":
			case "USER_BANNED":
				return { bg: `${colors.danger}33`, text: colors.danger, border: `${colors.danger}80` };
			case "USER_UNBANNED":
			case "ROLE_CHANGED":
				return { bg: '#ff851b33', text: '#ff851b', border: '#ff851b80' };
			default:
				return { bg: colors.gray700, text: colors.gray400, border: colors.gray600 };
		}
	};

	if (isLoading && !selectedUser) {
		return (
			<AdminLayout>
				<div className='flex items-center justify-center h-full'>
					<CircularProgress size={48} style={{ color: colors.primary }} />
				</div>
			</AdminLayout>
		);
	}

	if (!selectedUser) {
		return (
			<AdminLayout>
				<div className='flex items-center justify-center h-full'>
					<div className='text-center'>
						<p className='mb-4' style={{ color: colors.danger }}>User not found</p>
						<button onClick={() => navigate("/admin/users")} className='hover:underline' style={{ color: colors.primary }}>
							Back to Users
						</button>
					</div>
				</div>
			</AdminLayout>
		);
	}

	const successCount = activities.filter((a) => a.status === "SUCCESS").length;
	const failedCount = activities.filter((a) => a.status === "FAILED").length;

	return (
		<AdminLayout>
			<div className='space-y-6 h-full flex flex-col'>
				{/* Header */}
				<div className='flex items-center justify-between'>
					<div className='flex items-center gap-4'>
						<button
							onClick={() => navigate(`/admin/users/${id}`)}
							className='flex items-center gap-2 text-gray-400 hover:text-white transition-colors'
						>
							<ArrowBackIcon style={{ fontSize: 16 }} />
							Back
						</button>
						<div className='flex items-center gap-3'>
							{selectedUser.avatar ? (
								<img
									src={selectedUser.avatar}
									alt={selectedUser.name}
									className='w-12 h-12 rounded-full object-cover'
								/>
							) : (
								<div className='w-12 h-12 rounded-full flex items-center justify-center text-white text-xl font-bold' style={{ backgroundColor: colors.primary }}>
									{selectedUser.name?.charAt(0).toUpperCase()}
								</div>
							)}
							<div>
								<h2 className='text-2xl font-bold text-white'>{selectedUser.name}'s Activity</h2>
								<p className='text-gray-400 text-sm'>{selectedUser.email}</p>
							</div>
						</div>
					</div>
				</div>

				{/* Stats Cards */}
				<div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						className='bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl border border-gray-700 p-6'
					>
						<div className='flex items-center gap-3'>
							<TimelineIcon style={{ fontSize: 32, color: colors.primary }} />
							<div>
								<p className='text-gray-400 text-sm'>Total Activities</p>
								<p className='text-3xl font-bold text-white'>{activities.length}</p>
							</div>
						</div>
					</motion.div>
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.1 }}
						className='bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl border border-gray-700 p-6'
					>
						<div className='flex items-center gap-3'>
							<CheckCircleIcon style={{ fontSize: 32, color: colors.success }} />
							<div>
								<p className='text-gray-400 text-sm'>Successful</p>
								<p className='text-3xl font-bold text-white'>{successCount}</p>
							</div>
						</div>
					</motion.div>
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.2 }}
						className='bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl border border-gray-700 p-6'
					>
						<div className='flex items-center gap-3'>
							<CancelIcon style={{ fontSize: 32, color: colors.danger }} />
							<div>
								<p className='text-gray-400 text-sm'>Failed</p>
								<p className='text-3xl font-bold text-white'>{failedCount}</p>
							</div>
						</div>
					</motion.div>
				</div>

				{/* Filters */}
				<div className='bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl border border-gray-700 p-4'>
					<div className='flex items-center gap-4'>
						<button
							onClick={() => setShowFilters(!showFilters)}
							className='px-4 py-2 rounded-lg border transition-all flex items-center gap-2'
							style={{
								backgroundColor: showFilters ? `${colors.primary}33` : colors.gray700,
								borderColor: showFilters ? colors.primary : colors.gray600,
								color: showFilters ? colors.primary : colors.gray300
							}}
							onMouseEnter={(e) => {
								if (!showFilters) e.currentTarget.style.backgroundColor = colors.gray600;
							}}
							onMouseLeave={(e) => {
								if (!showFilters) e.currentTarget.style.backgroundColor = colors.gray700;
							}}
						>
							<FilterListIcon style={{ fontSize: 16 }} />
							Filters
						</button>
						{(filters.action !== "all" || filters.status !== "all") && (
							<button
								onClick={clearFilters}
								className='px-4 py-2 rounded-lg border transition-all flex items-center gap-2'
								style={{
									backgroundColor: `${colors.danger}33`,
									borderColor: colors.danger,
									color: colors.danger
								}}
								onMouseEnter={(e) => e.currentTarget.style.backgroundColor = `${colors.danger}4D`}
								onMouseLeave={(e) => e.currentTarget.style.backgroundColor = `${colors.danger}33`}
							>
								<CloseIcon style={{ fontSize: 16 }} />
								Clear
							</button>
						)}
					</div>

					{showFilters && (
						<motion.div
							initial={{ opacity: 0, height: 0 }}
							animate={{ opacity: 1, height: "auto" }}
							className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-700'
						>
							<div>
								<label className='block text-sm font-medium text-gray-400 mb-2'>Action Type</label>
								<select
									value={filters.action}
									onChange={(e) => handleFilterChange("action", e.target.value)}
									className='w-full px-4 py-2 bg-gray-900 bg-opacity-50 rounded-lg border border-gray-700 text-white'
									style={{ outline: 'none' }}
									onFocus={(e) => e.currentTarget.style.borderColor = colors.primary}
									onBlur={(e) => e.currentTarget.style.borderColor = colors.border}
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
									className='w-full px-4 py-2 bg-gray-900 bg-opacity-50 rounded-lg border border-gray-700 text-white'
									style={{ outline: 'none' }}
									onFocus={(e) => e.currentTarget.style.borderColor = colors.primary}
									onBlur={(e) => e.currentTarget.style.borderColor = colors.border}
								>
									<option value='all'>All</option>
									<option value='SUCCESS'>Success</option>
									<option value='FAILED'>Failed</option>
								</select>
							</div>
						</motion.div>
					)}
				</div>

				{/* Activity Table */}
				<div className='flex-1 bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl border border-gray-700 overflow-hidden flex flex-col'>
					<div className='flex-1 overflow-x-auto'>
						<table className='w-full'>
							<thead className='sticky top-0 bg-gray-700/50 backdrop-blur-xl border-b border-gray-700'>
								<tr>
									<th className='px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider'>
										Time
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
										<td colSpan='5' className='px-6 py-12 text-center'>
											<div className='flex items-center justify-center'>
												<CircularProgress size={32} style={{ color: colors.primary }} />
											</div>
										</td>
									</tr>
								) : activities.length === 0 ? (
									<tr>
										<td colSpan='5' className='px-6 py-12 text-center text-gray-400'>
											No activity found
										</td>
									</tr>
								) : (
									activities.map((log) => {
										const actionStyle = getActionColor(log.action);
										return (
											<tr 
												key={log._id} 
												className='transition-colors'
												onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(55, 65, 81, 0.3)'}
												onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
											>
												<td className='px-6 py-4 whitespace-nowrap'>
													<div className='flex items-center gap-2 text-sm text-gray-300'>
														<AccessTimeIcon style={{ fontSize: 16, color: colors.gray400 }} />
														{formatDate(log.timestamp)}
													</div>
												</td>
												<td className='px-6 py-4 whitespace-nowrap'>
													<span
														className='px-3 py-1 text-xs font-semibold rounded-full border'
														style={{
															backgroundColor: actionStyle.bg,
															color: actionStyle.text,
															borderColor: actionStyle.border
														}}
													>
														{log.action}
													</span>
												</td>
												<td className='px-6 py-4 whitespace-nowrap'>
													<div className='flex items-center gap-2'>
														{log.status === "SUCCESS" ? (
															<CheckCircleIcon style={{ fontSize: 16, color: colors.success }} />
														) : (
															<CancelIcon style={{ fontSize: 16, color: colors.danger }} />
														)}
														<span
															className='text-sm font-medium'
															style={{ color: log.status === "SUCCESS" ? colors.success : colors.danger }}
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
										);
									})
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
												className='px-4 py-2 rounded-lg font-medium transition-all'
												style={{
													backgroundColor: currentPage === page ? colors.primary : colors.gray700,
													color: 'white'
												}}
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

export default UserActivityPage;
