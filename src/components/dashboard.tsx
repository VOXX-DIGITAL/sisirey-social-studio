import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  CirclePlus,
  Clock3,
  ExternalLink,
  FolderKanban,
  Instagram,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  Plus,
  Settings2,
  Sparkles,
  Video,
} from "lucide-react";
import { signOut } from "@/app/actions";
import GitHubProjectImporter from "@/components/github-project-importer";

type Project = {
  id: string;
  name: string;
  summary: string | null;
  website_url: string | null;
  source_url: string | null;
  primary_language: string | null;
  stars_count: number | null;
  repo_topics: string[] | null;
};

export default function Dashboard({ email, projects }: { email: string; projects: Project[] }) {
  const initials = email.slice(0, 1).toUpperCase() || "S";
  const projectCount = String(projects.length).padStart(2, "0");

  return (
    <main className="studio-shell">
      <aside className="sidebar">
        <a className="studio-brand" href="/" aria-label="Sisirey Social Studio home"><span className="brand-mark">S</span><span>SISIREY <i>SOCIAL STUDIO</i></span></a>
        <div className="workspace-label">YOUR WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="nav-link active" href="/"><LayoutDashboard size={18} strokeWidth={1.7} /><span>Overview</span></a>
          <a className="nav-link" href="#portfolio"><FolderKanban size={18} strokeWidth={1.7} /><span>Projects</span><span className="nav-count">{projects.length}</span></a>
          <a className="nav-link disabled-link" href="#calendar"><CalendarDays size={18} strokeWidth={1.7} /><span>Content calendar</span><span className="soon-tag">SOON</span></a>
        </nav>
        <div className="sidebar-divider" />
        <div className="workspace-label">CREATE & SHARE</div>
        <div className="nav-link disabled-link" aria-disabled="true"><Sparkles size={18} strokeWidth={1.7} /><span>Caption studio</span><span className="soon-tag">SOON</span></div>
        <div className="nav-link disabled-link" aria-disabled="true"><Video size={18} strokeWidth={1.7} /><span>Reels & media</span><span className="soon-tag">SOON</span></div>
        <div className="sidebar-bottom">
          <div className="connected-card"><div className="connected-icon"><Instagram size={17} /></div><div><strong>Instagram</strong><span>Connect after setup</span></div><span className="connect-dot" /></div>
          <div className="nav-link disabled-link" aria-disabled="true"><Settings2 size={18} strokeWidth={1.7} /><span>Settings</span><span className="soon-tag">SOON</span></div>
          <div className="profile-row"><div className="avatar">{initials}</div><div className="profile-text"><strong>Sisirey Studio</strong><span>{email}</span></div><form action={signOut}><button className="icon-button signout" title="Sign out" aria-label="Sign out"><LogOut size={17} /></button></form></div>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar"><div className="crumb">Studio <span>/</span> <strong>Overview</strong></div><div className="topbar-right"><span className="local-badge"><span /> PRIVATE WORKSPACE</span><div className="avatar top-avatar">{initials}</div></div></header>
        <div className="dashboard-content">
          <div className="welcome-row"><div><div className="eyebrow">SUNDAY, DECEMBER 6, 2026 <span className="welcome-spark">✳</span></div><h1>Your work,<br className="mobile-break" /> out in the world.</h1><p>Build a steady rhythm for sharing the websites you create.</p></div><a className="new-post-button" href="#portfolio"><Plus size={17} /> Your projects</a></div>

          <div className="stats-grid">
            <article className="stat-card stat-highlight"><div className="stat-label">PROJECTS FROM GITHUB <FolderKanban size={16} /></div><div className="stat-number">{projectCount}</div><div className="stat-note"><span className="stat-spark">✳</span> Public projects in your studio</div><div className="stat-stroke" /></article>
            <article className="stat-card"><div className="stat-label">READY TO SHARE <MessageCircle size={16} /></div><div className="stat-number">00</div><div className="stat-note">Posts in your content library</div></article>
            <article className="stat-card"><div className="stat-label">ON THE CALENDAR <CalendarDays size={16} /></div><div className="stat-number">00</div><div className="stat-note">Nothing scheduled just yet</div></article>
            <article className="stat-card"><div className="stat-label">NEXT PUBLISH <Clock3 size={16} /></div><div className="next-none">Your next post<br />starts here.</div><div className="stat-note">Make a little room to share</div></article>
          </div>

          <div className="lower-grid">
            <section className="panel-card projects-panel" id="portfolio">
              <div className="panel-head"><div><div className="eyebrow">YOUR PORTFOLIO</div><h2>Projects in the spotlight</h2></div><GitHubProjectImporter /></div>
              {projects.length > 0 ? (
                <div className="project-list">
                  {projects.map((project) => (
                    <article className="project-row" key={project.id}>
                      <div className="project-monogram">{project.name.slice(0, 1).toUpperCase()}</div>
                      <div className="project-details"><div className="project-title-row"><h3>{project.name.replaceAll("-", " ")}</h3>{project.primary_language && <span className="language-pill">{project.primary_language}</span>}</div><p>{project.summary || "Add a short project story before creating a post."}</p><div className="project-meta">{(project.repo_topics ?? []).slice(0, 3).map((topic) => <span key={topic}>{topic}</span>)}{project.stars_count ? <span>★ {project.stars_count}</span> : null}</div></div>
                      <div className="project-links">{project.website_url && <a href={project.website_url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} website`}><ExternalLink size={15} /></a>}{project.source_url && <a href={project.source_url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} on GitHub`}><ArrowUpRight size={16} /></a>}</div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="empty-projects"><div className="empty-art"><span className="art-sun" /><span className="art-horizon" /><span className="art-window"><span /><span /><span /></span><span className="art-plant">✳</span></div><div className="empty-copy"><span className="empty-index">01 / YOUR FIRST PROJECT</span><h3>A good project<br />has a story.</h3><p>Import your public GitHub projects. You can pick the ones to feature in posts later.</p><a className="text-link" href="#first-steps">See how it works <ArrowRight size={16} /></a></div></div>
              )}
            </section>

            <section className="panel-card rhythm-panel" id="calendar">
              <div className="panel-head"><div><div className="eyebrow">YOUR CONTENT RHYTHM</div><h2>Coming up</h2></div><span className="small-link">Planner setup next <ArrowUpRight size={15} /></span></div>
              <div className="mini-calendar"><div className="calendar-top"><span>DECEMBER</span><div>2026 <ArrowRight size={14} /></div></div><div className="week-row">{["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={`${d}${i}`}>{d}</span>)}</div><div className="days-grid">{[30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((day, i) => <span key={i} className={`${i === 0 ? "muted-day" : ""}${day === 6 && i === 6 ? " today" : ""}`}>{day}</span>)}</div></div>
              <div className="empty-calendar"><div className="calendar-empty-icon"><CalendarDays size={17} /></div><div><strong>Your calendar is open.</strong><span>Plan your first post whenever you’re ready.</span></div><ArrowDownRight size={16} /></div>
            </section>
          </div>

          <section className="first-steps" id="first-steps"><div className="steps-title"><span className="steps-icon"><Sparkles size={17} /></span><div><div className="eyebrow">A SIMPLE PLACE TO BEGIN</div><h2>Set up your studio</h2></div></div><div className="step-list"><div className="step-item"><span className="step-number">01</span><div><strong>Choose projects</strong><span>Keep the work you want to share</span></div><CirclePlus size={17} /></div><div className="step-item"><span className="step-number">02</span><div><strong>Find your voice</strong><span>Shape captions that sound like you</span></div><span className="step-lock">SOON</span></div><div className="step-item"><span className="step-number">03</span><div><strong>Share when ready</strong><span>Review before anything goes live</span></div><Check size={17} /></div></div></section>
          <footer className="dashboard-footer"><span>MADE FOR THE WORK YOU PUT INTO THE WORLD.</span><span>SISIREY SOCIAL STUDIO <span className="footer-dot">✳</span></span></footer>
        </div>
      </section>
    </main>
  );
}
