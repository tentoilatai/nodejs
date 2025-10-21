import colors from "../styles/colors";

const Input = ({ icon: Icon, ...props }) => {
	return (
		<div className='relative mb-6'>
			{Icon && (
				<div className='absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none'>
					<Icon style={{ fontSize: 20, color: colors.primary }} />
				</div>
			)}
			<input
				{...props}
				className={`w-full ${Icon ? 'pl-10' : 'pl-3'} pr-3 py-2 bg-gray-800 bg-opacity-50 rounded-lg border border-gray-700 text-white placeholder-gray-400 transition duration-200`}
				style={{
					'&:focus': {
						borderColor: colors.primary,
						outline: 'none',
						boxShadow: `0 0 0 2px ${colors.primary}33`
					}
				}}
				onFocus={(e) => {
					e.currentTarget.style.borderColor = colors.primary;
					e.currentTarget.style.boxShadow = `0 0 0 2px ${colors.primary}33`;
				}}
				onBlur={(e) => {
					e.currentTarget.style.borderColor = '';
					e.currentTarget.style.boxShadow = '';
				}}
			/>
		</div>
	);
};
export default Input;
