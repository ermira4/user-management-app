import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import UsersPage from './pages/UsersPage';
import UserDetailsPage from './pages/UserDetailsPage';
import AddUserPage from './pages/AddUserPage';


export default function App() {
  return (
    <div className='min-h-screen bg-gradient-to-b from-gray-900 to gray-8000'>
    <Navbar />
    <Routes>
      <Route path='/' element={<UsersPage />} />
      <Route path="/users/:id" element={<UserDetailsPage />} />
      <Route path="/add" element={<AddUserPage />} />
    </Routes>
    </div>
  );
}
