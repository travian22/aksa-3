# AksaPanel - Employee Management System

Link Github : https://github.com/travian22/aksa-3
Link Deployment : https://aksa-3.vercel.app/

> 📊 Sistem manajemen karyawan terpadu dengan dashboard intuitif untuk mengelola divisi, karyawan, dan absensi secara efisien.

## 📖 Tentang Project

**AksaPanel** adalah aplikasi web modern yang dirancang untuk memudahkan PT Aksa Indonesia dalam:
- 👥 Mengelola data karyawan lengkap (nama, kontak, foto, divisi)
- 📅 Mencatat dan melacak absensi karyawan secara real-time
- 🏢 Mengorganisir karyawan berdasarkan divisi/departemen
- 📊 Melihat statistik dan laporan dalam dashboard yang user-friendly
- 🔐 Mengontrol akses admin dan audit activity log

Dibangun dengan teknologi React + Vite di frontend dan Laravel di backend untuk performa maksimal.

---

## 🎯 Fitur Utama

### 🔐 Autentikasi & Keamanan
- ✅ Login/Register dengan Sanctum token-based authentication
- ✅ Session management otomatis
- ✅ Password change dengan verifikasi
- ✅ Activity logging untuk setiap aksi

### 📊 Dashboard Analytics
- ✅ Statistik real-time (total karyawan, divisi, absensi)
- ✅ Visualisasi data dengan grafik interaktif
- ✅ Quick overview status perusahaan
- ✅ Data refresh otomatis

### 👥 Manajemen Karyawan
- ✅ CRUD lengkap (Create, Read, Update, Delete)
- ✅ Upload & penyimpanan foto profil
- ✅ Bulk delete dengan konfirmasi
- ✅ Export data ke CSV untuk laporan
- ✅ Filtering & pagination server-side
- ✅ Validasi data otomatis

### 📋 Manajemen Divisi
- ✅ Organisasi karyawan per divisi/departemen
- ✅ CRUD divisi dengan validasi
- ✅ Relasi master-detail dengan karyawan

### 📅 Tracking Absensi
- ✅ Recording absensi harian (Hadir/Izin/Sakit/Alpha)
- ✅ Monthly summary dan laporan
- ✅ History absensi per karyawan
- ✅ Identifikasi pola kehadiran

### 🛠️ Manajemen Admin
- ✅ Multi-user admin accounts
- ✅ Role-based access control
- ✅ Audit trail lengkap untuk setiap perubahan

### 🎨 User Experience
- ✅ Dark mode / Light mode toggle
- ✅ Fully responsive (laptop, tablet, mobile)
- ✅ Search & filter real-time
- ✅ Toast notifications untuk feedback
- ✅ Keyboard shortcuts support
- ✅ Smooth animations & transitions

---

## 🛠️ Tech Stack

### Frontend (React + Vite)
| Teknologi | Versi | Fungsi |
|-----------|-------|--------|
| **React** | 18.3 | UI library & component management |
| **Vite** | 6 | Build tool & dev server (instant reload) |
| **React Router DOM** | 6 | Navigasi antar halaman |
| **TailwindCSS** | 3.4 | Styling & responsive design |
| **Lucide React** | - | Icon library modern |
| **Recharts** | - | Data visualization & grafik |
| **Axios** | - | HTTP client untuk API requests |

### Backend (Laravel + MySQL)
| Teknologi | Fungsi |
|-----------|--------|
| **Laravel 11** | Backend framework |
| **Laravel Sanctum** | API authentication & token management |
| **MySQL** | Database relasional |

### DevOps & Deployment
- **Vercel**: Frontend hosting dengan auto-deploy
- **GitHub**: Version control
- **Tailwind CSS**: Compile CSS otomatis

---

## 📋 Prasyarat

Sebelum memulai, pastikan sistem Anda memiliki:

| Requirement | Versi Minimal | Instalasi |
|------------|--------------|-----------|
| **Node.js** | ≥ 18.0 | [Download](https://nodejs.org/) |
| **npm** | ≥ 8.0 | Included dengan Node.js |
| **Git** | ≥ 2.x | [Download](https://git-scm.com/) |
| **Backend Laravel** | 11.x | Running di `http://127.0.0.1:8000` |

> ⚠️ **Penting**: Backend Laravel harus sudah berjalan sebelum menjalankan frontend!

---

## ⚡ Panduan Setup

### Step 1️⃣: Clone Repository
```bash
git clone <repository-url>
cd tugas-3
```

### Step 2️⃣: Install Dependencies
```bash
npm install
```
> Tunggu proses instalasi selesai (biasanya 1-2 menit)

### Step 3️⃣: Konfigurasi Environment
```bash
cp .env.example .env
```

File `.env` sudah dikonfigurasi untuk development. Jika perlu disesuaikan:
```env
# API Configuration
VITE_API_URL=/api                           # Relative path ke API
VITE_BACKEND_URL=http://127.0.0.1:8000    # Base URL backend
```

### Step 4️⃣: Jalankan Development Server
```bash
npm run dev
```

Server akan otomatis membuka di browser:
- **Port default**: `http://localhost:5173`
- **Port alternative** (jika 5173 terpakai): `http://localhost:5174`

### Step 5️⃣: Login dengan Akun Demo
Gunakan kredensial berikut untuk testing:
```
Username: admin
Password: pastibisa
```

> ✅ **Selesai!** Aplikasi siap digunakan.

---

## 📦 Perintah Penting

```bash
# Development dengan hot-reload
npm run dev

# Build untuk production
npm run build

# Preview build hasil production secara lokal
npm run preview

# Lint & format code (jika ESLint sudah setup)
npm run lint
```

---

## 🏗️ Arsitektur Sistem

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React + Vite)                  │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Pages: Login, Dashboard, Users, Divisions, etc.    │   │
│  │  Components: UI (Button, Modal, Input, etc.)        │   │
│  │  Hooks: Custom React hooks untuk state management   │   │
│  │  Contexts: Auth, Theme, Toast, Activity             │   │
│  │  API Layer: Service untuk request ke backend        │   │
│  └─────────────────────────────────────────────────────┘   │
└──────────────┬──────────────────────────────────────────────┘
               │ HTTP REST API (JSON)
┌──────────────▼──────────────────────────────────────────────┐
│              BACKEND (Laravel 11 + Sanctum)                 │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Routes: API endpoints (29 total)                   │   │
│  │  Controllers: Business logic                        │   │
│  │  Models: User, Employee, Division, Attendance       │   │
│  │  Middleware: Authentication, CORS, Validation       │   │
│  └─────────────────────────────────────────────────────┘   │
└──────────────┬──────────────────────────────────────────────┘
               │ SQL Query
┌──────────────▼──────────────────────────────────────────────┐
│                   DATABASE (MySQL)                          │
│  Tables: users, employees, divisions, attendances, etc.    │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow
1. **User Input** → Pages/Components di React
2. **API Request** → HTTP ke Backend Laravel
3. **Processing** → Validasi & database operations
4. **Response** → JSON response kembali ke Frontend
5. **State Update** → React re-render UI dengan data baru

---

## 📂 Struktur Project

```
src/
├── api/                    
│   ├── config.js          # ⚙️ Konfigurasi API & base URL
│   ├── client.js          # 🔌 Axios instance dengan interceptor
│   ├── auth.js            # 🔐 Endpoints: login, register, logout
│   ├── dashboard.js       # 📊 Endpoints: statistik & analytics
│   ├── profile.js         # 👤 Endpoints: profil user & password
│   ├── users.js           # 👥 Endpoints: manajemen admin
│   ├── divisions.js       # 🏢 Endpoints: CRUD divisi
│   ├── employees.js       # 👨‍💼 Endpoints: CRUD karyawan
│   ├── attendances.js     # 📅 Endpoints: tracking absensi
│   ├── activityLogs.js    # 📋 Endpoints: audit log
│   └── index.js           # 📦 Export semua API functions
│
├── components/
│   ├── layout/            
│   │   ├── MainLayout.jsx       # 🎨 Layout utama (sidebar + navbar)
│   │   ├── Navbar.jsx           # 🔝 Header dengan breadcrumb
│   │   ├── Sidebar.jsx          # 📍 Navigation menu
│   │   ├── ThemeToggle.jsx      # 🌙 Dark/Light mode toggle
│   │   └── UserDropdown.jsx     # 👤 Menu user profile
│   │
│   ├── ui/                # 🧱 Reusable UI Components
│   │   ├── Button.jsx     # Tombol dengan berbagai variant
│   │   ├── Input.jsx      # Input field & form elements
│   │   ├── Card.jsx       # Card container
│   │   ├── Modal.jsx      # Dialog/modal popup
│   │   ├── Badge.jsx      # Status badge
│   │   ├── Skeleton.jsx   # Loading skeleton
│   │   └── ToastContainer.jsx # Notification toast
│   │
│   ├── routing/
│   │   └── PrivateRoute.jsx # 🔒 Protected route component
│   │
│   └── users/             # User management components
│       ├── UserTable.jsx  # Tabel daftar user
│       ├── UserCard.jsx   # Kartu user
│       ├── UserFormModal.jsx # Form create/edit user
│       ├── DeleteConfirmModal.jsx # Konfirmasi delete
│       └── Pagination.jsx # Navigasi halaman
│
├── contexts/              # 🌍 React Context untuk global state
│   ├── AuthContext.jsx    # User auth state
│   ├── ThemeContext.jsx   # Dark/Light mode state
│   ├── ToastContext.jsx   # Notification state
│   └── ActivityContext.jsx # Activity log state
│
├── hooks/                 # 🪝 Custom React Hooks
│   ├── useAuth.js         # Hook untuk auth state
│   ├── useTheme.js        # Hook untuk theme
│   ├── useToast.js        # Hook untuk notifications
│   ├── useActivity.js     # Hook untuk activity log
│   ├── useLocalStorage.js # Hook untuk local storage
│   ├── useDropdown.js     # Hook untuk dropdown toggle
│   └── useKeyboardShortcuts.js # Hook untuk keyboard shortcuts
│
├── pages/                 # 📄 Page Components (full pages)
│   ├── LoginPage.jsx      # 🔐 Login page
│   ├── DashboardPage.jsx  # 📊 Main dashboard
│   ├── ProfilePage.jsx    # 👤 User profile
│   ├── UsersPage.jsx      # 👥 Admin management
│   ├── DivisionsPage.jsx  # 🏢 Division CRUD
│   ├── EmployeesPage.jsx  # 👨‍💼 Employee CRUD
│   ├── AttendancesPage.jsx# 📅 Absensi tracking
│   └── ActivityPage.jsx   # 📋 Activity logs
│
├── utils/                 # 🔧 Utility Functions
│   └── exportCSV.js       # CSV export helper
│
├── data/
│   └── mockUsers.js       # Mock data (deprecated)
│
├── App.jsx               # 🚀 Root Component
├── main.jsx              # 📍 Entry point
└── index.css             # 🎨 Global styles
```

### Penjelasan Struktur:
- **api/** - Menghandle semua komunikasi dengan backend
- **components/** - Reusable UI components (Button, Modal, dll)
- **pages/** - Full page components yang di-route
- **contexts/** - Global state management
- **hooks/** - Custom React hooks untuk logic reusability
- **utils/** - Helper functions & utilities
```

---

## 🔐 Konfigurasi Environment

Aplikasi menggunakan file `.env` untuk menyimpan konfigurasi sensitif:

### Development (`.env`)
```env
# API Configuration untuk development
VITE_API_URL=/api                           # Proxy ke backend
VITE_BACKEND_URL=http://127.0.0.1:8000    # Backend base URL
```

### Production (`.env.production`)
```env
# API Configuration untuk production
VITE_API_URL=https://aksa-be.chilltrav.tech/api
VITE_BACKEND_URL=https://aksa-be.chilltrav.tech
```

> ℹ️ **Catatan**: Environment variables dengan prefix `VITE_` otomatis ter-inject ke frontend saat build time. Hanya VITE_ prefixed variables yang accessible di frontend untuk security reasons.

---

## 📡 API Endpoints

Total **29 endpoints REST** yang terintegrasi dengan backend Laravel:

### 🔐 Authentication (3 endpoints)
```
POST   /api/login              → Login dengan username & password
POST   /api/register           → Register akun admin baru  
POST   /api/logout             → Logout & invalidate token
```

### 📊 Dashboard (1 endpoint)
```
GET    /api/dashboard          → Statistik: total karyawan, divisi, grafik
```

### 👤 Profile Management (3 endpoints)
```
GET    /api/profile            → Get data profil user
PUT    /api/profile            → Update profil user
PUT    /api/profile/password   → Change password
```

### 👥 Admin Management (2 endpoints)
```
GET    /api/users              → List semua admin users
DELETE /api/users/{id}         → Delete admin user
```

### 🏢 Division Management (5 endpoints)
```
GET    /api/divisions          → List semua divisi
GET    /api/divisions/{id}     → Get detail divisi
POST   /api/divisions          → Create divisi baru
PUT    /api/divisions/{id}     → Update divisi
DELETE /api/divisions/{id}     → Delete divisi
```

### 👨‍💼 Employee Management (8 endpoints)
```
GET    /api/employees          → List semua karyawan (dengan pagination)
GET    /api/employees/{id}     → Get detail karyawan
POST   /api/employees          → Create karyawan baru
POST   /api/employees/{id}     → Update karyawan (termasuk upload foto)
DELETE /api/employees/{id}     → Delete karyawan
POST   /api/employees/bulk-delete → Delete banyak karyawan sekaligus
GET    /api/employees/summary  → Get summary statistics
GET    /api/employees/export   → Export data karyawan ke CSV
```

### 📅 Attendance Management (6 endpoints)
```
GET    /api/attendances        → List absensi (dengan filter)
GET    /api/attendances/{id}   → Get detail absensi
POST   /api/attendances        → Create absensi baru
PUT    /api/attendances/{id}   → Update absensi
DELETE /api/attendances/{id}   → Delete absensi
GET    /api/attendances/summary → Get monthly summary absensi
```

### 📋 Activity Logs (1 endpoint)
```
GET    /api/activity-logs      → List semua activity logs
```

> 📖 Dokumentasi lengkap API tersedia di [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

---

## 🔗 Routing & Navigation

Aplikasi menggunakan React Router v6 untuk client-side routing:

| Halaman | Route | Komponen | Auth | Deskripsi |
|---------|-------|----------|------|-----------|
| Login | `/login` | LoginPage | ❌ | Form login untuk admin |
| Dashboard | `/dashboard` | DashboardPage | ✅ | Halaman utama dengan statistik |
| Divisi | `/divisions` | DivisionsPage | ✅ | CRUD divisi/departemen |
| Karyawan | `/employees` | EmployeesPage | ✅ | CRUD karyawan + export CSV |
| Absensi | `/attendances` | AttendancesPage | ✅ | Tracking & laporan absensi |
| Admin | `/users` | UsersPage | ✅ | Manajemen admin users |
| Aktivitas | `/activity` | ActivityPage | ✅ | Log semua aktivitas sistem |
| Profil | `/profile` | ProfilePage | ✅ | Edit profil & ganti password |

> ✅ = Memerlukan login | ❌ = Publik access

### Protected Routes
Route yang memerlukan autentikasi dilindungi oleh `PrivateRoute` component. Jika user belum login, akan di-redirect ke `/login`.

---

## 🚀 Deployment ke Vercel

Vercel menyediakan platform hosting terbaik untuk aplikasi React dengan fitur otomatis deployment dari GitHub.

### Step 1: Commit & Push ke GitHub
```bash
git add .
git commit -m "Siap deploy ke Vercel"
git push origin main
```

### Step 2: Connect Project ke Vercel
1. Buka https://vercel.com
2. Login dengan GitHub account
3. Klik "New Project" → "Import Git Repository"
4. Pilih repository `Tes-aksa/tugas-3`
5. Klik "Import"

### Step 3: Configure Environment Variables
Di Vercel Dashboard → Project Settings → Environment Variables, tambahkan:

```
VITE_API_URL = /api
VITE_BACKEND_URL = https://aksa-be.chilltrav.tech
```

Atau jika menggunakan domain production:
```
VITE_API_URL = https://aksa-be.chilltrav.tech/api
VITE_BACKEND_URL = https://aksa-be.chilltrav.tech
```

### Step 4: Deploy Otomatis
Vercel akan otomatis:
1. Build project dengan `npm run build`
2. Run test (jika ada)
3. Deploy ke CDN global
4. Assign domain otomatis (contoh: `aksa-panel.vercel.app`)

### Step 5: Custom Domain (Optional)
Jika ingin mengganti domain default:
1. Settings → Domains
2. Klik "Add Domain"
3. Masukkan custom domain (contoh: `panel.aksa-id.com`)
4. Update DNS records sesuai instruksi Vercel

### ✅ Selesai!
Aplikasi sekarang bisa diakses dari URL production.

---

## 🔐 Security & Best Practices

### Token Management
- 🔑 Token disimpan di `localStorage` dengan key `auth_token`
- ⏱️ Token auto-refresh menggunakan interceptor di `api/client.js`
- 🔓 Token dihapus saat logout untuk security

### CORS & API Security
- ✅ Backend menggunakan Laravel Sanctum untuk authentication
- 🔒 CORS dikonfigurasi di backend (tugas-aksa repository)
- 📝 Semua request dikirim dengan header `Authorization: Bearer {token}`

### Password Security
- 🔐 Password hashing menggunakan bcrypt di backend
- ✅ Password change memerlukan verifikasi current password
- 🚫 Jangan pernah expose token atau password di logs

### API Call Interceptors
```js
// Otomatis menambahkan Authorization header
// Otomatis handle 401 Unauthorized (redirect ke login)
// Otomatis set Content-Type: application/json
```

---

## 🎨 Styling & Theming

### TailwindCSS Configuration
- **Framework**: TailwindCSS 3.4 (utility-first CSS)
- **Config**: `tailwind.config.js` - customization di sini
- **CSS**: `src/index.css` - global styles & Tailwind directives

### Dark Mode
- 🌙 Dark mode di-manage oleh `ThemeContext`
- 💾 Preference disimpan di localStorage (auto-restore saat reload)
- 🎨 Customizable colors di Tailwind config

### Responsive Design
- 📱 Mobile-first approach
- 🖥️ Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- ✅ Semua component sudah responsive-friendly

### Color Customization
Edit `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      primary: '#3b82f6',  // Blue primary
      secondary: '#10b981', // Green secondary
    }
  }
}
```

---

## 🐛 Troubleshooting

### ❌ "Failed to fetch" Error saat Login

**Gejala**: Request ke backend gagal, console error "Failed to fetch"

**Solusi**:
1. Pastikan backend Laravel sudah running:
   ```bash
   cd /path/to/backend
   php artisan serve
   ```
2. Verifikasi URL backend di `.env`:
   ```env
   VITE_BACKEND_URL=http://127.0.0.1:8000
   ```
3. Check backend logs untuk error
4. Pastikan tidak ada CORS issues di backend

### ⚠️ Port 5173 Sudah Terpakai

**Gejala**: Dev server tidak bisa start, error "Port already in use"

**Solusi**:
- Vite otomatis switch ke port 5174, buka `http://localhost:5174`
- Atau kill process yang menggunakan 5173:
  ```bash
  # Windows PowerShell
  Get-Process -Name node | Stop-Process -Force
  ```

### 🖼️ Image Karyawan Tidak Tampil

**Gejala**: Foto profil karyawan tidak muncul atau 404 error

**Solusi**:
1. Pastikan `VITE_BACKEND_URL` benar:
   ```env
   VITE_BACKEND_URL=http://127.0.0.1:8000  # Dev
   # atau
   VITE_BACKEND_URL=https://aksa-be.chilltrav.tech  # Production
   ```
2. Verifikasi file sudah upload ke backend `storage/app/public/employees`
3. Check backend symlink ke public folder:
   ```bash
   php artisan storage:link
   ```

### 🔓 401 Unauthenticated Error

**Gejala**: Session hilang, harus login ulang, atau akses ditolak

**Solusi**:
1. **Token Expired**: Silakan login kembali
2. **Token Invalid**: Clear localStorage:
   ```javascript
   // Di browser console
   localStorage.removeItem('auth_token')
   location.reload()
   ```
3. **Backend Issue**: Cek apakah backend masih running

### 🔄 Halaman Blank / Nothing Renders

**Gejala**: Aplikasi load tapi tidak ada konten yang muncul

**Solusi**:
1. Open Developer Console (F12) - check for errors
2. Pastikan dependencies terinstall:
   ```bash
   npm install
   ```
3. Clear node_modules dan reinstall:
   ```bash
   rm -r node_modules package-lock.json
   npm install
   ```
4. Restart dev server:
   ```bash
   npm run dev
   ```

### 📊 Dashboard Statistics Tidak Update

**Gejala**: Angka statistik tidak berubah meskipun data berubah

**Solusi**:
1. Refresh halaman browser (Ctrl + R)
2. Clear browser cache
3. Pastikan backend `/api/dashboard` endpoint berfungsi:
   ```bash
   curl http://127.0.0.1:8000/api/dashboard
   ```

### 🔐 "Invalid Credentials" saat Login

**Gejala**: Username/password tidak diterima meskipun benar

**Solusi**:
1. Pastikan username & password benar:
   ```
   Username: admin
   Password: pastibisa
   ```
2. Cek database backend apakah user admin ada
3. Jika lupa password, reset via backend: `php artisan tinker`

---

## 📝 Tips Development

### Perintah Penting
```bash
# Dev server dengan hot-reload (auto refresh saat ada perubahan)
npm run dev

# Production build
npm run build

# Preview production build di local
npm run preview

# Format & lint code (jika ESLint setup)
npm run lint
```

### Import Alias (@)
Gunakan `@` untuk import dari folder `src` (lebih clean):
```javascript
// ✅ Baik
import { Button } from '@/components/ui'
import { useAuth } from '@/hooks/useAuth'
import * as API from '@/api'

// ❌ Kurang baik
import { Button } from '../../../components/ui'
```

### Debugging Tips

#### 1. Browser DevTools Console
```javascript
// Check localStorage
localStorage.getItem('auth_token')

// Check theme
localStorage.getItem('theme')

// Clear all data
localStorage.clear()
```

#### 2. React DevTools
- Install: React Developer Tools extension untuk Chrome/Firefox
- Inspect component props & state
- Check component hierarchy

#### 3. Network Tab
- F12 → Network tab
- Monitor API requests & responses
- Check status codes & response time

#### 4. Log Debugging
```javascript
console.log('Debug:', variable)
console.error('Error:', error)
console.table(data) // Good untuk array/objects
```

### Form Validation

Frontend validation:
- Input validation saat user mengetik
- Show error messages real-time
- Submit button disabled jika ada error

Backend validation:
- Server-side validation untuk security
- Return 422 (Unprocessable Entity) jika ada error
- Error response otomatis di-parse & ditampilkan

Contoh error response:
```json
{
  "message": "Validation Error",
  "errors": {
    "email": ["Email sudah terdaftar"],
    "name": ["Nama harus diisi"]
  }
}
```

### Code Quality Tips
- ✅ Gunakan meaningful variable names
- ✅ Pisahkan logic ke custom hooks
- ✅ Reusable components di `components/ui`
- ✅ API calls di folder `api/`
- ✅ Keep components focused & small

---

## 📚 Dokumentasi & Learning Resources

### Dokumentasi Project
- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - Dokumentasi lengkap API endpoints
- [README.md](./README.md) - File ini

### Teknologi yang Digunakan
- 📖 [React Documentation](https://react.dev) - UI library & hooks
- ⚡ [Vite Guide](https://vitejs.dev) - Build tool & dev server
- 🎨 [TailwindCSS Docs](https://tailwindcss.com) - Styling framework
- 🛣️ [React Router Docs](https://reactrouter.com) - Client routing
- 🎯 [JavaScript Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) - Module system

### Backend (Laravel)
- 📘 [Laravel Official Docs](https://laravel.com/docs) - Laravel framework
- 🔐 [Laravel Sanctum](https://laravel.com/docs/sanctum) - API authentication
- 🗄️ [MySQL Docs](https://dev.mysql.com/doc/) - Database

### Hosting & Deployment
- 🚀 [Vercel Documentation](https://vercel.com/docs) - Hosting & deployment
- 📦 [GitHub Pages](https://pages.github.com/) - Static hosting alternative

---

## 📄 License & Copyright

```
AksaPanel - Employee Management System
Copyright (c) 2024-2026 PT Aksa Indonesia
All rights reserved - Proprietary Software
```

> ⚠️ **Lisensi Proprietary**: Kode source ini adalah milik eksklusif PT Aksa Indonesia. Dilarang mendistribusikan, memodifikasi, atau menggunakan tanpa izin tertulis dari pemilik.

---

## 👨‍💼 Author & Contact

| Role | Name | Contact |
|------|------|---------|
| Developer | Travian | Software Developer |
| Company | PT Aksa Indonesia | - |

---

## 📊 Project Stats

- **Repository**: [Tes-aksa/tugas-3](https://github.com/Tes-aksa/tugas-3)
- **Created**: 2024
- **Last Updated**: February 10, 2026
- **Tech Stack**: React 18.3 + Vite 6 + TailwindCSS
- **API Endpoints**: 29 REST endpoints
- **Pages**: 8 halaman utama
- **Components**: 20+ reusable components

---

## 🙋 FAQ (Frequently Asked Questions)

**Q: Bagaimana cara saya contribute ke project ini?**
> A: Project ini proprietary. Hubungi PT Aksa Indonesia untuk akses development.

**Q: Apakah saya bisa menggunakan code ini untuk project lain?**
> A: Tidak. Lisensi proprietary tidak memperbolehkan penggunaan ulang tanpa izin.

**Q: Bagaimana jika saya menemukan bug?**
> A: Laporkan ke tim developer PT Aksa Indonesia atau buat issue di GitHub repository.

**Q: Bisakah saya deploy ke host lain selain Vercel?**
> A: Ya, karena ini adalah React app. Bisa deploy ke: Netlify, AWS, Azure, Digital Ocean, dll. Hanya butuh `npm run build` dan setup environment variables.

**Q: Apakah sudah production-ready?**
> A: Ya, sudah tested dan siap untuk production deployment.

---

**Made with ❤️ by Travian | PT Aksa Indonesia**
