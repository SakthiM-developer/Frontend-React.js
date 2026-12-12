import { NavLink } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {

    const menuItems = [
        { icon: '⌂', label: 'Home', path: '/home' },
        { icon: '▦', label: 'Dashboard', path: '/app/dashboard' },
        { icon: '▤', label: 'Projects', path: '/app/projects' },
        { icon: '☑', label: 'Tasks', path: '/app/tasks' },
        { icon: '◷', label: 'Reporting', path: '/app/reporting' },
        { icon: '♙', label: 'Users', path: '/app/users' }
    ];

    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <span className="logo-icon">●</span>
                <h3>User Management</h3>
            </div>

            <input
                type="text"
                className="sidebar-search"
                placeholder="⌕  Search"
            />

            <nav className="sidebar-menu">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.label}
                        to={item.path}
                        className={({ isActive }) =>
                            `menu-item ${isActive ? 'selected' : ''}`
                        }
                    >
                        <span>{item.icon}</span>
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-bottom">
                <div className="menu-item">◎ Support</div>
                <div className="menu-item">⚙ Settings</div>

                <div className="profile-card">
                    <div className="profile-avatar">S</div>
                    <div>
                        <strong>Sakthi</strong>
                        <small>Admin</small>
                    </div>
                </div>
            </div>

        </aside>
    );
}

export default Sidebar;