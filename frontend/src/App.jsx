import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PatientRegistration from './pages/PatientRegistration';
import PatientSearch from './pages/PatientSearch';
import PatientProfile from './pages/PatientProfile';
import Surveillance from './pages/Surveillance';
import Reports from './pages/Reports';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

function PrivateRoute({ children }) {
    const token = localStorage.getItem('token');
    return token ? children : <Navigate to="/login" />;
}

function App() {
    const token = localStorage.getItem('token');

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route path="/*" element={
                    <PrivateRoute>
                        <div className="app-layout">
                            <Sidebar />
                            <div className="main-content">
                                <Header />
                                <Routes>
                                    <Route path="/dashboard" element={<Dashboard />} />
                                    <Route path="/patients/register" element={<PatientRegistration />} />
                                    <Route path="/patients/search" element={<PatientSearch />} />
                                    <Route path="/patients/:id" element={<PatientProfile />} />
                                    <Route path="/surveillance" element={<Surveillance />} />
                                    <Route path="/reports" element={<Reports />} />
                                    <Route path="/" element={<Navigate to="/dashboard" />} />
                                </Routes>
                            </div>
                        </div>
                    </PrivateRoute>
                } />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
