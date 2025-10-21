import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useProfileStore } from "../store/profileStore";
import { useNavigate } from "react-router-dom";
import ComputerIcon from '@mui/icons-material/Computer';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import TabletIcon from '@mui/icons-material/Tablet';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LogoutIcon from '@mui/icons-material/Logout';
import WarningIcon from '@mui/icons-material/Warning';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CircularProgress from '@mui/material/CircularProgress';
import { formatDate } from "../utils/date";
import colors from "../styles/colors";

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
		if (!device) return ComputerIcon;
		const deviceLower = device.toLowerCase();
		if (deviceLower.includes("mobile") || deviceLower.includes("phone")) return SmartphoneIcon;
		if (deviceLower.includes("tablet") || deviceLower.includes("ipad")) return TabletIcon;
		return ComputerIcon;
	};

	if (isLoading) {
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
				className='max-w-4xl w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden relative z-10'
			>
				{/* Header */}
				<div className='p-6' style={{ backgroundColor: colors.primary }}>
					<div className='flex items-center justify-between'>
						<div className='flex items-center gap-4'>
							<button
								onClick={() => navigate("/profile")}
								className='text-white p-2 rounded-lg transition-colors'
								style={{ '&:hover': { backgroundColor: 'rgba(255,255,255,0.2)' } }}
								onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'}
								onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
							>
								<ArrowBackIcon style={{ fontSize: 24 }} />
							</button>
							<h2 className='text-3xl font-bold text-white'>Active Sessions</h2>
						</div>
						{sessions.length > 1 && (
							<motion.button
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
								onClick={() => setShowLogoutAllModal(true)}
								className='px-4 py-2 text-white font-semibold rounded-lg transition-colors'
								style={{ backgroundColor: colors.danger }}
								onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#c82333'}
								onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.danger}
							>
								Logout All
							</motion.button>
						)}
					</div>
				</div>

				<div className='p-8'>
					<p className='text-gray-300 mb-6'>
						These are all the devices where you're currently logged in. Remove any sessions that you don't recognize.
					</p>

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
										className='p-6 rounded-lg border'
										style={{
											backgroundColor: isCurrent ? `${colors.primary}20` : 'rgba(55, 65, 81, 0.5)',
											borderColor: isCurrent ? colors.primary : colors.border
										}}
									>
										<div className='flex items-start justify-between gap-4'>
											<div className='flex-1'>
												<div className='flex items-center gap-3 mb-3'>
													<DeviceIcon style={{ fontSize: 24, color: colors.primary }} />
													<div>
														<h3 className='text-white font-semibold text-lg'>
															{session.device || "Unknown Device"}
															{isCurrent && (
																<span className='ml-2 px-2 py-1 text-white text-xs rounded-full' style={{ backgroundColor: colors.success }}>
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
															<LocationOnIcon style={{ fontSize: 16, color: colors.gray400 }} />
															<span>
																{session.location.city}, {session.location.country}
															</span>
														</div>
													)}

													<div className='flex items-center gap-2 text-gray-300'>
														<AccessTimeIcon style={{ fontSize: 16, color: colors.gray400 }} />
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
													className='px-4 py-2 text-white font-semibold rounded-lg transition-colors flex items-center gap-2'
													style={{ backgroundColor: colors.danger }}
													onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#c82333'}
													onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.danger}
												>
													<LogoutIcon style={{ fontSize: 16 }} />
													Logout
												</motion.button>
											)}
										</div>
									</motion.div>
								);
							})}
						</div>
					)}

					<div className='mt-8 p-4 rounded-lg' style={{ backgroundColor: `${colors.info}33`, border: `1px solid ${colors.info}` }}>
						<p className='text-sm' style={{ color: colors.info }}>
							💡 <strong>Security Tip:</strong> If you see any sessions you don't recognize, logout from them
							immediately and change your password.
						</p>
					</div>
				</div>
			</motion.div>

			{showLogoutAllModal && (
				<div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50'>
					<motion.div
						initial={{ opacity: 0, scale: 0.95 }}
						animate={{ opacity: 1, scale: 1 }}
						className='bg-gray-800 rounded-2xl shadow-xl max-w-md w-full p-6'
					>
						<div className='flex items-center gap-3 mb-4'>
							<WarningIcon style={{ fontSize: 24, color: colors.warning }} />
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
								className='flex-1 py-3 text-white font-bold rounded-lg transition-colors'
								style={{ backgroundColor: colors.danger }}
								onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#c82333'}
								onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.danger}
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
