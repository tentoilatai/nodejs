import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useProfileStore } from "../store/profileStore";
import { useNavigate } from "react-router-dom";
import { History, CheckCircle, XCircle, MapPin, Clock, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { formatDate } from "../utils/date";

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
		return status === "SUCCESS" ? "text-green-400" : "text-red-400";
	};

	const getStatusIcon = (status) => {
		return status === "SUCCESS" ? CheckCircle : XCircle;
	};

	if (isLoading && loginHistory.length === 0) {
		return (
			<div className='min-h-screen flex items-center justify-center'>
				<div className='animate-spin rounded-full h-16 w-16 border-b-2 border-green-500'></div>
			</div>
		);
	}

	return (
		<div className='min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900 flex items-center justify-center relative overflow-hidden p-4'>
			{/* Background decorations */}
			<div className='absolute inset-0 overflow-hidden'>
				<div className='absolute -top-40 -left-40 w-80 h-80 bg-green-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob'></div>
				<div className='absolute -bottom-40 -right-40 w-80 h-80 bg-emerald-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000'></div>
			</div>

			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				className='max-w-5xl w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden relative z-10'
			>
				{/* Header */}
				<div className='bg-gradient-to-r from-green-500 to-emerald-600 p-6'>
					<div className='flex items-center gap-4'>
						<button
							onClick={() => navigate("/profile")}
							className='text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors'
						>
							<ArrowLeft className='w-6 h-6' />
						</button>
						<div className='flex items-center gap-3'>
							<History className='w-8 h-8 text-white' />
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
										<tr className='border-b border-gray-700'>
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
													className='border-b border-gray-700 hover:bg-gray-700 hover:bg-opacity-30 transition-colors'
												>
													<td className='py-4 px-4'>
														<div className='flex items-center gap-2'>
															<StatusIcon className={`w-5 h-5 ${getStatusColor(log.status)}`} />
															<span className={`font-medium ${getStatusColor(log.status)}`}>{log.status}</span>
														</div>
													</td>
													<td className='py-4 px-4 text-gray-300'>
														<div className='flex items-center gap-2'>
															<Clock className='w-4 h-4 text-gray-400' />
															{formatDate(log.createdAt)}
														</div>
													</td>
													<td className='py-4 px-4 text-gray-300'>
														{log.details?.location ? (
															<div className='flex items-center gap-2'>
																<MapPin className='w-4 h-4 text-gray-400' />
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
										<ChevronLeft className='w-5 h-5' />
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
														className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
															page === currentPage
																? "bg-green-500 text-white"
																: "bg-gray-700 hover:bg-gray-600 text-gray-300"
														}`}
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
										<ChevronRight className='w-5 h-5' />
									</motion.button>
								</div>
							)}
						</>
					)}

					{/* Security tip */}
					<div className='mt-8 p-4 bg-yellow-500 bg-opacity-20 border border-yellow-500 rounded-lg'>
						<p className='text-yellow-300 text-sm'>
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
