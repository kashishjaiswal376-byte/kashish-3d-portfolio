import { useState } from 'react';
import Tilt from 'react-parallax-tilt';
import { Code2, Briefcase, Mail, Download, ExternalLink, Eye, Send, Edit3, Plus } from 'lucide-react';
import { PORTFOLIO_CONFIG, type ProjectItem } from '../data/portfolioData';

export default function ProjectsContactSection({ onSelectProject }: { onSelectProject: (p: ProjectItem) => void }) {
  const { personal, projects, experience } = PORTFOLIO_CONFIG;
  const [cat, setCat] = useState('All');
  const [schedule, setSchedule] = useState(PORTFOLIO_CONFIG.dailySchedule);
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [learning, setLearning] = useState(PORTFOLIO_CONFIG.currentlyLearning);
  const [editLearn, setEditLearn] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [msg, setMsg] = useState('');

  const filtered = cat === 'All' ? projects : projects.filter((p) => p.category === cat);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2 || !form.email.includes('@') || form.message.trim().length < 10) {
      setMsg('Please enter a valid name, email, and message (min 10 chars).');
      return;
    }
    if (PORTFOLIO_CONFIG.formspreeEndpoint.includes('YOUR_FORMSPREE_ID')) {
      setMsg('Add your Formspree ID in src/data/portfolioData.ts or email ' + personal.email);
      return;
    }
    setMsg('Sending...');
    const res = await fetch(PORTFOLIO_CONFIG.formspreeEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(form),
    });
    setMsg(res.ok ? 'Message sent successfully!' : 'Error sending. Email ' + personal.email);
    if (res.ok) setForm({ name: '', email: '', message: '' });
  };

  return (
    <>
      <section id="projects" className="reveal-section py-12 lg:py-20 bg-[#0b1124]/40 border-y border-[#d4af37]/15">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#faf6ef]">Featured Projects</h2>
            <div className="flex flex-wrap gap-2">
              {['All', 'Frontend', 'Full Stack', 'AI & Systems'].map((c) => (
                <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${cat === c ? 'bg-gradient-to-r from-[#d4af37] to-[#ff6b35] text-[#05070f]' : 'bg-[#05070f] text-[#d8dee9] border border-white/10'}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {filtered.map((p) => (
              <Tilt
                key={p.id}
                tiltMaxAngleX={7}
                tiltMaxAngleY={7}
                glareEnable={true}
                glareMaxOpacity={0.18}
                glareColor="#d4af37"
                glareBorderRadius="24px"
              >
                <div className="celestial-glass rounded-3xl overflow-hidden flex flex-col justify-between h-full">
                  <div>
                    <img src={p.image} alt={p.title} className="w-full h-44 object-cover opacity-80" />
                    <div className="p-6">
                      <span className="text-xs text-[#f3d27a] font-semibold">{p.category}</span>
                      <h3 className="font-display text-xl font-bold mt-1 mb-2">{p.title}</h3>
                      <p className="text-sm text-[#d8dee9] mb-4">{p.shortDescription}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {p.technologies.map((t) => (<span key={t} className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#05070f] text-[#f3d27a]">{t}</span>))}
                      </div>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 border-t border-white/10 flex justify-between items-center text-xs">
                    <button onClick={() => onSelectProject(p)} className="inline-flex items-center gap-1 font-bold text-[#f3d27a] cursor-pointer"><Eye className="w-4 h-4" /> Details</button>
                    <div className="flex gap-3">
                      <a href={p.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#d4af37]"><Code2 className="w-4 h-4" /> Code</a>
                      <a href={p.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#d4af37]"><ExternalLink className="w-4 h-4" /> Live</a>
                    </div>
                  </div>
                </div>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="reveal-section py-12 lg:py-20 max-w-5xl mx-auto px-6 space-y-5">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-10">Experience & Milestones</h2>
        {experience.map((e, i) => (
          <div key={i} className="celestial-glass rounded-3xl p-6">
            <div className="flex justify-between text-xs text-[#d4af37] font-mono mb-1"><span>{e.type}</span><span>{e.period}</span></div>
            <h3 className="font-display text-xl font-bold">{e.title}</h3>
            <p className="text-sm text-[#f3d27a] mb-2">{e.organization}</p>
            <p className="text-sm text-[#d8dee9]">{e.description}</p>
          </div>
        ))}
      </section>

      <section id="schedule" className="reveal-section py-12 lg:py-20 bg-[#0b1124]/40 border-y border-[#d4af37]/15">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-display text-2xl font-bold">Daily Schedule</h2>
              <button onClick={() => { setSchedule([...schedule, { time: '08:00 PM', title: 'Focus Block', category: 'Coding', detail: 'Edit me' }]); setEditIdx(schedule.length); }} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs bg-[#d4af37]/20 text-[#f3d27a] cursor-pointer"><Plus className="w-3.5 h-3.5" /> Add</button>
            </div>
            {schedule.map((s, idx) => (
              <div key={idx} className="celestial-glass rounded-2xl p-4 flex justify-between items-start gap-3">
                {editIdx === idx ? (
                  <div className="w-full space-y-2">
                    <input value={s.time} onChange={(e) => { const c = [...schedule]; c[idx].time = e.target.value; setSchedule(c); }} className="px-2 py-1 rounded bg-[#05070f] text-xs mr-2 border border-[#d4af37]/40" />
                    <input value={s.title} onChange={(e) => { const c = [...schedule]; c[idx].title = e.target.value; setSchedule(c); }} className="px-2 py-1 rounded bg-[#05070f] text-xs border border-[#d4af37]/40" />
                    <button onClick={() => setEditIdx(null)} className="ml-2 px-3 py-1 rounded bg-[#d4af37] text-[#05070f] text-xs font-bold cursor-pointer">Save</button>
                  </div>
                ) : (
                  <>
                    <div>
                      <p className="text-xs font-mono text-[#d4af37]">{s.time} • {s.category}</p>
                      <h3 className="font-bold text-base">{s.title}</h3>
                      <p className="text-xs text-[#d8dee9]">{s.detail}</p>
                    </div>
                    <button onClick={() => setEditIdx(idx)} className="p-1.5 text-[#d8dee9] hover:text-[#d4af37] cursor-pointer"><Edit3 className="w-4 h-4" /></button>
                  </>
                )}
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-display text-2xl font-bold">Currently Learning</h2>
              <button onClick={() => setEditLearn(!editLearn)} className="px-3 py-1 rounded-full text-xs border border-[#d4af37]/40 text-[#f3d27a] cursor-pointer">{editLearn ? 'Done' : 'Edit'}</button>
            </div>
            {learning.map((l, idx) => (
              <div key={l.topic} className="celestial-glass rounded-2xl p-5">
                <div className="flex justify-between text-sm font-bold mb-1"><span>{l.topic}</span><span className="text-[#d4af37]">{l.progress}%</span></div>
                <p className="text-xs text-[#d8dee9] mb-2">{l.note}</p>
                <div className="h-2 rounded-full bg-[#05070f] overflow-hidden"><div className="h-full bg-gradient-to-r from-[#f3d27a] to-[#ff6b35]" style={{ width: `${l.progress}%` }} /></div>
                {editLearn && <input type="range" min={10} max={100} value={l.progress} onChange={(e) => { const c = [...learning]; c[idx].progress = Number(e.target.value); setLearning(c); }} className="w-full mt-2 accent-[#d4af37]" />}
              </div>
            ))}
          </div>
        </div>
      </section>

            <section id="resume" className="reveal-section py-12 lg:py-20 max-w-4xl mx-auto px-6">
        <div className="celestial-glass rounded-3xl p-10 text-center space-y-5">
          <h2 className="font-display text-3xl font-bold">Download My Resume</h2>
          <p className="text-sm text-[#d8dee9] max-w-lg mx-auto">
            IGDTUW B.Tech ECE with Artificial Intelligence coursework, projects, and technical skills in PDF format.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={personal.resumePdfPath}
              download="Kashish_Jaiswal_Resume.pdf"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm text-[#05070f] bg-gradient-to-r from-[#d4af37] to-[#ff6b35]"
            >
              <Download className="w-4 h-4" /> Download Resume (PDF)
            </a>
            <a
              href={personal.resumePdfPath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm border border-[#d4af37]/40"
            >
              <ExternalLink className="w-4 h-4" /> Open PDF
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="reveal-section py-12 lg:py-20 bg-[#0b1124]/40 border-t border-[#d4af37]/15">
        <div className="max-w-5xl mx-auto px-6 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-3xl font-bold">Let’s Connect</h2>
            <p className="text-sm text-[#d8dee9]">
              Open to Frontend, Full-Stack & Software Development Internships.
            </p>
            <a href={`mailto:${personal.email}`} className="flex items-center gap-2 text-sm hover:text-[#d4af37]">
              <Mail className="w-4 h-4 text-[#d4af37]" /> {personal.email}
            </a>
            <a href={personal.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm hover:text-[#d4af37]">
              <Code2 className="w-4 h-4 text-[#d4af37]" /> GitHub
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm hover:text-[#d4af37]">
              <Briefcase className="w-4 h-4 text-[#d4af37]" /> LinkedIn
            </a>
          </div>

          <form onSubmit={onSubmit} className="lg:col-span-7 celestial-glass rounded-3xl p-6 space-y-4">
            <input
              type="text"
              placeholder="Your Name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-[#05070f] border border-white/10 text-sm"
            />
            <input
              type="email"
              placeholder="Email Address *"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-[#05070f] border border-white/10 text-sm"
            />
            <textarea
              rows={4}
              placeholder="Message *"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-[#05070f] border border-white/10 text-sm"
            />
            {msg && <p className="text-xs text-[#f3d27a]">{msg}</p>}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm text-[#05070f] bg-gradient-to-r from-[#d4af37] to-[#ff6b35] cursor-pointer"
            >
              <Send className="w-4 h-4" /> Send Message
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
