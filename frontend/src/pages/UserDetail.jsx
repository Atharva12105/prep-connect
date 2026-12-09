import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Mail, CalendarDays, ShieldCheck, UserRound } from 'lucide-react';
import api from '../services/api';
import { Loading } from '../components/UI';

const labels = { college:'College', branch:'Branch', study_year:'Study year', graduation_year:'Graduation year', skills:'Skills', career_interests:'Career interests', resume_url:'Resume', company:'Company', designation:'Designation', experience_years:'Experience', linkedin_url:'LinkedIn', bio:'About' };
function value(v) { if (Array.isArray(v)) return v.length ? v.join(', ') : 'Not provided'; if (v === null || v === undefined || v === '') return 'Not provided'; return String(v); }

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api.get(`/users/${id}`).then(r => setUser(r.data.data)).catch(e => setError(e.response?.data?.message || 'Could not load this user.')); }, [id]);
  if (!user && !error) return <Loading/>;
  if (error) return <section className="panel user-error"><p>{error}</p><Link className="secondary" to="/users">Back to users</Link></section>;
  const profile = user.profile || {};
  const fields = user.role === 'STUDENT' ? ['college','branch','study_year','graduation_year','skills','career_interests','resume_url','bio'] : user.role === 'ALUMNI' ? ['company','designation','experience_years','graduation_year','skills','linkedin_url','bio'] : [];
  return <div className="user-detail">
    <Link to="/users" className="back-link"><ArrowLeft size={16}/> All users</Link>
    <section className="user-hero">
      <div className="user-hero-avatar">{user.name?.[0]?.toUpperCase() || <UserRound/>}</div>
      <div className="user-hero-copy"><p className="eyebrow">MEMBER PROFILE</p><h2>{user.name}</h2><p>{user.email}</p><div className="user-pills"><span className="badge">{user.role}</span><span className={`status-pill ${user.is_active?'is-active':'is-inactive'}`}><i/>{user.is_active?'Active':'Inactive'}</span></div></div>
      <div className="user-hero-meta"><span><Mail size={15}/>{user.email}</span><span><CalendarDays size={15}/>Joined {new Date(user.created_at).toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'})}</span><span><ShieldCheck size={15}/>Account status: {user.is_active?'Active':'Inactive'}</span></div>
    </section>
    <div className="user-section-heading"><div><p className="eyebrow">AT A GLANCE</p><h3>{user.role==='ADMIN'?'Account information':'Profile information'}</h3></div></div>
    {fields.length ? <section className="user-info-grid">{fields.map(k=><article className={`user-info-card ${k==='bio'?'wide':''}`} key={k}><span>{labels[k]}</span><p>{value(profile[k])}</p></article>)}</section> : <section className="user-info-grid"><article className="user-info-card"><span>Role</span><p>Administrator</p></article><article className="user-info-card"><span>Account</span><p>{user.is_active?'Enabled':'Disabled'}</p></article></section>}
  </div>;
}
