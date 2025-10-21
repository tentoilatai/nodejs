import { useState, useRef } from "react";
import { motion } from "framer-motion";
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import PersonIcon from '@mui/icons-material/Person';
import CloseIcon from '@mui/icons-material/Close';
import toast from "react-hot-toast";
import colors from "../styles/colors";

const AvatarUpload = ({ currentAvatar, onAvatarChange }) => {
	const [preview, setPreview] = useState(currentAvatar || null);
	const [isLoading, setIsLoading] = useState(false);
	const fileInputRef = useRef(null);

	const MAX_SIZE_MB = 2;
	const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

	// Convert file to base64
	const fileToBase64 = (file) => {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.onload = () => resolve(reader.result);
			reader.onerror = (error) => reject(error);
			reader.readAsDataURL(file);
		});
	};

	// Get base64 image size
	const getBase64Size = (base64String) => {
		const stringLength = base64String.length;
		const sizeInBytes = 4 * Math.ceil(stringLength / 3) * 0.5624896334383812;
		return sizeInBytes;
	};

	// Handle file selection
	const handleFileChange = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;

		// Check file type
		const validTypes = ["image/png", "image/jpeg", "image/jpg", "image/gif", "image/webp"];
		if (!validTypes.includes(file.type)) {
			toast.error("Only PNG, JPG, JPEG, GIF, and WEBP images are allowed");
			return;
		}

		// Check file size before conversion
		if (file.size > MAX_SIZE_BYTES) {
			toast.error(`Image size must be less than ${MAX_SIZE_MB}MB`);
			return;
		}

		setIsLoading(true);

		try {
			// Convert to base64
			const base64 = await fileToBase64(file);

			// Validate base64 size
			const base64Size = getBase64Size(base64);
			if (base64Size > MAX_SIZE_BYTES) {
				toast.error(`Base64 image size exceeds ${MAX_SIZE_MB}MB. Try a smaller image.`);
				setIsLoading(false);
				return;
			}

			// Update preview
			setPreview(base64);

			// Call parent callback
			if (onAvatarChange) {
				onAvatarChange(base64);
			}

			toast.success("Image uploaded successfully");
		} catch (error) {
			console.error("Error converting image:", error);
			toast.error("Failed to process image");
		} finally {
			setIsLoading(false);
		}
	};

	// Handle remove avatar
	const handleRemove = () => {
		setPreview(null);
		if (onAvatarChange) {
			onAvatarChange(null);
		}
		if (fileInputRef.current) {
			fileInputRef.current.value = "";
		}
	};

	// Trigger file input
	const handleClick = () => {
		fileInputRef.current?.click();
	};

	return (
		<div className='flex flex-col items-center gap-4'>
			<div className='relative'>
				<motion.div
					className='w-32 h-32 rounded-full overflow-hidden border-4 border-gray-700 bg-gray-800 flex items-center justify-center cursor-pointer group'
					whileHover={{ scale: 1.05 }}
					whileTap={{ scale: 0.95 }}
					onClick={handleClick}
				>
					{preview ? (
						<img src={preview} alt='Avatar' className='w-full h-full object-cover' />
					) : (
						<PersonIcon style={{ fontSize: 64, color: colors.gray400 }} />
					)}

					{/* Hover overlay */}
					<div className='absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity'>
						{isLoading ? (
							<div className='animate-spin rounded-full h-8 w-8 border-b-2 border-white'></div>
						) : (
							<PhotoCameraIcon style={{ fontSize: 32, color: 'white' }} />
						)}
					</div>
				</motion.div>

				{/* Remove button */}
				{preview && (
					<motion.button
						initial={{ opacity: 0, scale: 0 }}
						animate={{ opacity: 1, scale: 1 }}
						className='absolute -top-2 -right-2 text-white rounded-full p-2 shadow-lg'
						style={{ backgroundColor: colors.danger }}
						onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#c82333'}
						onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.danger}
						onClick={handleRemove}
						type='button'
					>
						<CloseIcon style={{ fontSize: 16 }} />
					</motion.button>
				)}
			</div>

			{/* Hidden file input */}
			<input
				ref={fileInputRef}
				type='file'
				accept='image/png,image/jpeg,image/jpg,image/gif,image/webp'
				onChange={handleFileChange}
				className='hidden'
			/>

			{/* Upload instructions */}
			<div className='text-center text-sm text-gray-400'>
				<p>Click to upload avatar</p>
				<p className='text-xs'>PNG, JPG, GIF, WEBP (Max {MAX_SIZE_MB}MB)</p>
			</div>
		</div>
	);
};

export default AvatarUpload;
