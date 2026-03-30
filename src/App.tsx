import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './features/auth/Login';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import ProjectDetail from './pages/ProjectDetail';
export default function App() {
 return (
 <Routes>
 <Route path="/login" element={<Login />} />
 <Route path="/dashboard" element={
 <ProtectedRoute><Dashboard /></ProtectedRoute>
 } />
 <Route path="/projects/:id" element={
 <ProtectedRoute><ProjectDetail /></ProtectedRoute>
 } />
 <Route path="/" element={<Navigate to="/dashboard" replace />} />
 <Route path="*" element={<Navigate to="/dashboard" replace />} />
 </Routes>
 );
}