import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useProfileStore } from "../store/profileStore";
import { useNavigate } from "react-router-dom";
import HistoryIcon from '@mui/icons-material/History';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CircularProgress from '@mui/material/CircularProgress';
import { formatDate } from "../utils/date";
import colors from "../styles/colors";

const LoginHistoryPage = () => {
	const { loginHistory, getLoginHistory, isLoading } = useProfileStore();
	const navigate = useNavigate();
	const [currentPage, setCurrentPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const itemsPerPage = 15;

	useEffect(() => {
		loadHistory(1);
	}, []);

	const loadHistory = async (page) => {
		try {
			const response = await getLoginHistory(page, itemsPerPage);
			setCurrentPage(response.currentPage);
			setTotalPages(response.totalPages);
		} catch (error) {
			console.error("Error loading login history:", error);
		}
	};

	const handlePageChange = (page) => {
		if (page >= 1 && page <= totalPages) {
			loadHistory(page);
		}
	};

	const getStatusColor = (status) => {
		return status === "SUCCESS" ? colors.success : colors.danger;
	};

	const getStatusIcon = (status) => {
		return status === "SUCCESS" ? CheckCircleIcon : CancelIcon;
	};

	if (isLoading && loginHistory.length === 0) {
		return (
			<div className='min-h-screen flex items-center justify-center' style={{ backgroundColor: colors.bgDark }}>
				<CircularProgress size={64} style={{ color: colors.primary }} />
			</div>
		);
	}

	return (
		<div className='min-h-screen flex items-center justify-center relative overflow-hidden p-4' style={{ backgroundColor: colors.bgDark }}>
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				className='max-w-5xl w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden relative z-10'
			>
				{/* Header */}
				<div className='p-6' style={{ backgroundColor: colors.primary }}>
					<div className='flex items-center gap-4'>
						<button
							onClick={() => navigate("/profile")}
							className='text-white p-2 rounded-lg transition-colors'
							onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'}
							onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
						>
							<ArrowBackIcon style={{ fontSize: 24 }} />
						</button>
						<div className='flex items-center gap-3'>
							<HistoryIcon style={{ fontSize: 32, color: 'white' }} />
							<h2 className='text-3xl font-bold text-white'>Login History</h2>
						</div>
					</div>
				</div>

				<div className='p-8'>
					{/* Info text */}
					<p className='text-gray-300 mb-6'>
						View your recent login activity. If you notice any suspicious activity, change your password immediately.
					</p>

					{/* History table */}
					{loginHistory.length === 0 ? (
						<div className='text-center py-12'>
							<p className='text-gray-400 text-lg'>No login history found</p>
						</div>
					) : (
						<>
							<div className='overflow-x-auto'>
								<table className='w-full'>
									<thead>
										<tr style={{ borderBottom: `1px solid ${colors.border}` }}>
											<th className='text-left py-3 px-4 text-gray-300 font-semibold'>Status</th>
											<th className='text-left py-3 px-4 text-gray-300 font-semibold'>Date & Time</th>
											<th className='text-left py-3 px-4 text-gray-300 font-semibold'>Location</th>
											<th className='text-left py-3 px-4 text-gray-300 font-semibold'>Device</th>
											<th className='text-left py-3 px-4 text-gray-300 font-semibold'>IP Address</th>
										</tr>
									</thead>
									<tbody>
										{loginHistory.map((log) => {
											const StatusIcon = getStatusIcon(log.status);
											return (
												<motion.tr
													key={log._id}
													initial={{ opacity: 0 }}
													animate={{ opacity: 1 }}
													className='transition-colors'
													style={{ borderBottom: `1px solid ${colors.border}` }}
													onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(55, 65, 81, 0.3)'}
													onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
												>
													<td className='py-4 px-4'>
														<div className='flex items-center gap-2'>
															<StatusIcon style={{ fontSize: 20, color: getStatusColor(log.status) }} />
															<span className='font-medium' style={{ color: getStatusColor(log.status) }}>{log.status}</span>
														</div>
													</td>
													<td className='py-4 px-4 text-gray-300'>
														<div className='flex items-center gap-2'>
															<AccessTimeIcon style={{ fontSize: 16, color: colors.gray400 }} />
															{formatDate(log.createdAt)}
														</div>
													</td>
													<td className='py-4 px-4 text-gray-300'>
														{log.details?.location ? (
															<div className='flex items-center gap-2'>
																<LocationOnIcon style={{ fontSize: 16, color: colors.gray400 }} />
																{log.details.location}
															</div>
														) : (
															<span className='text-gray-500'>Unknown</span>
														)}
													</td>
													<td className='py-4 px-4 text-gray-300'>
														<div className='text-sm'>
															{log.details?.device && <div>{log.details.device}</div>}
															{log.details?.browser && <div className='text-gray-500'>{log.details.browser}</div>}
															{!log.details?.device && !log.details?.browser && (
																<span className='text-gray-500'>Unknown</span>
															)}
														</div>
													</td>
													<td className='py-4 px-4 text-gray-400 text-sm'>{log.ipAddress || "N/A"}</td>
												</motion.tr>
											);
										})}
									</tbody>
								</table>
							</div>

							{/* Pagination */}
							{totalPages > 1 && (
								<div className='mt-6 flex items-center justify-center gap-2'>
									<motion.button
										whileHover={{ scale: 1.05 }}
										whileTap={{ scale: 0.95 }}
										onClick={() => handlePageChange(currentPage - 1)}
										disabled={currentPage === 1}
										className='p-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
									>
										<ChevronLeftIcon style={{ fontSize: 20 }} />
									</motion.button>

									<div className='flex gap-2'>
										{[...Array(totalPages)].map((_, index) => {
											const page = index + 1;
											// Show first page, last page, current page, and pages around current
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
														className={`px-4 py-2 rounded-lg font-semibold transition-colors`}
														style={{
															backgroundColor: page === currentPage ? colors.primary : colors.gray700,
															color: page === currentPage ? 'white' : colors.gray300
														}}
														onMouseEnter={(e) => {
															if (page !== currentPage) e.currentTarget.style.backgroundColor = colors.gray600;
														}}
														onMouseLeave={(e) => {
															if (page !== currentPage) e.currentTarget.style.backgroundColor = colors.gray700;
														}}
													>
														{page}
													</motion.button>
												);
											} else if (page === currentPage - 2 || page === currentPage + 2) {
												return (
													<span key={page} className='px-2 py-2 text-gray-500'>
														...
													</span>
												);
											}
											return null;
										})}
									</div>

									<motion.button
										whileHover={{ scale: 1.05 }}
										whileTap={{ scale: 0.95 }}
										onClick={() => handlePageChange(currentPage + 1)}
										disabled={currentPage === totalPages}
										className='p-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
									>
										<ChevronRightIcon style={{ fontSize: 20 }} />
									</motion.button>
								</div>
							)}
						</>
					)}

					{/* Security tip */}
					<div className='mt-8 p-4 rounded-lg' style={{ backgroundColor: `${colors.warning}33`, border: `1px solid ${colors.warning}` }}>
						<p className='text-sm' style={{ color: colors.warning }}>
							⚠️ <strong>Security Alert:</strong> If you see any failed login attempts or unrecognized successful
							logins, change your password immediately and enable two-factor authentication.
						</p>
					</div>
				</div>
			</motion.div>
		</div>
	);
};

export default LoginHistoryPage;
