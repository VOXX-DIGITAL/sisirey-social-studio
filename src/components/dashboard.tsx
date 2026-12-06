import { ArrowDownRight, ArrowRight, ArrowUpRight, CalendarDays, Check, CirclePlus, Clock3, FolderKanban, Instagram, LayoutDashboard, LogOut, MessageCircle, MoreHorizontal, Plus, Settings2, Sparkles, Video } from "lucide-react";
import { signOut } from "@/app/actions";

const navItems = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Projects", icon: FolderKanban },
  { label: "Content calendar", icon: CalendarDays },
];

export default function Dashboard({ email }: { email: string }) {
  const initials = email.slice(0, 1).toUpperCase() || "S";
  return (
    <main className="studio-shell">
      <aside className="sidebar">
        <a className="studio-brand" href="/" aria-label="Sisirey Social Studio home"><span className="brand-mark">S</span><span>SISIREY <i>SOCIAL STUDIO</i></span></a>
        <div className="workspace-label">YOUR WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">{navItems.map(({ label, icon: Icon, active }) => <a key={label} className={`nav-link${active ? " active" : " disabled-link"}`} href={active ? "/" : undefined} aria-disabled={!active}><Icon size={18} strokeWidth={1.7} /><span>{label}</span>{label === "Projects" && <span className="nav-count">0</span>}</a>)}</nav>
        <div className="sidebar-divider" />
        <div className="workspace-label">CREATE & SHARE</div>
        <div className="nav-link disabled-link" aria-disabled="true"><Sparkles size={18} strokeWidth={1.7} /><span>Caption studio</span><span className="soon-tag">SOON</span></div>
        <div className="nav-link disabled-link" aria-disabled="true"><Video size={18} strokeWidth={1.7} /><span>Reels & media</span><span className="soon-tag">SOON</span></div>
        <div className="sidebar-bottom"><div className="connected-card"><div className="connected-icon"><Instagram size={17} /></div><div><strong>Instagram</strong><span>Connect after setup</span></div><span className="connect-dot" /></div><div className="nav-link disabled-link" aria-disabled="true"><Settings2 size={18} strokeWidth={1.7} /><span>Settings</span><span className="soon-tag">SOON</span></div><div className="profile-row"><div className="avatar">{initials}</div><div className="profile-text"><strong>Sisirey Studio</strong><span>{email}</span></div><form action={signOut}><button className="icon-button signout" title="Sign out" aria-label="Sign out"><LogOut size={17} /></button></form></div></div>
      </aside>
      <section className="main-panel">
        <header className="topbar"><div className="crumb">Studio <span>/</span> <strong>Overview</strong></div><div className="topbar-right"><span className="local-badge"><span /> PRIVATE WORKSPACE</span><div className="avatar top-avatar">{initials}</div></div></header>
        <div className="dashboard-content">
          <div className="welcome-row"><div><div className="eyebrow">SUNDAY, DECEMBER 6, 2026 <span className="welcome-spark">✳</span></div><h1>Your work,<br className="mobile-break" /> out in the world.</h1><p>Build a steady rhythm for sharing the websites you create.</p></div><a className="new-post-button" href="#first-steps"><Plus size={17} /> Set up your studio</a></div>
          <div className="stats-grid"><article className="stat-card stat-highlight"><div className="stat-label">PROJECTS SHOWCASED <FolderKanban size={16} /></div><div className="stat-number">00</div><div className="stat-note"><span className="stat-spark">✳</span> Add your first project story</div><div className="stat-stroke" /></article><article className="stat-card"><div className="stat-label">READY TO SHARE <MessageCircle size={16} /></div><div className="stat-number">00</div><div className="stat-note">Posts in your content library</div></article><article className="stat-card"><div className="stat-label">ON THE CALENDAR <CalendarDays size={16} /></div><div className="stat-number">00</div><div className="stat-note">Nothing scheduled just yet</div></article><article className="stat-card"><div className="stat-label">NEXT PUBLISH <Clock3 size={16} /></div><div className="next-none">Your next post<br />starts here.</div><div className="stat-note">Make a little room to share</div></article></div>
          <div className="lower-grid"><section className="panel-card projects-panel"><div className="panel-head"><div><div className="eyebrow">YOUR PORTFOLIO</div><h2>Projects in the spotlight</h2></div><button className="more-button" aria-label="More project options"><MoreHorizontal size={20} /></button></div><div className="empty-projects"><div className="empty-art"><span className="art-sun" /><span className="art-horizon" /><span className="art-window"><span /><span /><span /></span><span className="art-plant">✳</span></div><div className="empty-copy"><span className="empty-index">01 / YOUR FIRST PROJECT</span><h3>A good project<br />has a story.</h3><p>Add a website you’ve built. We’ll help turn the details into a post that sounds like you.</p><a className="text-link" href="#first-steps">Add a project <ArrowRight size={16} /></a></div></div></section><section className="panel-card rhythm-panel"><div className="panel-head"><div><div className="eyebrow">YOUR CONTENT RHYTHM</div><h2>Coming up</h2></div><a className="small-link" href="#first-steps">View calendar <ArrowUpRight size={15} /></a></div><div className="mini-calendar"><div className="calendar-top"><span>DECEMBER</span><div>2026 <ArrowRight size={14} /></div></div><div className="week-row">{["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={`${d}${i}`}>{d}</span>)}</div><div className="days-grid">{[30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((day, i) => <span key={i} className={`${i === 0 ? "muted-day" : ""}${day === 6 && i === 6 ? " today" : ""}`}>{day}</span>)}</div></div><div className="empty-calendar"><div className="calendar-empty-icon"><CalendarDays size={17} /></div><div><strong>Your calendar is open.</strong><span>Plan your first post whenever you’re ready.</span></div><ArrowDownRight size={16} /></div></section></div>
          <section className="first-steps" id="first-steps"><div className="steps-title"><span className="steps-icon"><Sparkles size={17} /></span><div><div className="eyebrow">A SIMPLE PLACE TO BEGIN</div><h2>Set up your studio</h2></div></div><div className="step-list"><div className="step-item"><span className="step-number">01</span><div><strong>Add a project</strong><span>Give your work a home</span></div><CirclePlus size={17} /></div><div className="step-item"><span className="step-number">02</span><div><strong>Find your voice</strong><span>Shape captions that sound like you</span></div><span className="step-lock">SOON</span></div><div className="step-item"><span className="step-number">03</span><div><strong>Share when ready</strong><span>Review before anything goes live</span></div><Check size={17} /></div></div></section>
          <footer className="dashboard-footer"><span>MADE FOR THE WORK YOU PUT INTO THE WORLD.</span><span>SISIREY SOCIAL STUDIO <span className="footer-dot">✳</span></span></footer>
        </div>
      </section>
    </main>
  );
}
