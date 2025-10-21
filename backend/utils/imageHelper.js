// Validate base64 image
export const isValidBase64Image = (base64String) => {
	if (!base64String) return false;

	// Check if it's a valid data URL
	const dataUrlPattern = /^data:image\/(png|jpg|jpeg|gif|webp);base64,/;
	return dataUrlPattern.test(base64String);
};

// Get image size from base64 (in bytes)
export const getBase64ImageSize = (base64String) => {
	if (!base64String) return 0;

	// Remove data URL prefix
	const base64Data = base64String.split(",")[1] || base64String;

	// Calculate size
	const padding = base64Data.endsWith("==") ? 2 : base64Data.endsWith("=") ? 1 : 0;
	return (base64Data.length * 3) / 4 - padding;
};

// Validate image size (max 2MB)
export const validateImageSize = (base64String, maxSizeInMB = 2) => {
	const sizeInBytes = getBase64ImageSize(base64String);
	const maxSizeInBytes = maxSizeInMB * 1024 * 1024;

	return {
		isValid: sizeInBytes <= maxSizeInBytes,
		size: sizeInBytes,
		maxSize: maxSizeInBytes,
		sizeInMB: (sizeInBytes / (1024 * 1024)).toFixed(2),
	};
};

// Convert file to base64 (for frontend)
export const fileToBase64 = (file) => {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.readAsDataURL(file);
		reader.onload = () => resolve(reader.result);
		reader.onerror = (error) => reject(error);
	});
};

// Compress base64 image (basic compression)
export const compressBase64Image = async (base64String, maxWidth = 800, maxHeight = 800, quality = 0.8) => {
	return new Promise((resolve, reject) => {
		const img = new Image();
		img.src = base64String;

		img.onload = () => {
			const canvas = document.createElement("canvas");
			let width = img.width;
			let height = img.height;

			// Calculate new dimensions
			if (width > height) {
				if (width > maxWidth) {
					height *= maxWidth / width;
					width = maxWidth;
				}
			} else {
				if (height > maxHeight) {
					width *= maxHeight / height;
					height = maxHeight;
				}
			}

			canvas.width = width;
			canvas.height = height;

			const ctx = canvas.getContext("2d");
			ctx.drawImage(img, 0, 0, width, height);

			// Get compressed base64
			const compressedBase64 = canvas.toDataURL("image/jpeg", quality);
			resolve(compressedBase64);
		};

		img.onerror = (error) => reject(error);
	});
};

// Get image info from base64
export const getImageInfo = (base64String) => {
	if (!base64String) return null;

	const matches = base64String.match(/^data:image\/([a-zA-Z]*);base64,/);

	return {
		format: matches ? matches[1] : "unknown",
		size: getBase64ImageSize(base64String),
		sizeInMB: (getBase64ImageSize(base64String) / (1024 * 1024)).toFixed(2),
		isValid: isValidBase64Image(base64String),
	};
};
