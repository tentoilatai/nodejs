import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import CloseIcon from '@mui/icons-material/Close';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import toast from "react-hot-toast";
import axios from "axios";
import colors from "../styles/colors";
import PasswordStrengthMeter from "./PasswordStrengthMeter";

const API_URL = import.meta.env.MODE === "development" ? "http://localhost:5000/api" : "/api";

const AddUserModal = ({ onClose, onSuccess }) => {
	const [isLoading, setIsLoading] = useState(false);
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		password: "",
		confirmPassword: "",
		role: "user",
	});

	const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		
		if (formData.password !== formData.confirmPassword) {
			toast.error("Passwords do not match");
			return;
		}
		
		if (formData.password.length < 6) {
			toast.error("Password must be at least 6 characters");
			return;
		}

		setIsLoading(true);
		try {
			await axios.post(`${API_URL}/admin/users/create`, {
				name: formData.name,
				email: formData.email,
				password: formData.password,
				role: formData.role,
			}, { withCredentials: true });
			
			toast.success("User created successfully");
			onSuccess();
			onClose();
		} catch (error) {
			toast.error(error.response?.data?.message || "Error creating user");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<AnimatePresence>
			<div className='fixed inset-0 z-50 flex items-center justify-center p-4' style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
				<motion.div
					initial={{ opacity: 0, scale: 0.95 }}
					animate={{ opacity: 1, scale: 1 }}
					exit={{ opacity: 0, scale: 0.95 }}
					className='rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto'
					style={{ backgroundColor: colors.bgCard }}
				>
					<div className='flex items-center justify-between p-6' style={{ borderBottom: `1px solid ${colors.border}` }}>
						<div className='flex items-center gap-2'>
							<PersonAddIcon style={{ color: colors.primary }} />
							<h3 className='text-2xl font-bold' style={{ color: colors.textPrimary }}>Add New User</h3>
						</div>
						<button 
							onClick={onClose} 
							className='transition-colors p-1 rounded-full hover:bg-gray-100'
							style={{ color: colors.gray600 }}
							disabled={isLoading}
						>
							<CloseIcon />
						</button>
					</div>

					<form onSubmit={handleSubmit} className='p-6 space-y-4'>
						<div>
							<label className='block text-sm font-medium mb-2' style={{ color: colors.textPrimary }}>
								<PersonIcon style={{ fontSize: 18, marginRight: 4, verticalAlign: 'middle' }} />
								Full Name
							</label>
							<input
								type='text'
								name='name'
								value={formData.name}
								onChange={handleChange}
								required
								className='w-full px-4 py-2 rounded border focus:outline-none focus:ring-2 transition'
								style={{ 
									borderColor: colors.border,
									color: colors.textPrimary,
									focusRingColor: colors.primary 
								}}
								placeholder='Enter full name'
							/>
						</div>

						<div>
							<label className='block text-sm font-medium mb-2' style={{ color: colors.textPrimary }}>
								<EmailIcon style={{ fontSize: 18, marginRight: 4, verticalAlign: 'middle' }} />
								Email Address
							</label>
							<input
								type='email'
								name='email'
								value={formData.email}
								onChange={handleChange}
								required
								className='w-full px-4 py-2 rounded border focus:outline-none focus:ring-2 transition'
								style={{ 
									borderColor: colors.border,
									color: colors.textPrimary 
								}}
								placeholder='Enter email address'
							/>
						</div>

						<div>
							<label className='block text-sm font-medium mb-2' style={{ color: colors.textPrimary }}>
								<LockIcon style={{ fontSize: 18, marginRight: 4, verticalAlign: 'middle' }} />
								Password
							</label>
							<input
								type='password'
								name='password'
								value={formData.password}
								onChange={handleChange}
								required
								className='w-full px-4 py-2 rounded border focus:outline-none focus:ring-2 transition'
								style={{ 
									borderColor: colors.border,
									color: colors.textPrimary 
								}}
								placeholder='Enter password (min 6 characters)'
							/>
							<PasswordStrengthMeter password={formData.password} />
						</div>

						<div>
							<label className='block text-sm font-medium mb-2' style={{ color: colors.textPrimary }}>
								<LockIcon style={{ fontSize: 18, marginRight: 4, verticalAlign: 'middle' }} />
								Confirm Password
							</label>
							<input
								type='password'
								name='confirmPassword'
								value={formData.confirmPassword}
								onChange={handleChange}
								required
								className='w-full px-4 py-2 rounded border focus:outline-none focus:ring-2 transition'
								style={{ 
									borderColor: colors.border,
									color: colors.textPrimary 
								}}
								placeholder='Confirm password'
							/>
							{formData.confirmPassword && formData.password !== formData.confirmPassword && (
								<p className='text-sm mt-1' style={{ color: colors.danger }}>Passwords do not match</p>
							)}
						</div>

						<div>
							<label className='block text-sm font-medium mb-2' style={{ color: colors.textPrimary }}>
								Role
							</label>
							<select
								name='role'
								value={formData.role}
								onChange={handleChange}
								className='w-full px-4 py-2 rounded border focus:outline-none focus:ring-2 transition'
								style={{ 
									borderColor: colors.border,
									color: colors.textPrimary 
								}}
							>
								<option value='user'>User</option>
								<option value='admin'>Admin</option>
								<option value='superadmin'>Super Admin</option>
							</select>
						</div>

						<div className='flex gap-3 pt-4'>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								type='submit'
								disabled={isLoading || formData.password !== formData.confirmPassword || formData.password.length < 6}
								className='flex-1 py-3 px-4 text-white font-semibold rounded shadow hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed'
								style={{ backgroundColor: colors.primary }}
							>
								{isLoading ? "Creating..." : "Create User"}
							</motion.button>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								type='button'
								onClick={onClose}
								disabled={isLoading}
								className='px-6 py-3 font-semibold rounded shadow transition'
								style={{ 
									backgroundColor: colors.gray200,
									color: colors.textPrimary 
								}}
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

export default AddUserModal;
