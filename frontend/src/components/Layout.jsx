import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, MessageCircle, HelpCircle, Building2, Users, GraduationCap, LogOut, Shield } from 'lucide-react';

const items = { STUDENT: [['Dashboard','/dashboard',LayoutDashboard],['Discussions','/discussions',MessageCircle],['Questions','/questions',HelpCircle],['Companies','/companies',Building2],['Alumni','/alumni',GraduationCap]], ALUMNI: [['Dashboard','/dashboard',LayoutDashboard],['Discussions','/discussions',MessageCircle],['Questions','/questions',HelpCircle],['Companies','/companies',Building2]], ADMIN: [['Dashboard','/dashboard',LayoutDashboard],['Users','/users',Users],['Companies','/companies',Building2],['Discussions','/discussions',MessageCircle],['Questions','/questions',HelpCircle]] };

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const links = items[user.role];
  const adminUsers = user.role === 'ADMIN' && (pathname === '/users' || pathname.startsWith('/users/'));
  return <div className="shell"><aside><NavLink className="brand" to="/dashboard"><span>✦</span> PrepConnect</NavLink><small>CAREER COMMUNITY</small><nav>{links.map(([label,to,Icon]) => <NavLink key={to} to={to}><Icon size={18}/>{label}</NavLink>)}</nav><div className="sidebar-bottom"><NavLink to="/profile"><span className="avatar">{user.name[0]}</span>{user.name}</NavLink><button className="nav-button" onClick={() => { logout(); navigate('/login'); }}><LogOut size={18}/> Sign out</button></div></aside><main className={adminUsers ? 'admin-main' : ''}>{!adminUsers && <header><div><p className="eyebrow">{user.role === 'ADMIN' ? <><Shield size={14}/> ADMINISTRATION</> : user.role === 'ALUMNI' ? 'ALUMNI NETWORK' : 'STUDENT PORTAL'}</p><h1>Good to see you, {user.name.split(' ')[0]}.</h1></div><NavLink className="profile-chip" to="/profile"><span className="avatar">{user.name[0]}</span> Profile</NavLink></header>}<Outlet/></main></div>;
}
