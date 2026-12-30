import { useState } from 'react';
import { MapPin, GraduationCap, Code2, Edit3 } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';

export default function AboutSkillsSection() {
  const { personal, about, education } = PORTFOLIO_CONFIG;
  const [skillsData, setSkillsData] = useState(PORTFOLIO_CONFIG.skills);
  const [editingSkills, setEditingSkills] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleSkillLevelChange = (catIdx: number, itemIdx: number, newVal: number) => {
    const updated = [...skillsData];
    updated[catIdx].items[itemIdx].level = newVal;
    setSkillsData(updated);
  };

  return (
    <>
      <section id="about" className="reveal-section py-12 lg:py-20 relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#d4af37] via-[#ff6b35] to-[#d8dee9] opacity-40 blur-lg" />
              <div className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-3xl overflow-hidden celestial-glass flex items-center justify-center">
                {!imgError ? (
                  <img
                    src={personal.profileImage}
                    alt="Kashish Jaiswal"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-6">
                    <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-gradient-to-br from-[#d4af37] to-[#ff6b35] flex items-center justify-center font-display text-3xl font-bold text-[#05070f]">
                      KJ
                    </div>
                    <p className="font-display text-lg font-bold text-[#faf6ef]">{personal.name}</p>
                    <p className="text-xs text-[#d4af37] mt-1">IGDTUW • B.Tech ECE-AI</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-bold mb-2">
                01 • About Me
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#faf6ef]">
                Bridging Engineering Rigor & Creative Frontend Craft
              </h2>
            </div>

            <div className="space-y-4 text-[#d8dee9] text-base leading-relaxed">
              {about.paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              {about.highlights.map((item) => (
                <div key={item.label} className="celestial-glass p-4 rounded-2xl">
                  <p className="text-xs text-[#d4af37] uppercase tracking-wider font-semibold">
                    {item.label}
                  </p>
                  <p className="text-sm font-bold text-[#faf6ef] mt-1">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="education" className="reveal-section py-12 lg:py-20 bg-[#0b1124]/40 border-y border-[#d4af37]/15">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-bold mb-2">
              02 • Academic Foundation
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#faf6ef]">
              Education & Coursework
            </h2>
          </div>

          <div className="relative border-l-2 border-[#d4af37]/40 pl-8 ml-3 space-y-10">
            {education.map((edu, idx) => (
              <div key={idx} className="relative celestial-glass rounded-3xl p-6 md:p-8">
                <span className="absolute -left-[43px] top-8 w-5 h-5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#ff6b35] ring-4 ring-[#05070f]" />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono bg-[#d4af37]/15 text-[#f3d27a] border border-[#d4af37]/30">
                    <GraduationCap className="w-4 h-4" /> {edu.period}
                  </span>
                  <span className="text-xs text-[#d8dee9] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#ff6b35]" /> {edu.location}
                  </span>
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-[#faf6ef]">{edu.degree}</h3>
                <p className="text-[#d4af37] font-semibold text-sm md:text-base mt-1 mb-4">{edu.institution}</p>
                <p className="text-sm text-[#d8dee9] mb-5">{edu.notes}</p>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((course) => (
                    <span key={course} className="px-3 py-1 rounded-lg text-xs bg-[#05070f]/80 border border-white/10 text-[#faf6ef]">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="reveal-section py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-bold mb-2">
                03 • Technical Stack
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#faf6ef]">
                Skills & Engineering Proficiencies
              </h2>
            </div>
            <button
              onClick={() => setEditingSkills(!editingSkills)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border border-[#d4af37]/40 text-[#f3d27a] hover:bg-[#d4af37]/15 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              {editingSkills ? 'Done Adjusting' : 'Customize Skill Levels'}
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {skillsData.map((group, catIdx) => (
              <div key={group.category} className="celestial-glass rounded-3xl p-6 md:p-7">
                <h3 className="font-display text-lg font-bold text-[#f3d27a] mb-5 flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-[#ff6b35]" /> {group.category}
                </h3>
                <div className="space-y-4">
                  {group.items.map((skill, itemIdx) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="font-medium text-[#faf6ef]">{skill.name}</span>
                        <span className="font-mono text-xs text-[#d4af37]">{skill.level}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#05070f] overflow-hidden border border-white/5">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#d4af37] to-[#ff6b35] transition-all duration-300"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                      {editingSkills && (
                        <input
                          type="range"
                          min={20}
                          max={100}
                          value={skill.level}
                          onChange={(e) => handleSkillLevelChange(catIdx, itemIdx, Number(e.target.value))}
                          className="w-full mt-2 accent-[#d4af37] cursor-pointer"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
