import React from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import {
  Zap,
  Home,
  CheckSquare,
  FileText,
  Inbox,
  Clock,
  Plus,
  ChevronDown,
  LayoutGrid,
  Filter,
  Calendar as CalendarIcon,
  Share2,
  Settings,
  MoreHorizontal,
  MoreVertical,
  MessageSquare,
  Activity,
  PieChart,
  TrendingUp,
  Shield,
  Globe,
  Twitter,
  Linkedin,
  Github
} from 'lucide-react';

export default function Home_() {
  return (
    <>
      <main className={styles.main}>
        {/* Background Shapes */}
        <div className={styles.backgroundShapes}>
          <div className={`${styles.shape} ${styles.shape1}`}></div>
          <div className={`${styles.shape} ${styles.shape2}`}></div>
          <div className={`${styles.shape} ${styles.shape3}`}></div>
          <div className={`${styles.shape} ${styles.shape4}`}></div>
          <div className={`${styles.shape} ${styles.shape5}`}></div>
          <div className={`${styles.shape} ${styles.shape6}`}></div>
        </div>

        {/* Navbar */}
        <header className={styles.header}>
          <div className={styles.logo}>
            <Zap size={24} fill="#111111" stroke="none" />
            KurdServe
          </div>

          <nav>
            <ul className={styles.navLinks}>
              <li><a href="#" className={styles.navLink}>Why KurdServe</a></li>
              <li><a href="#" className={styles.navLink}>Features</a></li>
              <li><a href="/store" className={styles.navLink}>Products & Services</a></li>
              <li><a href="#" className={styles.navLink}>Pricing</a></li>
              <li><a href="#" className={styles.navLink}>Docs</a></li>
              <li><a href="#" className={styles.navLink}>Blog</a></li>
            </ul>
          </nav>

          <div>
            <Link href="/store">
              <button className={styles.navButton}>Try KurdServe</button>
            </Link>
          </div>
        </header>

        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.pill}>
            Say goodbye to scattered workflows
          </div>

          <h1 className={styles.title}>
            A Smarter Dashboard for<br />
            Getting Things Done
          </h1>

          <p className={styles.subtitle}>
            KurdServe helps you plan, prioritize, and complete work with clarity. Organize<br />
            your week, and communicate with your team, all in one sleek dashboard.
          </p>

          <Link href="/store">
            <button className={styles.ctaButton}>
              Try KurdServe
            </button>
          </Link>
        </section>

        {/* Dashboard Mockup Component */}
        <div className={styles.dashboardMockup}>

          {/* Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.sidebarHeader}>
              <div className={styles.sidebarIcon}>
                <Zap size={14} fill="white" stroke="none" />
              </div>
              KurdServe Team
            </div>

            <nav className={styles.sidebarMenu}>
              <div className={styles.sidebarItem}>
                <Home size={16} /> Home
              </div>
              <div className={`${styles.sidebarItem} ${styles.active}`}>
                <CheckSquare size={16} /> My tasks
              </div>
              <div className={styles.sidebarItem}>
                <FileText size={16} /> Docs
              </div>
              <div className={styles.sidebarItem}>
                <Inbox size={16} /> Inbox
              </div>
              <div className={styles.sidebarItem}>
                <Clock size={16} /> Timesheets
              </div>
              <div className={styles.sidebarItem}>
                <MoreHorizontal size={16} /> more
              </div>
            </nav>

            <div className={styles.sidebarSectionTitle}>
              Projects <Plus size={14} />
            </div>
            <nav className={styles.sidebarMenu}>
              <div className={styles.sidebarItem}>
                <span className={styles.kanbanDot} style={{ background: '#10b981' }}></span> Lingua project
              </div>
              <div className={styles.sidebarItem}>
                <span className={styles.kanbanDot} style={{ background: '#3b82f6' }}></span> Globe project
              </div>
              <div className={styles.sidebarItem}>
                <span className={styles.kanbanDot} style={{ background: '#3b82f6' }}></span> Plot project
              </div>
            </nav>
          </aside>

          {/* Main Dashboard Area */}
          <div className={styles.dashboardMain}>
            <div className={styles.dashboardHeader}>
              <div className={styles.headerTop}>
                <div className={styles.projectTitleSection}>
                  <h2 className={styles.projectTitle}>
                    Design Project <ChevronDown size={18} color="#64748b" />
                  </h2>
                  <button className={styles.newPageBtn}>New page +</button>
                </div>

                <div className={styles.headerActions}>
                  <div className={styles.avatars}>
                    <img src="https://i.pravatar.cc/100?img=1" alt="Avatar 1" className={styles.avatar} />
                    <img src="https://i.pravatar.cc/100?img=2" alt="Avatar 2" className={styles.avatar} />
                    <img src="https://i.pravatar.cc/100?img=3" alt="Avatar 3" className={styles.avatar} />
                  </div>
                  <button className={styles.inviteBtn}>
                    <Plus size={14} /> Invite
                  </button>
                </div>
              </div>

              <div className={styles.headerTop} style={{ marginBottom: 0 }}>
                <div className={styles.viewTabs}>
                  <button className={`${styles.viewTab} ${styles.active}`}>
                    <LayoutGrid size={14} /> Kanban
                  </button>
                  <button className={`${styles.viewTab} ${styles.filter}`}>
                    <Filter size={14} /> Filter
                  </button>
                  <button className={`${styles.viewTab} ${styles.filter}`}>
                    <CalendarIcon size={14} /> Calendar
                  </button>
                </div>

                <div className={styles.tabActions}>
                  <button className={styles.tabActionBtn}>
                    <Share2 size={14} /> Share
                  </button>
                  <button className={styles.tabActionBtn}>
                    <Settings size={14} /> Customize
                  </button>
                  <button className={`${styles.tabActionBtn} ${styles.addTaskBtn}`}>
                    Add Task <ChevronDown size={14} />
                  </button>
                </div>
              </div>
            </div>

            <div className={styles.subViewTabs}>
              <div className={styles.subViewTab}><FileText size={14} /> Overview</div>
              <div className={styles.subViewTab}><LayoutGrid size={14} /> List</div>
              <div className={`${styles.subViewTab} ${styles.active}`}><LayoutGrid size={14} /> Board</div>
              <div className={styles.subViewTab}><Settings size={14} /> Dashboard</div>
              <div className={styles.subViewTab}><Zap size={14} /> workload</div>
              <div className={styles.subViewTab}><CalendarIcon size={14} /> Calendar</div>
              <div className={styles.subViewTab}><CheckSquare size={14} /> Workflow</div>
              <div className={styles.subViewTab}><MessageSquare size={14} /> Messages</div>
            </div>

            <div className={styles.kanbanBoard}>
              {/* To-Do Column */}
              <div className={styles.kanbanColumn}>
                <div className={styles.kanbanHeader}>
                  <div><span className={`${styles.kanbanDot} ${styles.dotBlue}`}></span> To-do</div>
                  <div><Plus size={14} style={{ marginRight: '8px', cursor: 'pointer' }} /> <MoreVertical size={14} style={{ cursor: 'pointer' }} /></div>
                </div>

                <div className={styles.kanbanCard}>
                  <div className={`${styles.cardTag} ${styles.tagHigh}`}>High</div>
                  <div className={styles.cardTitle}>Review UX Feedback</div>
                  <div className={styles.cardDesc}>Redesign for a SaaS company</div>
                  <div className={styles.cardFooter}>
                    <div className={styles.cardMeta}>
                      <div className={styles.metaItem}><MessageSquare size={12} /> Mar 8, 2025</div>
                    </div>
                    <div className={styles.cardMeta}>
                      <div className={styles.metaItem}><MessageSquare size={12} /> 5</div>
                      <div className={styles.metaItem}><MessageSquare size={12} /> 5</div>
                      <div className={styles.cardAvatars}>
                        <img src="https://i.pravatar.cc/100?img=4" alt="user" className={styles.cardAvatar} />
                        <img src="https://i.pravatar.cc/100?img=5" alt="user" className={styles.cardAvatar} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Doing Column */}
              <div className={styles.kanbanColumn}>
                <div className={styles.kanbanHeader}>
                  <div><span className={`${styles.kanbanDot} ${styles.dotOrange}`}></span> Doing</div>
                  <div><Plus size={14} style={{ marginRight: '8px', cursor: 'pointer' }} /> <MoreVertical size={14} style={{ cursor: 'pointer' }} /></div>
                </div>

                <div className={styles.kanbanCard}>
                  <div className={`${styles.cardTag} ${styles.tagMedium}`}>Medium</div>
                  <div className={styles.cardTitle}>Create Design System</div>
                  <div className={styles.cardDesc}>Redesign for a SaaS company</div>
                  <div className={styles.cardFooter}>
                    <div className={styles.cardMeta}>
                      <div className={styles.metaItem}><MessageSquare size={12} /> Mar 7, 2025</div>
                    </div>
                    <div className={styles.cardMeta}>
                      <div className={styles.metaItem}><MessageSquare size={12} /> 5</div>
                      <div className={styles.metaItem}><MessageSquare size={12} /> 4</div>
                      <div className={styles.cardAvatars}>
                        <img src="https://i.pravatar.cc/100?img=6" alt="user" className={styles.cardAvatar} />
                        <img src="https://i.pravatar.cc/100?img=7" alt="user" className={styles.cardAvatar} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Done Column */}
              <div className={styles.kanbanColumn}>
                <div className={styles.kanbanHeader}>
                  <div><span className={`${styles.kanbanDot} ${styles.dotGreen}`}></span> Done</div>
                  <div><Plus size={14} style={{ marginRight: '8px', cursor: 'pointer' }} /> <MoreVertical size={14} style={{ cursor: 'pointer' }} /></div>
                </div>

                <div className={styles.kanbanCard}>
                  <div className={`${styles.cardTag} ${styles.tagHigh}`}>High</div>
                  <div className={styles.cardTitle}>Design Landing page</div>
                  <div className={styles.cardDesc}>Redesign for a SaaS company</div>
                  <div className={styles.cardFooter}>
                    <div className={styles.cardMeta}>
                      <div className={styles.metaItem}><MessageSquare size={12} /> Mar 5, 2025</div>
                    </div>
                    <div className={styles.cardMeta}>
                      <div className={styles.metaItem}><MessageSquare size={12} /> 3</div>
                      <div className={styles.metaItem}><MessageSquare size={12} /> 6</div>
                      <div className={styles.cardAvatars}>
                        <img src="https://i.pravatar.cc/100?img=8" alt="user" className={styles.cardAvatar} />
                        <img src="https://i.pravatar.cc/100?img=9" alt="user" className={styles.cardAvatar} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Social Proof Section */}
        <section className={styles.socialProof}>
          <p className={styles.socialText}>Trusted by forward-thinking teams worldwide</p>
          <div className={styles.marqueeContainer}>
            <div className={styles.marquee}>
              <div className={styles.companyLogo}><Zap size={24} className={styles.logoAccent} fill="currentColor" /> Acme Corp</div>
              <div className={styles.companyLogo}><Globe size={24} className={styles.logoAccent} /> Globex</div>
              <div className={styles.companyLogo}><PieChart size={24} className={styles.logoAccent} /> Soylent</div>
              <div className={styles.companyLogo}><Activity size={24} className={styles.logoAccent} /> Initech</div>
              <div className={styles.companyLogo}><Shield size={24} className={styles.logoAccent} /> Umbrella</div>
              {/* Duplicated for seamless marquee */}
              <div className={styles.companyLogo}><Zap size={24} className={styles.logoAccent} fill="currentColor" /> Acme Corp</div>
              <div className={styles.companyLogo}><Globe size={24} className={styles.logoAccent} /> Globex</div>
              <div className={styles.companyLogo}><PieChart size={24} className={styles.logoAccent} /> Soylent</div>
              <div className={styles.companyLogo}><Activity size={24} className={styles.logoAccent} /> Initech</div>
              <div className={styles.companyLogo}><Shield size={24} className={styles.logoAccent} /> Umbrella</div>
            </div>
          </div>
        </section>

        {/* Bento Grid Features */}
        <section className={styles.featuresSection}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionPill}>Features</div>
            <h2 className={styles.sectionTitle}>Everything you need.<br />Nothing you don't.</h2>
            <p className={styles.sectionSubtitle}>
              Powerful features designed to keep you in the flow state. Our intuitive interface adapts to how your team works best.
            </p>
          </div>

          <div className={styles.bentoGrid}>
            {/* Large Card */}
            <div className={`${styles.bentoCard} ${styles.bentoLarge}`}>
              <div className={styles.bentoIconWrapper}>
                <TrendingUp size={24} />
              </div>
              <h3 className={styles.bentoTitle}>Accelerate your workflow</h3>
              <p className={styles.bentoDesc}>Get more done in less time with our AI-powered organization and automated task routing.</p>
              <div className={styles.bentoGraphic}>
                <div className={styles.dummyCard}>
                  <div className={styles.dummyLine} style={{ width: '80%' }}></div>
                  <div className={`${styles.dummyLine} ${styles.short}`}></div>
                </div>
                <div className={styles.dummyCard} style={{ opacity: 0.7 }}>
                  <div className={styles.dummyLine} style={{ width: '60%' }}></div>
                  <div className={`${styles.dummyLine} ${styles.short}`}></div>
                </div>
                <div className={styles.dummyCard} style={{ opacity: 0.4 }}>
                  <div className={styles.dummyLine} style={{ width: '90%' }}></div>
                  <div className={`${styles.dummyLine} ${styles.short}`}></div>
                </div>
              </div>
            </div>

            {/* Standard Card */}
            <div className={styles.bentoCard}>
              <div className={styles.bentoIconWrapper}>
                <Activity size={24} />
              </div>
              <h3 className={styles.bentoTitle}>Real-time analytics</h3>
              <p className={styles.bentoDesc}>Track your team's velocity and identify bottlenecks instantly.</p>
              <div className={styles.bentoGraphic} style={{ marginTop: '2rem' }}>
                <div className={styles.miniChart}>
                  <div className={styles.chartBar} style={{ height: '30%' }}></div>
                  <div className={styles.chartBar} style={{ height: '50%' }}></div>
                  <div className={styles.chartBar} style={{ height: '40%' }}></div>
                  <div className={styles.chartBar} style={{ height: '80%' }}></div>
                  <div className={styles.chartBar} style={{ height: '65%' }}></div>
                </div>
              </div>
            </div>

            {/* Tall Card */}
            <div className={`${styles.bentoCard} ${styles.bentoTall}`}>
              <div className={styles.bentoIconWrapper}>
                <Shield size={24} />
              </div>
              <h3 className={styles.bentoTitle}>Enterprise-grade security</h3>
              <p className={styles.bentoDesc}>Bank-level encryption and advanced permission controls keep your data safe and compliant.</p>
              <div className={styles.bentoGraphic} style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1.5rem', background: '#f1f5f9' }}>
                <div style={{ background: 'white', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.05)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <CheckSquare size={16} color="#10b981" />
                  <div style={{ fontSize: '0.75rem', fontWeight: 600 }}>End-to-end Encrypted</div>
                </div>
                <div style={{ background: 'white', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.05)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <CheckSquare size={16} color="#10b981" />
                  <div style={{ fontSize: '0.75rem', fontWeight: 600 }}>SOC2 Type II Certified</div>
                </div>
                <div style={{ background: 'white', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.05)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <CheckSquare size={16} color="#10b981" />
                  <div style={{ fontSize: '0.75rem', fontWeight: 600 }}>Role-based Access</div>
                </div>
              </div>
            </div>

            {/* Wide Card */}
            <div className={`${styles.bentoCard} ${styles.bentoWide}`}>
              <div className={styles.bentoIconWrapper}>
                <Globe size={24} />
              </div>
              <h3 className={styles.bentoTitle}>Work from anywhere seamlessly</h3>
              <p className={styles.bentoDesc}>Our offline-first architecture ensures you can keep working even when your connection drops. Changes sync automatically when you're back online without conflicts.</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Ready to transform your workflow?</h2>
            <p className={styles.ctaSubtitle}>
              Join thousands of teams already using KurdServe to do their best work. Get started today for free.
            </p>
            <div className={styles.ctaButtons}>
              <button className={styles.ctaButtonPrimary}>Get Started Free</button>
              <button className={styles.ctaButtonSecondary}>Book a Demo</button>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerBrand}>
            <div className={styles.footerLogo}>
              <Zap size={24} fill="#111111" stroke="none" />
              KurdServe
            </div>
            <p className={styles.footerDesc}>
              A smarter dashboard for getting things done. We build tools that help teams plan, prioritize, and execute with clarity.
            </p>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialIcon}><Twitter size={18} /></a>
              <a href="#" className={styles.socialIcon}><Github size={18} /></a>
              <a href="#" className={styles.socialIcon}><Linkedin size={18} /></a>
            </div>
          </div>

          <div className={styles.footerColumn}>
            <h4 className={styles.footerColumnTitle}>Product</h4>
            <a href="#" className={styles.footerLink}>Features</a>
            <a href="#" className={styles.footerLink}>Integrations</a>
            <a href="#" className={styles.footerLink}>Pricing</a>
            <a href="#" className={styles.footerLink}>Changelog</a>
            <a href="#" className={styles.footerLink}>Docs</a>
          </div>

          <div className={styles.footerColumn}>
            <h4 className={styles.footerColumnTitle}>Company</h4>
            <a href="#" className={styles.footerLink}>About Us</a>
            <a href="#" className={styles.footerLink}>Careers</a>
            <a href="#" className={styles.footerLink}>Blog</a>
            <a href="#" className={styles.footerLink}>Contact</a>
            <a href="#" className={styles.footerLink}>Partners</a>
          </div>

          <div className={styles.footerColumn}>
            <h4 className={styles.footerColumnTitle}>Legal</h4>
            <a href="#" className={styles.footerLink}>Privacy Policy</a>
            <a href="#" className={styles.footerLink}>Terms of Service</a>
            <a href="#" className={styles.footerLink}>Cookie Policy</a>
            <a href="#" className={styles.footerLink}>Security</a>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <div>&copy; 2026 KurdServe Inc. All rights reserved.</div>
          <div className={styles.footerBottomLinks}>
            <a href="#" className={styles.footerLink}>Status</a>
            <a href="#" className={styles.footerLink}>Privacy</a>
            <a href="#" className={styles.footerLink}>Terms</a>
          </div>
        </div>
      </footer>
    </>
  );
}
