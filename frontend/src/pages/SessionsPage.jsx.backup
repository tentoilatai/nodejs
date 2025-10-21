import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useProfileStore } from "../store/profileStore";
import { useNavigate } from "react-router-dom";
import { Monitor, Smartphone, Tablet, MapPin, Clock, LogOut, AlertTriangle, ArrowLeft } from "lucide-react";
import { formatDate } from "../utils/date";

const SessionsPage = () => {
	const { sessions, getSessions, logoutSession, logoutAllSessions, isLoading } = useProfileStore();
	const navigate = useNavigate();
	const [showLogoutAllModal, setShowLogoutAllModal] = useState(false);

	useEffect(() => {
		getSessions();
	}, [getSessions]);

	const handleLogoutSession = async (sessionId) => {
		try {
			await logoutSession(sessionId);
		} catch (error) {
			console.error("Error logging out session:", error);
		}
	};

	const handleLogoutAll = async () => {
		try {
			await logoutAllSessions();
			setShowLogoutAllModal(false);
		} catch (error) {
			console.error("Error logging out all sessions:", error);
		}
	};

	const getDeviceIcon = (device) => {
		if (!device) return Monitor;
		const deviceLower = device.toLowerCase();
		if (deviceLower.includes("mobile") || deviceLower.includes("phone")) return Smartphone;
		if (deviceLower.includes("tablet") || deviceLower.includes("ipad")) return Tablet;
		return Monitor;
	};

	if (isLoading) {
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
				className='max-w-4xl w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden relative z-10'
			>
				{/* Header */}
				<div className='bg-gradient-to-r from-green-500 to-emerald-600 p-6'>
					<div className='flex items-center justify-between'>
						<div className='flex items-center gap-4'>
							<button
								onClick={() => navigate("/profile")}
								className='text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors'
							>
								<ArrowLeft className='w-6 h-6' />
							</button>
							<h2 className='text-3xl font-bold text-white'>Active Sessions</h2>
						</div>
						{sessions.length > 1 && (
							<motion.button
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
								onClick={() => setShowLogoutAllModal(true)}
								className='px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors'
							>
								Logout All
							</motion.button>
						)}
					</div>
				</div>

				<div className='p-8'>
					{/* Info text */}
					<p className='text-gray-300 mb-6'>
						These are all the devices where you're currently logged in. Remove any sessions that you don't recognize.
					</p>

					{/* Sessions list */}
					{sessions.length === 0 ? (
						<div className='text-center py-12'>
							<p className='text-gray-400 text-lg'>No active sessions found</p>
						</div>
					) : (
						<div className='space-y-4'>
							{sessions.map((session) => {
								const DeviceIcon = getDeviceIcon(session.device);
								const isCurrent = session.isCurrent;

								return (
									<motion.div
										key={session._id}
										initial={{ opacity: 0, y: 10 }}
										animate={{ opacity: 1, y: 0 }}
										className={`p-6 rounded-lg border ${
											isCurrent
												? "bg-green-500 bg-opacity-10 border-green-500"
												: "bg-gray-700 bg-opacity-50 border-gray-600"
										}`}
									>
										<div className='flex items-start justify-between gap-4'>
											<div className='flex-1'>
												<div className='flex items-center gap-3 mb-3'>
													<DeviceIcon className='w-6 h-6 text-green-500' />
													<div>
														<h3 className='text-white font-semibold text-lg'>
															{session.device || "Unknown Device"}
															{isCurrent && (
																<span className='ml-2 px-2 py-1 bg-green-500 text-white text-xs rounded-full'>
																	Current Session
																</span>
															)}
														</h3>
														<p className='text-gray-400 text-sm'>
															{session.browser || "Unknown Browser"} • {session.OS || "Unknown OS"}
														</p>
													</div>
												</div>

												<div className='space-y-2 text-sm'>
													{session.location && (
														<div className='flex items-center gap-2 text-gray-300'>
															<MapPin className='w-4 h-4 text-gray-400' />
															<span>
																{session.location.city}, {session.location.country}
															</span>
														</div>
													)}

													<div className='flex items-center gap-2 text-gray-300'>
														<Clock className='w-4 h-4 text-gray-400' />
														<span>Last activity: {formatDate(session.lastActivity)}</span>
													</div>

													{session.ipAddress && (
														<div className='text-gray-400'>IP: {session.ipAddress}</div>
													)}
												</div>
											</div>

											{!isCurrent && (
												<motion.button
													whileHover={{ scale: 1.05 }}
													whileTap={{ scale: 0.95 }}
													onClick={() => handleLogoutSession(session._id)}
													className='px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors flex items-center gap-2'
												>
													<LogOut className='w-4 h-4' />
													Logout
												</motion.button>
											)}
										</div>
									</motion.div>
								);
							})}
						</div>
					)}

					{/* Security tip */}
					<div className='mt-8 p-4 bg-blue-500 bg-opacity-20 border border-blue-500 rounded-lg'>
						<p className='text-blue-300 text-sm'>
							💡 <strong>Security Tip:</strong> If you see any sessions you don't recognize, logout from them
							immediately and change your password.
						</p>
					</div>
				</div>
			</motion.div>

			{/* Logout All Confirmation Modal */}
			{showLogoutAllModal && (
				<div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50'>
					<motion.div
						initial={{ opacity: 0, scale: 0.95 }}
						animate={{ opacity: 1, scale: 1 }}
						className='bg-gray-800 rounded-2xl shadow-xl max-w-md w-full p-6'
					>
						<div className='flex items-center gap-3 mb-4'>
							<AlertTriangle className='w-6 h-6 text-yellow-500' />
							<h3 className='text-xl font-bold text-white'>Logout All Sessions?</h3>
						</div>
						<p className='text-gray-300 mb-6'>
							This will log you out from all devices except the current one. You'll need to log in again on those
							devices.
						</p>
						<div className='flex gap-3'>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								onClick={handleLogoutAll}
								className='flex-1 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors'
							>
								Yes, Logout All
							</motion.button>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								onClick={() => setShowLogoutAllModal(false)}
								className='px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg transition-colors'
							>
								Cancel
							</motion.button>
						</div>
					</motion.div>
				</div>
			)}
		</div>
	);
};

export default SessionsPage;
