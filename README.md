# AksaPanel - Employee Management System

Modern admin dashboard untuk manajemen karyawan, absensi, dan divisi dengan teknologi terkini.

## 🎯 Features

- ✅ **Authentication**: Login/Register dengan Sanctum token-based auth
- ✅ **Dashboard**: Statistik real-time (total karyawan, divisi, grafik)
- ✅ **Divisi Management**: CRUD divisi dengan validasi
- ✅ **Karyawan Management**: CRUD karyawan dengan upload foto, bulk delete, export CSV
- ✅ **Absensi Management**: Tracking absensi dengan status (hadir/izin/sakit/alpha), monthly summary
- ✅ **Admin Management**: Manajemen admin/user
- ✅ **Activity Logs**: Log semua aktivitas sistem
- ✅ **Profile Management**: Edit profil & ganti password
- ✅ **Dark Mode**: Tema gelap/terang
- ✅ **Responsive**: Mobile-friendly UI
- ✅ **Real-time Search & Filter**: Server-side pagination & filtering

## 🛠️ Tech Stack

### Frontend
- **React 18.3** - UI library
- **Vite 6** - Build tool & dev server
- **React Router DOM 6** - Client-side routing
- **TailwindCSS 3.4** - Utility-first CSS
- **Lucide React** - Icon library
- **Recharts** - Data visualization

### Backend
- **Laravel 11** - Framework
- **Sanctum** - API authentication
- **MySQL** - Database

## 📋 Prerequisites

- Node.js >= 18.0
- npm atau yarn
- Backend Laravel 11 running di `http://127.0.0.1:8000/api`

## ⚡ Quick Start

### 1. Clone Repository
```bash
git clone <repository-url>
cd tugas-3
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
```bash
cp .env.example .env
```

Edit `.env` jika perlu (default sudah cocok untuk development):
```env
VITE_API_URL=/api
VITE_BACKEND_URL=http://127.0.0.1:8000
```

### 4. Development Server
```bash
npm run dev
```

Server akan jalan di `http://localhost:5173` atau `http://localhost:5174` (jika 5173 sudah terpakai).

### 5. Login dengan Akun Demo
```
Username: admin
Password: pastibisa
```

## 🚀 Building

### Development Build
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

Build result akan tersimpan di folder `dist/`.

### Preview Build
```bash
npm run preview
```

## 📂 Project Structure

```
src/
├── api/                    # API service layer
│   ├── config.js          # API configuration
│   ├── client.js          # Base API client
│   ├── auth.js            # Auth endpoints
│   ├── dashboard.js       # Dashboard endpoints
│   ├── profile.js         # Profile endpoints
│   ├── users.js           # Admin management endpoints
│   ├── divisions.js       # Division endpoints
│   ├── employees.js       # Employee endpoints
│   ├── attendances.js     # Attendance endpoints
│   ├── activityLogs.js    # Activity log endpoints
│   └── index.js           # Central export
├── components/
│   ├── layout/            # Layout components
│   │   ├── MainLayout.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── ThemeToggle.jsx
│   │   └── UserDropdown.jsx
│   ├── ui/                # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Card.jsx
│   │   ├── Modal.jsx
│   │   ├── Badge.jsx
│   │   ├── Skeleton.jsx
│   │   └── ToastContainer.jsx
│   ├── routing/
│   │   └── PrivateRoute.jsx
│   └── users/             # User-related components
├── contexts/              # React contexts
│   ├── AuthContext.jsx
│   ├── ThemeContext.jsx
│   ├── ToastContext.jsx
│   └── ActivityContext.jsx
├── hooks/                 # Custom hooks
│   ├── useAuth.js
│   ├── useTheme.js
│   ├── useToast.js
│   ├── useActivity.js
│   ├── useLocalStorage.js
│   ├── useDropdown.js
│   └── useKeyboardShortcuts.js
├── pages/                 # Page components
│   ├── LoginPage.jsx
│   ├── DashboardPage.jsx
│   ├── ProfilePage.jsx
│   ├── UsersPage.jsx
│   ├── DivisionsPage.jsx
│   ├── EmployeesPage.jsx
│   ├── AttendancesPage.jsx
│   └── ActivityPage.jsx
├── utils/                 # Utility functions
│   └── exportCSV.js
├── App.jsx               # Main app component
├── main.jsx              # Entry point
├── index.css             # Global styles
└── data/
    └── mockUsers.js      # Mock data (deprecated)
```

## 🔐 Environment Variables

### Development (`.env`)
```env
VITE_API_URL=/api
VITE_BACKEND_URL=http://127.0.0.1:8000
```

### Production (`.env.production`)
```env
VITE_API_URL=https://aksa-be.chilltrav.tech/api
VITE_BACKEND_URL=https://aksa-be.chilltrav.tech
```

**Note**: Environment variables dengan prefix `VITE_` otomatis di-inject ke frontend saat runtime.

## 📡 API Endpoints

Total **29 endpoints** yang terintegrasi:

### Authentication (3)
- `POST /api/login` - Login
- `POST /api/register` - Register admin
- `POST /api/logout` - Logout

### Dashboard (1)
- `GET /api/dashboard` - Get statistics

### Profile (3)
- `GET /api/profile` - Get profile
- `PUT /api/profile` - Update profile
- `PUT /api/profile/password` - Change password

### Admin Management (2)
- `GET /api/users` - List admins
- `DELETE /api/users/{id}` - Delete admin

### Divisions (5)
- `GET /api/divisions` - List divisions
- `GET /api/divisions/{id}` - Get division detail
- `POST /api/divisions` - Create division
- `PUT /api/divisions/{id}` - Update division
- `DELETE /api/divisions/{id}` - Delete division

### Employees (8)
- `GET /api/employees` - List employees
- `GET /api/employees/{id}` - Get employee detail
- `POST /api/employees` - Create employee
- `POST /api/employees/{id}` - Update employee
- `DELETE /api/employees/{id}` - Delete employee
- `POST /api/employees/bulk-delete` - Bulk delete
- `GET /api/employees/summary` - Get summary
- `GET /api/employees/export` - Export CSV

### Attendances (6)
- `GET /api/attendances` - List attendances
- `GET /api/attendances/{id}` - Get attendance detail
- `POST /api/attendances` - Create attendance
- `PUT /api/attendances/{id}` - Update attendance
- `DELETE /api/attendances/{id}` - Delete attendance
- `GET /api/attendances/summary` - Get monthly summary

### Activity Logs (1)
- `GET /api/activity-logs` - List activity logs

Dokumentasi lengkap API ada di [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

## 🔗 Routing

| Route | Component | Auth Required |
|-------|-----------|---------------|
| `/login` | LoginPage | No |
| `/dashboard` | DashboardPage | Yes |
| `/divisions` | DivisionsPage | Yes |
| `/employees` | EmployeesPage | Yes |
| `/attendances` | AttendancesPage | Yes |
| `/users` | UsersPage | Yes |
| `/activity` | ActivityPage | Yes |
| `/profile` | ProfilePage | Yes |

## 🚀 Deployment ke Vercel

### 1. Push ke GitHub
```bash
git add .
git commit -m "Final commit"
git push origin main
```

### 2. Connect ke Vercel
1. Buka [vercel.com](https://vercel.com)
2. Login dengan GitHub account
3. Import project dari repository

### 3. Setup Environment Variables di Vercel
Di Vercel project settings → Environment Variables, tambahkan:
```
VITE_API_URL = https://aksa-be.chilltrav.tech/api
VITE_BACKEND_URL = https://aksa-be.chilltrav.tech
```

### 4. Deploy
Vercel akan otomatis:
- Build dengan `npm run build`
- Deploy ke serverless functions
- Assign domain otomatis (misal: `aksa-panel.vercel.app`)

### 5. Custom Domain (Optional)
- Settings → Domains
- Tambah custom domain kamu
- Update DNS records sesuai instruksi Vercel

## 🔐 Security Notes

- **Token Storage**: Token disimpan di `localStorage` dengan key `auth_token`
- **CORS**: Menggunakan Vite proxy atau tergantung config backend
- **Password Change**: Memerlukan current password untuk validasi

## 🎨 Styling

- **Framework**: TailwindCSS 3.4
- **Dark Mode**: Supported via `ThemeContext`
- **Primary Color**: Customizable di `tailwind.config.js`
- **Responsive**: Mobile-first approach

## 🐛 Troubleshooting

### "Failed to fetch" saat login
**Solusi**: Pastikan backend Laravel sudah running di `http://127.0.0.1:8000`

### Port 5173 sudah terpakai
**Solusi**: Dev server akan otomatis switch ke port 5174, cukup open di browser

### Image dari employee tidak tampil
**Solusi**: Pastikan `VITE_BACKEND_URL` benar menunjuk ke URL backend yang menyimpan upload folder

### 401 Unauthenticated
**Solusi**: Login ulang, token mungkin sudah expired atau invalid

## 📝 Development Tips

### Command Shortcuts
```bash
npm run dev      # Dev server with hot reload
npm run build    # Production build
npm run preview  # Preview production build locally
npm run lint     # Lint code (setup eslint untuk linting)
```

### Import Alias
Gunakan `@` untuk import dari `src`:
```js
import { Button } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
```

### Form Validation
Field validation di frontend dan backend terintegrasi. Error response 422 akan otomatis di-parse dan ditampilkan.

## 📚 Learn More

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [TailwindCSS Docs](https://tailwindcss.com)
- [React Router Docs](https://reactrouter.com)

## 📄 License

Proprietary - PT Aksa Indonesia

## 👨‍💼 Author

Travian - Software Developer

---

**Last Updated**: February 10, 2026
