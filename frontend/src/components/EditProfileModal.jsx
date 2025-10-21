import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CloseIcon from '@mui/icons-material/Close';
import { useProfileStore } from "../store/profileStore";
import colors from "../styles/colors";
import AvatarUpload from "./AvatarUpload";
import Input from "./Input";

const EditProfileModal = ({ profile, onClose }) => {
	const { updateProfile, isLoading } = useProfileStore();
	const [formData, setFormData] = useState({
		name: profile.name || "",
		bio: profile.bio || "",
		avatar: profile.avatar || null,
	});

	const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const handleAvatarChange = (base64) => {
		setFormData({ ...formData, avatar: base64 });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			await updateProfile(formData);
			onClose();
		} catch (error) {
			console.error("Error updating profile:", error);
		}
	};

	return (
		<AnimatePresence>
			<div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50'>
				<motion.div
					initial={{ opacity: 0, scale: 0.95 }}
					animate={{ opacity: 1, scale: 1 }}
					exit={{ opacity: 0, scale: 0.95 }}
					className='bg-gray-800 rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto'
				>
					{/* Header */}
					<div className='flex items-center justify-between p-6 border-b border-gray-700'>
						<h3 className='text-2xl font-bold text-white'>Edit Profile</h3>
						<button
							onClick={onClose}
							className='text-gray-400 hover:text-white transition-colors'
							disabled={isLoading}
						>
							<X className='w-6 h-6' />
						</button>
					</div>

					{/* Form */}
					<form onSubmit={handleSubmit} className='p-6 space-y-6'>
						{/* Avatar Upload */}
						<div>
							<label className='block text-sm font-medium text-gray-300 mb-3'>Avatar</label>
							<AvatarUpload currentAvatar={formData.avatar} onAvatarChange={handleAvatarChange} />
						</div>

						{/* Name */}
						<Input
							icon={null}
							type='text'
							name='name'
							placeholder='Your name'
							value={formData.name}
							onChange={handleChange}
							required
						/>

						{/* Bio */}
						<div>
							<label className='block text-sm font-medium text-gray-300 mb-2'>Bio</label>
							<textarea
								name='bio'
								value={formData.bio}
								onChange={handleChange}
								placeholder='Tell us about yourself...'
								maxLength={500}
								rows={4}
								className='w-full px-4 py-3 bg-gray-900 bg-opacity-50 rounded-lg border border-gray-700 focus:border-green-500 focus:ring-2 focus:ring-green-500 text-white placeholder-gray-400 transition duration-200 resize-none'
							/>
							<p className='text-xs text-gray-400 mt-1'>{formData.bio.length}/500 characters</p>
						</div>

						{/* Buttons */}
						<div className='flex gap-3'>
							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								type='submit'
								disabled={isLoading}
								className='flex-1 py-3 px-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
							>
								{isLoading ? (
									<div className='flex items-center justify-center'>
										<div className='animate-spin rounded-full h-5 w-5 border-b-2 border-white'></div>
									</div>
								) : (
									"Save Changes"
								)}
							</motion.button>

							<motion.button
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								type='button'
								onClick={onClose}
								disabled={isLoading}
								className='px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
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

export default EditProfileModal;
