import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="sidebar">
      <h3>Menu</h3>
      <Link className={location.pathname === '/dashboard' ? 'active' : ''} to="/dashboard">
        Dashboard
      </Link>
      <Link className={location.pathname === '/students' ? 'active' : ''} to="/students">
        Students
      </Link>
      <Link className={location.pathname === '/tasks' ? 'active' : ''} to="/tasks">
        Tasks
      </Link>
    </div>
  );
};

export default Sidebar;