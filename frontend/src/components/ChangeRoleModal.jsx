import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CloseIcon from '@mui/icons-material/Close';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import WarningIcon from '@mui/icons-material/Warning';
import { useAdminStore } from "../store/adminStore";
import colors from "../styles/colors";

const ChangeRoleModal = ({ user, onClose, onSuccess }) => {
	const { changeUserRole, isLoading } = useAdminStore();
	const [selectedRole, setSelectedRole] = useState(user.role);

	const roles = [
		{ value: "user", label: "User", color: "blue", description: "Regular user with basic permissions" },
		{ value: "admin", label: "Admin", color: "purple", description: "Administrator with elevated permissions" },
		{ value: "superadmin", label: "Super Admin", color: "red", description: "Full system access" },
	];

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (selectedRole === user.role) {
			onClose();
			return;
		}
		try {
			await changeUserRole(user._id, selectedRole);
			onSuccess();
			onClose();
		} catch (error) {
			console.error("Error changing user role:", error);
		}
	};

	const getRoleColor = (role) => {
		switch (role) {
			case "superadmin":
				return "border-red-500 bg-red-900/20";
			case "admin":
				return "border-purple-500 bg-purple-900/20";
			default:
				return "border-blue-500 bg-blue-900/20";
		}
	};

	return (
		<AnimatePresence>
			<div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50'>
				<motion.div
					initial={{ opacity: 0, scale: 0.95 }}
					animate={{ opacity: 1, scale: 1 }}
					exit={{ opacity: 0, scale: 0.95 }}
					className='bg-gray-800 rounded-2xl shadow-xl max-w-md w-full'
				>
					<div className='flex items-center justify-between p-6 border-b border-gray-700'>
						<h3 className='text-2xl font-bold text-white'>Change User Role</h3>
						<button onClick={onClose} className='text-gray-400 hover:text-white transition-colors' disabled={isLoading}>
							<CloseIcon style={{ fontSize: 24 }} />
						</button>
					</div>

					<form onSubmit={handleSubmit} className='p-6 space-y-6'>
						<div className='p-4 bg-gray-900/50 rounded-lg'>
							<p className='text-gray-300 text-sm mb-1'>User</p>
							<p className='text-white font-semibold'>{user.name}</p>
							<p className='text-gray-400 text-sm'>{user.email}</p>
						</div>

						<div className='flex items-start gap-3 p-4 rounded-lg' style={{ backgroundColor: `${colors.warning}33`, border: `1px solid ${colors.warning}` }}>
							<WarningIcon style={{ fontSize: 20, color: colors.warning, flexShrink: 0, marginTop: 2 }} />
							<div className='text-sm' style={{ color: '#856404' }}>
								<p className='font-semibold mb-1'>Important</p>
								<p>Changing user roles will affect their access permissions immediately.</p>
							</div>
						</div>

						<div className='space-y-4'>
							<label className='block text-sm font-medium text-gray-300 mb-2'>
								Select New Role <span className='text-red-500'>*</span>
							</label>
							{roles.map((role) => (
								<label
									key={role.value}
									className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
										selectedRole === role.value
											? getRoleColor(role.value)
											: "border-gray-700 bg-gray-900/30 hover:border-gray-600"
									}`}
								>
									<input
										type='radio'
										name='role'
										value={role.value}
										checked={selectedRole === role.value}
										onChange={(e) => setSelectedRole(e.target.value)}
										className='mt-1'
									/>
									<div className='flex-1'>
										<div className='flex items-center gap-2'>
											<AdminPanelSettingsIcon style={{ fontSize: 16 }} />
											<span className='font-semibold text-white'>{role.label}</span>
											{user.role === role.value && (
												<span className='text-xs px-2 py-0.5 bg-gray-700 text-gray-300 rounded'>
													Current
												</span>
											)}
										</div>
										<p className='text-sm text-gray-400 mt-1'>{role.description}</p>
									</div>
								</label>
							))}
						</div>

						<div className='flex gap-3'>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								type='submit'
								disabled={isLoading || selectedRole === user.role}
								className='flex-1 py-3 px-4 text-white font-bold rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
								style={{ backgroundColor: '#6f42c1' }}
								onMouseEnter={(e) => !isLoading && selectedRole !== user.role && (e.currentTarget.style.backgroundColor = '#5a32a3')}
								onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#6f42c1'}
							>
								{isLoading ? "Updating..." : "Update Role"}
							</motion.button>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								type='button'
								onClick={onClose}
								disabled={isLoading}
								className='px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg transition duration-200'
							>
								Cancel
							</motion.button>
						</div>
					</form>
				</motion.div>
			</div>
		</AnimatePresence>
	);
};

export default ChangeRoleModal;
