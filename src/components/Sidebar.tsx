import { useNavigate } from 'react-router-dom';
import { Bookmark, BoxArrowRight, Boxes } from 'react-bootstrap-icons';
import SafeImage from './SafeImage';
import SidebarItem from './SidebarItem';
import { useAuth } from '../hooks/useAuth';
import logo from '../assets/focalXlogo.png';
import profileimg from '../assets/profile.png';

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <img src={logo} alt="focalX" className="sidebar__logo" />

      <SafeImage src={profileimg} alt="Profile" className="sidebar__avatar" />
      <p className="sidebar__name">
        {user?.first_name} {user?.last_name}
      </p>

      <nav className="sidebar__nav">
        <SidebarItem to="/products" label="Products" icon={<Boxes size={24} />} />
        <SidebarItem label="Favorites" icon={<Bookmark size={16} />} />
        <SidebarItem label="order list" icon={<Bookmark size={16} />} />
      </nav>

      <button type="button" className="sidebar__logout" onClick={handleLogout}>
        Logout <BoxArrowRight size={18} />
      </button>
    </aside>
  );
}