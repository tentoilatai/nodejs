# 🎨 HƯỚNG DẪN CẢI THIỆN UI - BOOTSTRAP BLUE THEME

## ✅ Đã Hoàn Thành:

### 1. **Cài đặt Material Icons**
```bash
npm install @mui/icons-material @mui/material @emotion/react @emotion/styled
```

### 2. **File màu sắc mới**: `src/styles/colors.js`
- Primary: #007bff (Bootstrap Blue)
- Success: #28a745
- Danger: #dc3545
- Warning: #ffc107
- Info: #17a2b8
- Không dùng gradient

### 3. **Backend - Thêm API tạo user**
- ✅ `POST /api/admin/users/create`
- ✅ Controller: createUser() 
- ✅ Route đã thêm

### 4. **Component AddUserModal**
- ✅ Sử dụng Material Icons
- ✅ Màu Bootstrap Blue #007bff
- ✅ Form tạo user mới (name, email, password, role)

## 📝 CẦN SỬA TIẾP (COPY-PASTE):

### 1. **AdminUsersPage.jsx** - Thêm nút "Add User"

Thêm import ở đầu file:
```jsx
import AddIcon from '@mui/icons-material/Add';
import AddUserModal from "../components/AddUserModal";
import colors from "../styles/colors";
```

Thêm state:
```jsx
const [showAddModal, setShowAddModal] = useState(false);
```

Thêm nút Add User (sau search box, trước filter button):
```jsx
<motion.button
	whileHover={{ scale: 1.02 }}
	whileTap={{ scale: 0.98 }}
	onClick={() => setShowAddModal(true)}
	className='px-4 py-2 text-white font-semibold rounded shadow flex items-center gap-2'
	style={{ backgroundColor: colors.primary }}
>
	<AddIcon />
	Add User
</motion.button>
```

Thêm modal ở cuối component (trước `</AdminLayout>`):
```jsx
{showAddModal && (
	<AddUserModal
		onClose={() => setShowAddModal(false)}
		onSuccess={() => {
			setShowAddModal(false);
			fetchUsers();
		}}
	/>
)}
```

---

### 2. **Thay đổi tất cả icons sang Material Icons**

#### Import Material Icons thay cho lucide-react:
```jsx
// CŨ
import { User, Mail, Lock, Shield, ... } from "lucide-react";

// MỚI
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import ShieldIcon from '@mui/icons-material/Shield';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import DescriptionIcon from '@mui/icons-material/Description';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import BlockIcon from '@mui/icons-material/Block';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import HistoryIcon from '@mui/icons-material/History';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import VisibilityIcon from '@mui/icons-material/Visibility';
import WarningIcon from '@mui/icons-material/Warning';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import CloseIcon from '@mui/icons-material/Close';
import LogoutIcon from '@mui/icons-material/Logout';
import SettingsIcon from '@mui/icons-material/Settings';
```

#### Sử dụng:
```jsx
// CŨ
<User className='w-5 h-5' />

// MỚI  
<PersonIcon style={{ fontSize: 20 }} />
```

---

### 3. **Loại bỏ gradient colors**

#### Tìm và thay thế:
```jsx
// CŨ
className='bg-gradient-to-r from-green-500 to-emerald-600'
className='bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900'

// MỚI
style={{ backgroundColor: colors.primary }}
style={{ backgroundColor: colors.bgDark }}
```

---

### 4. **File cần refactor theo thứ tự ưu tiên:**

**HIGH PRIORITY:**
1. ✅ AddUserModal.jsx (đã tạo mới)
2. AdminLayout.jsx - Sidebar navigation
3. AdminUsersPage.jsx - Add user button
4. UserDetailPage.jsx - Action buttons
5. AdminDashboardPage.jsx - Stats cards

**MEDIUM PRIORITY:**
6. EditUserModal.jsx
7. BanUserModal.jsx
8. ChangeRoleModal.jsx
9. ResetPasswordModal.jsx
10. DeleteUserConfirmModal.jsx

**LOW PRIORITY:**
11. DashboardPage.jsx
12. ProfilePage.jsx
13. LoginPage.jsx
14. SignUpPage.jsx

---

### 5. **AdminLayout.jsx Example** (Full refactor)

```jsx
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuthStore } from "../store/authStore";
import colors from "../styles/colors";

// Material Icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import DescriptionIcon from '@mui/icons-material/Description';
import PersonIcon from '@mui/icons-material/Person';
import HomeIcon from '@mui/icons-material/Home';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const AdminLayout = ({ children }) => {
	const { user, logout } = useAuthStore();
	const location = useLocation();
	const navigate = useNavigate();
	const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	const menuItems = [
		{ path: "/admin/dashboard", icon: DashboardIcon, label: "Dashboard" },
		{ path: "/admin/users", icon: PeopleIcon, label: "Users" },
		{ path: "/admin/audit-logs", icon: DescriptionIcon, label: "Audit Logs" },
	];

	const isActive = (path) => {
		if (path === "/admin/dashboard") {
			return location.pathname === path;
		}
		return location.pathname.startsWith(path);
	};

	const handleLogout = () => {
		logout();
		navigate("/login");
	};

	return (
		<div className='flex h-screen w-screen overflow-hidden' style={{ backgroundColor: colors.gray100 }}>
			{/* Desktop Sidebar */}
			<motion.aside
				initial={false}
				animate={{ width: sidebarCollapsed ? 80 : 280 }}
				className='hidden lg:flex flex-col shadow-lg'
				style={{ backgroundColor: colors.bgCard, borderRight: \`1px solid \${colors.border}\` }}
			>
				{/* Header */}
				<div className='p-4 flex items-center justify-between' style={{ borderBottom: \`1px solid \${colors.border}\` }}>
					{!sidebarCollapsed && (
						<h1 className='text-xl font-bold' style={{ color: colors.primary }}>Admin Panel</h1>
					)}
					<button
						onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
						className='p-2 rounded-lg transition-colors'
						style={{ color: colors.gray600 }}
					>
						{sidebarCollapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
					</button>
				</div>

				{/* Menu Items */}
				<nav className='flex-1 p-4 space-y-2'>
					{menuItems.map((item) => (
						<Link key={item.path} to={item.path}>
							<motion.div
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
								className={\`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors \${
									isActive(item.path) ? 'shadow' : ''
								}\`}
								style={{
									backgroundColor: isActive(item.path) ? colors.primary : 'transparent',
									color: isActive(item.path) ? colors.textLight : colors.textPrimary,
								}}
							>
								<item.icon style={{ fontSize: 24 }} />
								{!sidebarCollapsed && <span className='font-medium'>{item.label}</span>}
							</motion.div>
						</Link>
					))}
				</nav>

				{/* Bottom Actions */}
				<div className='p-4 space-y-2' style={{ borderTop: \`1px solid \${colors.border}\` }}>
					<Link to='/profile'>
						<div className='flex items-center gap-3 px-4 py-3 rounded-lg transition-colors hover:bg-gray-100'>
							<PersonIcon style={{ fontSize: 24, color: colors.textPrimary }} />
							{!sidebarCollapsed && <span>My Profile</span>}
						</div>
					</Link>
					<Link to='/'>
						<div className='flex items-center gap-3 px-4 py-3 rounded-lg transition-colors hover:bg-gray-100'>
							<HomeIcon style={{ fontSize: 24, color: colors.textPrimary }} />
							{!sidebarCollapsed && <span>Dashboard</span>}
						</div>
					</Link>
					<button
						onClick={handleLogout}
						className='w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors hover:bg-gray-100'
					>
						<LogoutIcon style={{ fontSize: 24, color: colors.danger }} />
						{!sidebarCollapsed && <span style={{ color: colors.danger }}>Logout</span>}
					</button>
				</div>

				{/* User Info */}
				{!sidebarCollapsed && (
					<div className='p-4' style={{ borderTop: \`1px solid \${colors.border}\` }}>
						<div className='flex items-center gap-3'>
							<div className='w-10 h-10 rounded-full flex items-center justify-center' style={{ backgroundColor: colors.primary }}>
								<span className='text-white font-bold'>{user.name[0]}</span>
							</div>
							<div className='flex-1 min-w-0'>
								<p className='font-semibold truncate' style={{ color: colors.textPrimary }}>{user.name}</p>
								<p className='text-xs truncate' style={{ color: colors.textSecondary }}>{user.role}</p>
							</div>
						</div>
					</div>
				)}
			</motion.aside>

			{/* Mobile Menu Button */}
			<button
				onClick={() => setMobileMenuOpen(true)}
				className='lg:hidden fixed top-4 left-4 z-40 p-2 rounded-lg shadow-lg'
				style={{ backgroundColor: colors.primary, color: colors.textLight }}
			>
				<MenuIcon />
			</button>

			{/* Mobile Menu */}
			<AnimatePresence>
				{mobileMenuOpen && (
					<>
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							onClick={() => setMobileMenuOpen(false)}
							className='lg:hidden fixed inset-0 z-40'
							style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
						/>
						<motion.div
							initial={{ x: -280 }}
							animate={{ x: 0 }}
							exit={{ x: -280 }}
							className='lg:hidden fixed left-0 top-0 bottom-0 w-[280px] z-50 shadow-2xl'
							style={{ backgroundColor: colors.bgCard }}
						>
							{/* Same content as desktop sidebar */}
						</motion.div>
					</>
				)}
			</AnimatePresence>

			{/* Main Content */}
			<div className='flex-1 flex flex-col overflow-hidden'>
				{/* Header Bar */}
				<header className='h-16 flex items-center justify-between px-8 shadow-sm' style={{ backgroundColor: colors.bgCard, borderBottom: \`1px solid \${colors.border}\` }}>
					<h2 className='text-xl font-semibold' style={{ color: colors.textPrimary }}>
						{menuItems.find(item => isActive(item.path))?.label || 'Admin'}
					</h2>
					<div className='flex items-center gap-2 px-3 py-1 rounded-full' style={{ backgroundColor: colors.primaryLight, color: colors.primary }}>
						<ShieldIcon style={{ fontSize: 16 }} />
						<span className='text-sm font-semibold capitalize'>{user.role}</span>
					</div>
				</header>

				{/* Page Content */}
				<main className='flex-1 overflow-y-auto p-8' style={{ backgroundColor: colors.gray100 }}>
					{children}
				</main>
			</div>
		</div>
	);
};

export default AdminLayout;
```

---

## 🚀 TESTING:

```bash
# Terminal 1 - Backend
cd d:\nodejs
npm run dev

# Terminal 2 - Frontend
cd d:\nodejs\frontend
npm run dev
```

Login với superadmin: iam@kaiz.vn

Test:
1. Vào Admin Dashboard
2. Click "Add User" button
3. Tạo user mới
4. Check UI không còn gradient
5. All icons là Material Icons

---

## 📌 LƯU Ý:

- Đã cài Material Icons ✅
- Đã tạo colors.js với Bootstrap Blue theme ✅
- Đã tạo AddUserModal ✅
- Đã thêm API create user ở backend ✅
- Cần refactor từng component theo theme mới
- Loại bỏ hết gradient
- Thống nhất Material Icons

Bạn có thể bắt đầu refactor từng file theo ví dụ AdminLayout ở trên!
