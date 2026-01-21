// Simple in-memory database for demo purposes
const bcrypt = require('bcryptjs');

// In-memory storage
const db = {
  users: [],
  patients: [],
  health_records: [],
  vaccinations: [],
  screenings: [],
  visits: [],
  alerts: [],
  audit_logs: []
};

// Initialize with default admin user
function initializeDatabase() {
  const hashedPassword = bcrypt.hashSync('admin123', 10);
  db.users.push({
    id: 1,
    username: 'admin',
    password: hashedPassword,
    full_name: 'System Administrator',
    role: 'admin',
    email: 'admin@migranthealth.org',
    created_at: new Date().toISOString()
  });

  // Add some sample patients
  db.patients.push({
    id: 1,
    patient_id: 'MH2024001',
    full_name: 'Rajesh Kumar',
    age: 32,
    gender: 'male',
    phone: '9876543210',
    origin_state: 'West Bengal',
    current_district: 'Thiruvananthapuram',
    employer_name: 'ABC Construction',
    occupation: 'Construction Worker',
    preferred_language: 'ml',
    status: 'active',
    registration_date: new Date().toISOString()
  });

  db.patients.push({
    id: 2,
    patient_id: 'MH2024002',
    full_name: 'Priya Sharma',
    age: 28,
    gender: 'female',
    phone: '9876543211',
    origin_state: 'Bihar',
    current_district: 'Ernakulam',
    employer_name: 'XYZ Textiles',
    occupation: 'Textile Worker',
    preferred_language: 'ta',
    status: 'active',
    registration_date: new Date().toISOString()
  });

  // Add sample screenings
  db.screenings.push({
    id: 1,
    patient_id: 1,
    screening_type: 'TB',
    screening_date: '2024-01-15',
    result: 'negative',
    screened_by: 1
  });

  db.screenings.push({
    id: 2,
    patient_id: 2,
    screening_type: 'Hepatitis B',
    screening_date: '2024-01-18',
    result: 'positive',
    screened_by: 1
  });

  // Add sample alerts
  db.alerts.push({
    id: 1,
    alert_type: 'outbreak',
    severity: 'high',
    title: 'Dengue Outbreak Alert',
    description: 'Increased dengue cases reported in Thiruvananthapuram district',
    affected_count: 15,
    location: 'Thiruvananthapuram',
    status: 'active',
    created_at: new Date().toISOString()
  });

  console.log('✓ In-memory database initialized with sample data');
}

// Helper functions
function findUser(username) {
  return db.users.find(u => u.username === username);
}

function findUserById(id) {
  return db.users.find(u => u.id === id);
}

function findPatient(id) {
  return db.patients.find(p => p.id === parseInt(id));
}

function searchPatients(query, district) {
  return db.patients.filter(p => {
    const matchesQuery = !query ||
      p.full_name.toLowerCase().includes(query.toLowerCase()) ||
      p.patient_id.toLowerCase().includes(query.toLowerCase()) ||
      p.phone.includes(query);

    const matchesDistrict = !district || p.current_district === district;

    return matchesQuery && matchesDistrict;
  });
}

function addPatient(data) {
  const id = db.patients.length + 1;
  const patient = {
    id,
    patient_id: `MH${Date.now()}${Math.floor(Math.random() * 1000)}`,
    ...data,
    registration_date: new Date().toISOString(),
    status: 'active'
  };
  db.patients.push(patient);
  return patient;
}

function addHealthRecord(type, data) {
  const id = db[type].length + 1;
  const record = {
    id,
    ...data,
    created_at: new Date().toISOString()
  };
  db[type].push(record);
  return record;
}

function getPatientRecords(patientId) {
  return {
    health_records: db.health_records.filter(r => r.patient_id === parseInt(patientId)),
    vaccinations: db.vaccinations.filter(r => r.patient_id === parseInt(patientId)),
    screenings: db.screenings.filter(r => r.patient_id === parseInt(patientId)),
    visits: db.visits.filter(r => r.patient_id === parseInt(patientId))
  };
}

function logAudit(userId, action, tableName, recordId, details) {
  db.audit_logs.push({
    id: db.audit_logs.length + 1,
    user_id: userId,
    action,
    table_name: tableName,
    record_id: recordId,
    details,
    created_at: new Date().toISOString()
  });
}

module.exports = {
  db,
  initializeDatabase,
  findUser,
  findUserById,
  findPatient,
  searchPatients,
  addPatient,
  addHealthRecord,
  getPatientRecords,
  logAudit
};
