import { ArrowUpRight, BookOpen, CalendarDays, Code2, GraduationCap, MapPin, UserRound } from 'lucide-react'
import SectionTitle from './components/SectionTitle'
import InfoCard from './components/InfoCard'
import SkillItem from './components/SkillItem'

export default function App() {
  return (
    <main>
      <nav className="navbar">
        <a className="brand" href="#home">IM<span>.</span></a>
        <div className="nav-links">
          <a href="#about">Tentang</a>
          <a href="#education">Pendidikan</a>
          <a href="#interests">Minat</a>
        </div>
        <a className="nav-contact" href="mailto:imam@example.com">Kontak <ArrowUpRight size={15} /></a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-copy">
          <span className="availability"><span className="dot" /> PERSONAL PROFILE</span>
          <p className="hello">Halo, saya</p>
          <h1>Mohamad Imam<br /><span>Merintria.</span></h1>
          <p className="hero-description">
            Mahasiswa Universitas Maritim Raja Ali Haji yang tertarik pada dunia teknologi,
            informatika, dan pengembangan website.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#about">Kenali Saya <ArrowUpRight size={17} /></a>
            <a className="text-button" href="#education">Lihat Pendidikan</a>
          </div>
        </div>
        <div className="hero-side">
          <div className="profile-placeholder">
            <div className="avatar-circle"><UserRound size={76} strokeWidth={1.2} /></div>
            <span>MOHAMAD IMAM MERINTRIA</span>
            <small>STUDENT • INFORMATICS</small>
          </div>
          <div className="floating-note"><span>01 / 03</span><strong>Terus belajar,<br />terus berkembang.</strong></div>
        </div>
        <div className="hero-bottom"><span>SCROLL UNTUK MELIHAT</span><span> TANJUNGPINANG, INDONESIA ↓</span></div>
      </section>

      <section className="section about-section" id="about">
        <SectionTitle eyebrow="01 — TENTANG SAYA" title="Sedikit tentang diri saya" description="Mengenal latar belakang dan hal-hal yang sedang saya kembangkan." />
        <div className="about-grid">
          <div className="about-text">
            <p className="lead">Saya adalah mahasiswa yang memiliki rasa ingin tahu dan semangat untuk terus mempelajari hal baru.</p>
            <p>Saya berasal dari Tanjungpinang, Kepulauan Riau. Saat ini saya menempuh pendidikan di Universitas Maritim Raja Ali Haji (UMRAH). Saya tertarik mempelajari teknologi, terutama pemrograman, pengembangan website, dan komputer.</p>
            <p>Bagi saya, belajar bukan hanya tentang memahami teori, tetapi juga mencoba, berlatih, dan mendapatkan pengalaman dari setiap proses.</p>
          </div>
          <div className="info-grid">
            <InfoCard icon={<UserRound size={19} />} label="Nama lengkap" value="Mohamad Imam Merintria" />
            <InfoCard icon={<CalendarDays size={19} />} label="Tanggal lahir" value="11 Desember 2005" />
            <InfoCard icon={<MapPin size={19} />} label="Tempat asal" value="Tanjungpinang, Kepri" />
            <InfoCard icon={<GraduationCap size={19} />} label="Pendidikan" value="Universitas Maritim Raja Ali Haji" />
          </div>
        </div>
      </section>

      <section className="education-section" id="education">
        <div className="section education-inner">
          <SectionTitle eyebrow="02 — PENDIDIKAN" title="Perjalanan akademik" description="Saat ini saya sedang menjalani proses perkuliahan dan mengembangkan pengetahuan di bidang informatika." />
          <div className="education-card">
            <div className="education-icon"><BookOpen size={25} /></div>
            <div>
              <span className="card-label">PENDIDIKAN SAAT INI</span>
              <h3>Universitas Maritim Raja Ali Haji</h3>
              <p>Mahasiswa · Tanjungpinang, Kepulauan Riau</p>
            </div>
            <span className="current-tag">Sedang ditempuh</span>
          </div>
        </div>
      </section>

      <section className="section interests-section" id="interests">
        <SectionTitle eyebrow="03 — MINAT & PENGEMBANGAN" title="Hal yang ingin saya pelajari" description="Beberapa bidang yang menarik perhatian saya dan ingin terus saya kembangkan." />
        <div className="skills-grid">
          <SkillItem name="Pemrograman" detail="Mempelajari dasar logika dan bahasa pemrograman." />
          <SkillItem name="Pengembangan Website" detail="Membuat tampilan dan fitur website." />
          <SkillItem name="Teknologi Komputer" detail="Memahami perangkat dan cara kerja komputer." />
        </div>
        <div className="closing-note"><Code2 size={23} /><p>“Setiap proses belajar adalah kesempatan untuk menjadi lebih baik.”</p></div>
      </section>

      <footer>
        <a className="brand" href="#home">IM<span>.</span></a>
        <p>© 2026 Mohamad Imam Merintria. Personal Profile.</p>
        <a href="#home">Kembali ke atas ↑</a>
      </footer>
    </main>
  )
}
