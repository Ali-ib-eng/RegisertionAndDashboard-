import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="p-4">
      <h2>Welcome {user?.first_name}</h2>
      <button className="btn btn-dark" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}