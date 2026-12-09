import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BriefcaseBusiness, Building2, CalendarDays } from 'lucide-react';
import api from '../services/api';
import { Loading } from '../components/UI';
import { useAuth } from '../context/AuthContext';

const dateText = value => value ? new Date(value).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : '';
export default function ExperienceDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [experience, setExperience] = useState(null);
  const [error, setError] = useState('');
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [question, setQuestion] = useState({ title: '', description: '' });
  const [replyDrafts, setReplyDrafts] = useState({});
  const [questionError, setQuestionError] = useState('');
  const [questionSaved, setQuestionSaved] = useState(false);
  const [replyErrors, setReplyErrors] = useState({});
  const loadQuestions = async experienceId => { const r = await api.get('/questions', { params: { experience_id: experienceId } }); setQuestions(r.data.data); const entries = await Promise.all(r.data.data.map(async q => [q.id, (await api.get(`/questions/${q.id}/answers`)).data.data])); setAnswers(Object.fromEntries(entries)); };
  useEffect(() => { api.get(`/experiences/${id}`).then(async r => { setExperience(r.data.data); await loadQuestions(r.data.data.id); }).catch(e => setError(e.response?.data?.message || 'Could not load this interview experience.')); }, [id]);
  const ask = async e => { e.preventDefault(); setQuestionError(''); setQuestionSaved(false); try { await api.post('/questions', { ...question, category: 'Interview experience', experience_id: experience.id }); setQuestion({ title: '', description: '' }); setQuestionSaved(true); await loadQuestions(experience.id); } catch (e) { setQuestionError(e.response?.data?.message || 'Could not submit your question.'); } };
  const reply = async (e, questionId) => { e.preventDefault(); setReplyErrors(prev => ({ ...prev, [questionId]: '' })); try { await api.post(`/questions/${questionId}/answers`, { content: replyDrafts[questionId] }); setReplyDrafts(prev => ({ ...prev, [questionId]: '' })); await loadQuestions(experience.id); } catch (e) { setReplyErrors(prev => ({ ...prev, [questionId]: e.response?.data?.message || 'Could not post your reply.' })); } };
  if (!experience && !error) return <Loading/>;
  if (error) return <section className="panel user-error"><p>{error}</p><Link className="secondary" to="/companies">Back to companies</Link></section>;
  return <div className="experience-detail-page">
    <Link to={`/companies/${experience.company_id}`} className="back-link"><ArrowLeft size={16}/> Back to {experience.company_name}</Link>
    <article className="experience-detail-card">
      <div className="experience-detail-top"><span className="experience-company-label"><Building2 size={15}/><Link to={`/companies/${experience.company_id}`}>{experience.company_name}</Link>{experience.industry&&<span>· {experience.industry}</span>}</span><span className={`experience-difficulty ${experience.difficulty?.toLowerCase()}`}>{experience.difficulty}</span></div>
      <p className="eyebrow">INTERVIEW EXPERIENCE</p><h2>{experience.job_role}</h2>
      <div className="experience-detail-meta"><span><BriefcaseBusiness size={15}/>{experience.experience_type||'Interview'}</span><span><CalendarDays size={15}/>{dateText(experience.created_at)}</span><span>Shared by {experience.author_name}</span></div>
      <div className="experience-detail-content">
        <section><h3>Interview rounds</h3><p>{experience.interview_rounds}</p></section>
        {experience.technical_questions&&<section><h3>Technical questions</h3><p>{experience.technical_questions}</p></section>}
        {experience.hr_questions&&<section><h3>HR questions</h3><p>{experience.hr_questions}</p></section>}
        <section><h3>Preparation tips</h3><p>{experience.preparation_tips}</p></section>
        {experience.advice&&<section><h3>Advice for candidates</h3><p>{experience.advice}</p></section>}
      </div>
    </article>
    <section className="experience-questions"><div className="company-section-title"><div><p className="eyebrow">FOLLOW-UP</p><h3>Questions about this experience</h3></div><span>{questions.length} {questions.length===1?'question':'questions'}</span></div>
      {user.role==='STUDENT'&&<form className="experience-ask-form" onSubmit={ask}><h4>Ask the alumni about this interview</h4><label>Question title<input required minLength="5" maxLength="180" value={question.title} onChange={e=>setQuestion({...question,title:e.target.value})} placeholder="What would you like to know?"/></label><label>Add context<textarea required minLength="10" value={question.description} onChange={e=>setQuestion({...question,description:e.target.value})} placeholder="Share enough detail so the alumni can help."/></label>{questionError&&<p className="alert">{questionError}</p>}{questionSaved&&<p className="success">Your question was posted.</p>}<button className="primary">Ask question</button></form>}
      {questions.length ? <div className="experience-question-list">{questions.map(q=><article className="experience-question-card" key={q.id}><div className="experience-question-heading"><div><h4>{q.title}</h4><p>Asked by {q.student_name} · {new Date(q.created_at).toLocaleDateString()}</p></div><span className={`badge ${q.status?.toLowerCase()}`}>{q.status||'OPEN'}</span></div><p className="experience-question-body">{q.description}</p><div className="experience-answer-list">{answers[q.id]?.length ? answers[q.id].map(a=><article className="answer-card" key={a.id}><div className="answer-byline"><strong>{a.author_name}</strong><span className="badge">{a.role}</span>{a.is_accepted&&<span className="accepted badge">Accepted answer</span>}</div><p>{a.content}</p></article>) : <p className="muted">No replies yet.</p>}</div>{['ALUMNI','ADMIN'].includes(user.role)&&<form className="answer-form" onSubmit={e=>reply(e,q.id)}><label htmlFor={`experience-reply-${q.id}`}>Reply to this question</label><textarea id={`experience-reply-${q.id}`} required minLength="5" value={replyDrafts[q.id]||''} onChange={e=>setReplyDrafts({...replyDrafts,[q.id]:e.target.value})} placeholder="Share guidance about this interview…"/>{replyErrors[q.id]&&<p className="alert">{replyErrors[q.id]}</p>}<button className="secondary">Post reply</button></form>}</article>)}</div> : <p className="experience-no-questions">No questions have been asked about this experience yet.</p>}
    </section>
  </div>;
}
