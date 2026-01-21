# Digital Health Record Management System for Migrant Workers

A comprehensive web-based health record management system designed to track migrant worker health data in Kerala, prevent disease transmission, and support Sustainable Development Goals (SDG 3, 10, and 16) through equitable healthcare access.

## 🌟 Features

- **Patient Registration**: Comprehensive demographic and employment tracking
- **Health Records Management**: Complete medical history with visit logs, vaccinations, and screenings
- **Disease Surveillance**: Real-time tracking of infectious diseases with alerts
- **Multi-language Support**: English, Malayalam, and Tamil interfaces
- **Role-based Access Control**: Secure data access for admins, healthcare workers, and viewers
- **Analytics & Reporting**: Data-driven insights for public health decisions
- **Audit Logging**: Complete traceability of data access and modifications

## 🎯 SDG Alignment

- **SDG 3 (Good Health and Well-being)**: Ensures migrant workers have access to quality healthcare
- **SDG 10 (Reduced Inequalities)**: Provides equitable healthcare access regardless of migration status
- **SDG 16 (Peace, Justice and Strong Institutions)**: Creates transparent health data systems

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**
```bash
cd d:\phase-2
```

2. **Install dependencies**
```bash
npm install
cd backend && npm install
cd ../frontend && npm install
cd ..
```

3. **Set up environment variables**
```bash
# Copy the example env file
copy .env.example .env

# Edit .env and update the JWT_SECRET for production
```

4. **Start the application**

**Option 1: Run both backend and frontend together**
```bash
npm run dev
```

**Option 2: Run separately**

In one terminal (Backend):
```bash
cd backend
npm start
```

In another terminal (Frontend):
```bash
cd frontend
npm run dev
```

5. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

### Default Login Credentials

```
Username: admin
Password: admin123
```

**⚠️ Important**: Change the default password after first login!

## 📁 Project Structure

```
phase-2/
├── backend/
│   ├── routes/           # API route handlers
│   ├── middleware/       # Authentication & authorization
│   ├── database.js       # Database schema & initialization
│   └── server.js         # Express server setup
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Application pages
│   │   ├── utils/        # API client & i18n
│   │   ├── App.jsx       # Main app component
│   │   └── index.css     # Design system
│   └── index.html
└── package.json
```

## 🔐 Security Features

- JWT-based authentication
- Role-based access control (RBAC)
- Password hashing with bcrypt
- Audit logging for all data operations
- CORS protection
- Input validation

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/change-password` - Change password

### Patients
- `POST /api/patients` - Register new patient
- `GET /api/patients/search` - Search patients
- `GET /api/patients/:id` - Get patient details
- `PUT /api/patients/:id` - Update patient

### Health Records
- `POST /api/health-records` - Add health record
- `POST /api/health-records/vaccination` - Add vaccination
- `POST /api/health-records/screening` - Add screening
- `POST /api/health-records/visit` - Add visit

### Surveillance
- `GET /api/surveillance/statistics` - Get disease statistics
- `GET /api/surveillance/alerts` - Get active alerts
- `POST /api/surveillance/alerts` - Create alert
- `GET /api/surveillance/trends` - Get disease trends

### Analytics
- `GET /api/analytics/dashboard` - Dashboard metrics
- `GET /api/analytics/patients` - Patient statistics

## 🌐 Multi-language Support

The system supports three languages:
- **English (EN)**
- **Malayalam (ML)** - മലയാളം
- **Tamil (TA)** - தமிழ்

Users can switch languages using the language selector in the header.

## 📱 User Roles

1. **Admin**: Full system access, user management
2. **Healthcare Worker**: Patient registration, health records, surveillance
3. **Viewer**: Read-only access to patient data

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-reload
```

### Frontend Development
```bash
cd frontend
npm run dev  # Vite dev server with HMR
```

### Build for Production
```bash
cd frontend
npm run build
```

## 📝 Common Tasks

### Adding a New User
Currently, users must be added directly to the database. Future versions will include a user management interface.

### Backing Up Data
The SQLite database file is located at `backend/database.sqlite`. Regular backups are recommended:
```bash
copy backend\database.sqlite backup\database-backup-YYYY-MM-DD.sqlite
```

### Viewing Audit Logs
Audit logs are stored in the `audit_logs` table and track all data access and modifications.

## 🐛 Troubleshooting

### Port Already in Use
If ports 3000 or 5173 are in use, you can change them:
- Backend: Edit `PORT` in `.env`
- Frontend: Edit `server.port` in `frontend/vite.config.js`

### Database Issues
If you encounter database errors, try deleting `backend/database.sqlite` and restarting the backend to reinitialize.

### CORS Errors
Ensure the `FRONTEND_URL` in `.env` matches your frontend URL.

## 📄 License

MIT License - This project is open source and available for use in public health initiatives.

## 🤝 Contributing

Contributions are welcome! This system is designed to improve healthcare access for migrant workers and support SDG achievement.

## 📞 Support

For issues or questions, please refer to the documentation or create an issue in the project repository.

---

**Built with ❤️ for migrant worker healthcare in Kerala**
