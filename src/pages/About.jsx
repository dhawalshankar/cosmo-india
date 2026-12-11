import { useContext } from 'react';
import { ArrowRight, Award, BookOpen, Calendar, PenLine } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DarkModeContext } from '../context/DarkModeContext';

const About = () => {
  const { darkMode } = useContext(DarkModeContext);
  const accent = '#c0392b';
  const saffron = '#d4450c';
  const ink = darkMode ? '#f0e8dc' : '#1a1209';
  const paper = darkMode ? '#141210' : '#fdf6ee';
  const muted = darkMode ? 'rgba(240,232,220,0.78)' : 'rgba(26,18,9,0.7)';
  const rule = darkMode ? 'rgba(192,57,43,0.28)' : 'rgba(160,40,20,0.18)';

  const leaders = [
    {
      name: 'Shri Rajkumar Ratnapriya',
      title: 'Founder',
      image: '/nana.jpeg',
      icon: BookOpen,
      bio: 'A lifelong student and writer of astrology, literature, and Indian thought, Shri Rajkumar Ratnapriya established Cosmo India Prakashan in 1982. His writing appeared in publications including Sarita and Dainik Jagran. In the 1990s, readers followed his “Swami Sansari” column in the Cosmo India Prakashan magazine; he also wrote poetry under the name Viyogi. Alongside his literary and astrological work, he served as head of Lok Seva Sangh.',
      distinction: 'Writer, astrologer, and steward of the founding vision',
    },
    {
      name: 'Dhawal Shukla',
      title: 'Co-Founder & Chief Executive Officer',
      image: '/dhawal.jpg',
      icon: PenLine,
      bio: 'An electronics engineer, writer, and poet from Kanpur, Dhawal Shukla has published essays and poetry in Amar Ujala and is the author of Sacred Dwelling. As Co-Founder and Chief Executive Officer, he leads the present-day revival of Cosmo India Prakashan, carrying its publishing heritage into a considered digital era.',
      distinction: 'Leading the contemporary revival of the publishing house',
    },
  ];

  return (
    <main style={{
      minHeight: '100vh',
      background: paper,
      color: ink,
      fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif",
      paddingTop: '5.5rem',
    }}>
      <style>{`
        .cip-about * { box-sizing: border-box; }
        .cip-about .cip-about-serif { font-family: 'Playfair Display', Georgia, serif; }
        .cip-about .cip-about-yatra { font-family: 'Yatra One', serif; }
        .cip-about a:focus-visible { outline: 2px solid ${saffron}; outline-offset: 3px; }
        @media (max-width: 700px) {
          .cip-about-leader { grid-template-columns: 1fr !important; }
          .cip-about-photo { min-height: 280px !important; }
        }
      `}</style>
      <div className="cip-about">
        <header style={{
          padding: '6.5rem 1.5rem 5rem',
          textAlign: 'center',
          background: darkMode
            ? 'radial-gradient(ellipse 90% 70% at 48% 38%, #2e0c07 0%, #141210 55%, #0e0c0a 100%)'
            : 'radial-gradient(ellipse 110% 85% at 46% 35%, #fdd8a8 0%, #f9c88a 18%, #fde8c8 45%, #fdf6ee 100%)',
        }}>
          <p className="cip-about-yatra" style={{ color: accent, letterSpacing: '0.12em', marginBottom: '1rem' }}>
            संस्थापक एवं नेतृत्व
          </p>
          <h1 className="cip-about-serif" style={{
            color: ink,
            fontSize: 'clamp(2.4rem, 6vw, 4.5rem)',
            lineHeight: 1.08,
            margin: '0 auto 1.25rem',
            maxWidth: '850px',
          }}>
            A House Built on the <em style={{ color: accent }}>Written Word.</em>
          </h1>
          <p style={{ color: muted, fontSize: '1.05rem', lineHeight: 1.8, maxWidth: '660px', margin: '0 auto' }}>
            Founded in 1982, Cosmo India Prakashan is carried forward by the people who established its purpose and those entrusted with its renewal.
          </p>
        </header>

        <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '4.5rem 1.5rem 6rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingBottom: '1.25rem', borderBottom: `1px solid ${rule}`, marginBottom: '2.5rem' }}>
            <Calendar aria-hidden="true" style={{ color: accent, flexShrink: 0 }} />
            <div>
              <p className="cip-about-yatra" style={{ color: accent, margin: '0 0 3px', fontSize: '0.78rem', letterSpacing: '0.12em' }}>स्थापना — 1982</p>
              <h2 className="cip-about-serif" style={{ color: ink, margin: 0, fontSize: '1.8rem' }}>Leadership &amp; Stewardship</h2>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1.25rem' }}>
            {leaders.map((leader, index) => {
              const Icon = leader.icon;
              return (
                <article key={leader.name} className="cip-about-leader" style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(240px, 0.8fr) minmax(0, 1.2fr)',
                  border: `1px solid ${rule}`,
                  background: darkMode ? 'linear-gradient(120deg,#1c1410 0%,#141210 100%)' : 'linear-gradient(120deg,#ffffff 0%,#fff8f2 100%)',
                }}>
                  <div className="cip-about-photo" style={{ minHeight: '340px', position: 'relative', overflow: 'hidden', order: index === 0 ? 0 : 1 }}>
                    <img src={leader.image} alt={leader.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: index === 0 ? 'linear-gradient(to right, transparent 55%, #14121030)' : 'linear-gradient(to left, transparent 55%, #14121030)' }} />
                  </div>
                  <div style={{ padding: 'clamp(1.5rem,4vw,3rem)', display: 'flex', flexDirection: 'column', justifyContent: 'center', order: index === 0 ? 1 : 0 }}>
                    <p className="cip-about-yatra" style={{ color: accent, margin: '0 0 0.5rem', letterSpacing: '0.08em', fontSize: '0.86rem' }}>{leader.title}</p>
                    <h3 className="cip-about-serif" style={{ color: ink, fontSize: 'clamp(1.5rem,3vw,2rem)', lineHeight: 1.15, margin: '0 0 1rem' }}>{leader.name}</h3>
                    <p style={{ color: muted, fontSize: '0.98rem', lineHeight: 1.85, margin: '0 0 1.25rem' }}>{leader.bio}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', color: muted, fontSize: '0.86rem' }}>
                      <Icon aria-hidden="true" style={{ width: '1rem', height: '1rem', color: accent, flexShrink: 0 }} />
                      {leader.distinction}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: `1px solid ${rule}`, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
            <p style={{ color: muted, lineHeight: 1.7, margin: 0 }}>
              Read the milestones behind the house, from its founding magazine to its present-day revival.
            </p>
            <Link to="/legacy" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', color: accent, fontWeight: 600, textDecoration: 'none' }}>
              Explore our history <ArrowRight aria-hidden="true" style={{ width: '1rem', height: '1rem' }} />
            </Link>
          </div>
          <div aria-hidden="true" style={{ height: '2px', marginTop: '2.5rem', background: `linear-gradient(90deg,transparent,${accent} 30%,${saffron} 70%,transparent)` }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: muted, fontSize: '0.86rem', marginTop: '1.25rem' }}>
            <Award aria-hidden="true" style={{ width: '1rem', height: '1rem', color: accent }} />
            Independent publishing, grounded in a living Indian literary tradition since 1982.
          </div>
        </section>
      </div>
    </main>
  );
};

export default About;
