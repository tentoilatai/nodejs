import { useState } from "react";
import { motion } from "framer-motion";
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import { Link } from "react-router-dom";
import Input from "../components/Input";
import { useAuthStore } from "../store/authStore";
import colors from "../styles/colors";

const LoginPage = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const { login, isLoading, error } = useAuthStore();

	const handleLogin = async (e) => {
		e.preventDefault();
		await login(email, password);
	};

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
			className='max-w-md w-full rounded-2xl shadow-2xl overflow-hidden'
			style={{ backgroundColor: colors.bgCard, border: `1px solid ${colors.border}` }}
		>
			<div className='p-8'>
				<h2 className='text-3xl font-bold mb-6 text-center' style={{ color: colors.primary }}>
					Welcome Back
				</h2>

				<form onSubmit={handleLogin}>
					<Input
						icon={EmailIcon}
						type='email'
						placeholder='Email Address'
						value={email}
						onChange={(e) => setEmail(e.target.value)}
					/>

					<Input
						icon={LockIcon}
						type='password'
						placeholder='Password'
						value={password}
						onChange={(e) => setPassword(e.target.value)}
					/>

					<div className='flex items-center mb-6'>
						<Link to='/forgot-password' className='text-sm hover:underline' style={{ color: colors.primary }}>
							Forgot password?
						</Link>
					</div>
					{error && <p className='font-semibold mb-2' style={{ color: colors.danger }}>{error}</p>}

					<motion.button
						whileHover={{ scale: 1.02 }}
						whileTap={{ scale: 0.98 }}
						className='w-full py-3 px-4 font-bold rounded-lg shadow-lg transition duration-200'
						style={{ backgroundColor: colors.primary, color: colors.textLight }}
						type='submit'
						disabled={isLoading}
					>
						{isLoading ? (
							<div className='flex items-center justify-center gap-2'>
								<div className='w-5 h-5 border-2 border-t-transparent rounded-full animate-spin' style={{ borderColor: colors.textLight }}></div>
								<span>Logging in...</span>
							</div>
						) : "Login"}
					</motion.button>
				</form>
			</div>
			<div className='px-8 py-4 flex justify-center' style={{ backgroundColor: colors.gray100, borderTop: `1px solid ${colors.border}` }}>
				<p className='text-sm' style={{ color: colors.textSecondary }}>
					Don't have an account?{" "}
					<Link to='/signup' className='hover:underline font-semibold' style={{ color: colors.primary }}>
						Sign up
					</Link>
				</p>
			</div>
		</motion.div>
	);
};
export default LoginPage;
