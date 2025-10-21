import { motion } from "framer-motion";
import Input from "../components/Input";
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import PersonIcon from '@mui/icons-material/Person';
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PasswordStrengthMeter from "../components/PasswordStrengthMeter";
import { useAuthStore } from "../store/authStore";
import colors from "../styles/colors";

const SignUpPage = () => {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const navigate = useNavigate();

	const { signup, error, isLoading } = useAuthStore();

	const handleSignUp = async (e) => {
		e.preventDefault();

		try {
			await signup(email, password, name);
			navigate("/verify-email");
		} catch (error) {
			console.log(error);
		}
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
					Create Account
				</h2>

				<form onSubmit={handleSignUp}>
					<Input
						icon={PersonIcon}
						type='text'
						placeholder='Full Name'
						value={name}
						onChange={(e) => setName(e.target.value)}
					/>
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
					{error && <p className='font-semibold mt-2' style={{ color: colors.danger }}>{error}</p>}
					<PasswordStrengthMeter password={password} />

					<motion.button
						className='mt-5 w-full py-3 px-4 font-bold rounded-lg shadow-lg transition duration-200'
						style={{ backgroundColor: colors.primary, color: colors.textLight }}
						whileHover={{ scale: 1.02 }}
						whileTap={{ scale: 0.98 }}
						type='submit'
						disabled={isLoading}
					>
						{isLoading ? (
							<div className='flex items-center justify-center gap-2'>
								<div className='w-5 h-5 border-2 border-t-transparent rounded-full animate-spin' style={{ borderColor: colors.textLight }}></div>
								<span>Creating account...</span>
							</div>
						) : "Sign Up"}
					</motion.button>
				</form>
			</div>
			<div className='px-8 py-4 flex justify-center' style={{ backgroundColor: colors.gray100, borderTop: `1px solid ${colors.border}` }}>
				<p className='text-sm' style={{ color: colors.textSecondary }}>
					Already have an account?{" "}
					<Link to={"/login"} className='hover:underline font-semibold' style={{ color: colors.primary }}>
						Login
					</Link>
				</p>
			</div>
		</motion.div>
	);
};
export default SignUpPage;
