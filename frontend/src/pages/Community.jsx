import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Loading, Empty, Modal, fmt } from '../components/UI';

const config = {
  discussions: { title: 'Discussions', add: 'Start discussion', fields: [['title','Title'],['category','Category'],['content','What would you like to discuss?']] },
  questions: { title: 'Questions & answers', add: 'Ask a question', fields: [['title','Your question'],['category','Category'],['description','Add context so alumni can help']] },
  experiences: { title: 'Interview experiences', add: 'Share experience' }
};
const blankForm = () => ({ category: 'General', difficulty: 'Medium' });

export default function Community({ type }) {
  const { user } = useAuth();
  const [rows, setRows] = useState();
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(blankForm);
  const [err, setErr] = useState('');
  const [openAnswers, setOpenAnswers] = useState({});
  const [answers, setAnswers] = useState({});
  const [answerDrafts, setAnswerDrafts] = useState({});
  const [answerErrors, setAnswerErrors] = useState({});
  const load = () => { setRows(); api.get('/' + type, { params: { search } }).then(r => setRows(r.data.data)).catch(() => setRows([])); };
  useEffect(load, [type, search]);
  useEffect(() => { if (type === 'experiences' && modal) api.get('/companies').then(r => setCompanies(r.data.data)).catch(() => setCompanies([])); }, [type, modal]);
  if (type === 'mentorship') return <Mentorship/>;
  const c = config[type];
  const canCreate = type === 'discussions' || (type === 'questions' && user.role === 'STUDENT') || (type === 'experiences' && ['ALUMNI','ADMIN'].includes(user.role));
  const create = async e => {
    e.preventDefault(); setErr('');
    try { await api.post('/' + type, form); setModal(false); setForm(blankForm()); load(); }
    catch (e) { setErr(e.response?.data?.message || 'Could not save this item.'); }
  };
  const toggleAnswers = async questionId => {
    const opening = !openAnswers[questionId];
    setOpenAnswers(prev => ({ ...prev, [questionId]: opening }));
    if (opening && !answers[questionId]) {
      try { const r = await api.get(`/questions/${questionId}/answers`); setAnswers(prev => ({ ...prev, [questionId]: r.data.data })); }
      catch { setAnswerErrors(prev => ({ ...prev, [questionId]: 'Could not load replies.' })); }
    }
  };
  const reply = async (e, questionId) => {
    e.preventDefault(); setAnswerErrors(prev => ({ ...prev, [questionId]: '' }));
    try { await api.post(`/questions/${questionId}/answers`, { content: answerDrafts[questionId] }); const r = await api.get(`/questions/${questionId}/answers`); setAnswers(prev => ({ ...prev, [questionId]: r.data.data })); setAnswerDrafts(prev => ({ ...prev, [questionId]: '' })); load(); }
    catch (e) { setAnswerErrors(prev => ({ ...prev, [questionId]: e.response?.data?.message || 'Could not post your reply.' })); }
  };
  return <>
    <div className="page-title"><div><p className="eyebrow">{type === 'experiences' ? 'PLACEMENT INTELLIGENCE' : 'COMMUNITY'}</p><h2>{c.title}</h2><p>{type === 'experiences' ? 'Read interview experiences shared by alumni and administrators.' : 'Search, learn, and contribute to the PrepConnect community.'}</p></div>{canCreate && <button className="primary" onClick={() => { setErr(''); setModal(true); }}>+ {c.add}</button>}</div>
    <div className="toolbar"><input placeholder={`Search ${type}…`} value={search} onChange={e => setSearch(e.target.value)}/></div>
    {!rows ? <Loading/> : rows.length ? <section className="list">{rows.map(x => type === 'questions' ? <article className="content-card" key={x.id}><div className="card-top"><span className="badge">{x.category}</span><span>{fmt(x.created_at)}</span></div><h3>{x.title}</h3><p>{x.description}</p><footer><span>{x.student_name} · {x.answer_count} {x.answer_count === 1 ? 'reply' : 'replies'}</span><button className="text-button" onClick={() => toggleAnswers(x.id)}>{openAnswers[x.id] ? 'Hide replies' : 'View replies / reply'}</button></footer>{openAnswers[x.id] && <div className="question-replies">{answerErrors[x.id] && <p className="alert">{answerErrors[x.id]}</p>}{answers[x.id] ? answers[x.id].length ? answers[x.id].map(a => <article className="answer-card" key={a.id}><div className="answer-byline"><strong>{a.author_name}</strong><span className="badge">{a.role}</span>{a.is_accepted && <span className="accepted badge">Accepted answer</span>}</div><p>{a.content}</p></article>) : <p className="muted">No replies yet. Alumni can share guidance here.</p> : <Loading/>}{['ALUMNI','ADMIN'].includes(user.role) && <form className="answer-form" onSubmit={e => reply(e, x.id)}><label htmlFor={`answer-${x.id}`}>Your reply</label><textarea id={`answer-${x.id}`} required minLength="5" value={answerDrafts[x.id] || ''} onChange={e => setAnswerDrafts(prev => ({ ...prev, [x.id]: e.target.value }))} placeholder="Share a helpful answer…"/>{answerErrors[x.id] && <p className="alert">{answerErrors[x.id]}</p>}<button className="secondary">Post reply</button></form>}</div>}</article> : type === 'experiences' ? <article className="content-card experience-feed-card" key={x.id}><div className="card-top"><span className="badge">{x.difficulty}</span><span>{fmt(x.created_at)}</span></div><h3>{x.company_name} · {x.job_role}</h3><p>{x.preparation_tips}</p><footer><span>Shared by {x.author_name}</span><span>{x.experience_type || 'Interview experience'}</span></footer><details className="experience-more"><summary>Read full experience</summary><div><b>Interview rounds</b><p>{x.interview_rounds}</p>{x.technical_questions && <><b>Technical questions</b><p>{x.technical_questions}</p></>}{x.hr_questions && <><b>HR questions</b><p>{x.hr_questions}</p></>}{x.advice && <><b>Advice</b><p>{x.advice}</p></>}</div></details></article> : <article className="content-card" key={x.id}><div className="card-top"><span className="badge">{x.category}</span><span>{fmt(x.created_at)}</span></div><h3>{x.title}</h3><p>{x.content}</p><footer><span>{x.author_name} · {x.comment_count} comments</span></footer></article>)}</section> : <Empty>No {type} match that search yet.</Empty>}
    {modal && <Modal title={c.add} onClose={() => setModal(false)}><form onSubmit={create}>{type === 'experiences' ? <><label>Company<select required value={form.company_id || ''} onChange={e => setForm({ ...form, company_id: e.target.value })}><option value="">Choose a company</option>{companies.map(company => <option key={company.id} value={company.id}>{company.name}</option>)}</select></label><label>Job role<input required value={form.job_role || ''} onChange={e => setForm({ ...form, job_role: e.target.value })}/></label><label>Experience type<input value={form.experience_type || ''} onChange={e => setForm({ ...form, experience_type: e.target.value })} placeholder="Internship, full time, campus placement…"/></label><label>Difficulty<select value={form.difficulty} onChange={e => setForm({ ...form, difficulty: e.target.value })}><option>Easy</option><option>Medium</option><option>Hard</option></select></label>{[['interview_rounds','Interview rounds'],['technical_questions','Technical questions'],['hr_questions','HR questions'],['preparation_tips','Preparation tips'],['advice','Advice for candidates']].map(([key,label]) => <label key={key}>{label}<textarea required={['interview_rounds','preparation_tips'].includes(key)} minLength={key==='interview_rounds'||key==='preparation_tips'?10:undefined} value={form[key] || ''} onChange={e => setForm({ ...form, [key]: e.target.value })}/></label>)}</> : c.fields.map(([key,label]) => <label key={key}>{label}<textarea required value={form[key] || ''} onChange={e => setForm({ ...form, [key]: e.target.value })}/></label>)}{err && <p className="alert">{err}</p>}<button className="primary">Publish</button></form></Modal>}
  </>;
}

function Mentorship() { const { user } = useAuth(); const [rows,setRows]=useState(); useEffect(()=>api.get('/mentorship').then(r=>setRows(r.data.data)).catch(()=>setRows([])),[]); if(!rows)return <Loading/>; return <><div className="page-title"><div><p className="eyebrow">CONNECTIONS</p><h2>Mentorship</h2><p>Meaningful guidance starts with a conversation.</p></div></div>{rows.length?<section className="list">{rows.map(x=><article className="content-card" key={x.id}><div className="card-top"><span className={'badge '+x.status.toLowerCase()}>{x.status}</span><span>{fmt(x.created_at)}</span></div><h3>{user.role==='ALUMNI'?x.student_name:x.alumni_name}</h3><p>{x.message}</p><footer>{x.company} · {x.designation}</footer></article>)}</section>:<Empty>No mentorship requests yet. Find an alumnus in the directory to begin.</Empty>}</>; }
