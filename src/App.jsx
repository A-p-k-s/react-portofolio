import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [activeSection, setActiveSection] = useState('welcome');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      let currentSection = 'welcome';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 100) {
          currentSection = section.id;
        }
      });
      
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App">
      <Header activeSection={activeSection} />
      <WelcomeSection />
      <AboutSection />
      <ExperienceSection />
      <ContactSection />
    </div>
  );
};

const Header = ({ activeSection }) => {
  return (
    <header className="navbar">
      <div className="container">
        <div className="logo">Angel's Profile</div>

        <nav className="nav-list">
          <ul>
            <li><a href="#welcome" className={activeSection === 'welcome' ? 'active' : ''}>Home</a></li>
            <li><a href="#tentang" className={activeSection === 'tentang' ? 'active' : ''}>About</a></li>
            <li><a href="#Skill" className={activeSection === 'Skill' ? 'active' : ''}>Experience</a></li>
            <li><a href="#Kontak" className={activeSection === 'Kontak' ? 'active' : ''}>Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

const WelcomeSection = () => {
  return (
    <section className="welcome-section" id="welcome">
      <div className="welcome-text">
        <h1 style={{paddingBottom: '40px'}}>Welcome</h1>
        <p style={{paddingBottom: '40px'}}>
          something you don't know about me?
          <br />
          you'll see it here!
        </p>
        <a href="#tentang" className="btn-primary" style={{textDecoration: 'none'}}>Lihat Detail</a>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section className="tentang-section" id="tentang">
      <div className="image-container">
        <div className="placeholder-image">Profile Image</div>
      </div>

      <div className="text-container">
        <h2>About Me</h2>
        <p>
          Aku adalah seorang anak yang ceria dan suka dengan berbagai hal yang menantang. banyak hal yang sudah aku jalani dalam mencari jati diri,
          tapi hingga saat ini pun aku masih bingung aku tuh bisa apasi? kalau kalian minta aku desain aku bisa tapi aku bukan yang mahir,
          kalian minta aku masak juga aku bisa, tapi kalau bikin kue aku ga bisa. kalian minta aku ngelakuin apapun aku bisa, tapi gaada 1 bidangpun yang aku dalami.
          Tetapi untuk saat ini aku lagi berusaha fokus dengan coding karena bidang yang aku ambil disekolah adalah RPL.
          aku juga tetap berusaha mengembangkan soft-skill yang aku miliki melalui organisasi seperti pramuka, dan osis.
          <br />
          <br />
          something that represents me is SALTED CARAMEL MACHIATTO karena dia yang selalu menemani aku nugas, nongkrong, dan diwaktu aku ngantuk, 
          and then ada KENTANG. bayangin kalian bisa makan kentang dalam berbagai macam bentuk, bisa jadi french fries, mashed potato, keripik kentang,
          BAHKAN DONAT KENTANG!!??, gatau deh kalo kentang itu orang aku nikahin kayaknya haha..
          <br />
          <br />
          kalo bicara soal music taste, jujur aku ga ngerti ya, mending kalian buka aja profile spotifyku di contact section hehe
        </p>
      </div>
    </section>
  );
};

const ExperienceSection = () => {
  const experiences = [
    {
      title: "PUBLIC SPEAKING",
      description: [
        "Aku pertamakali menjadi MC adalah pada saat aku SMK.",
        "aku pernah menjadi MC demo ekskul,",
        "menjadi penyampai materi untuk rekruitmen osis, MC saat aktual pramuka"
      ]
    },
    {
      title: "MUSIK",
      description: [
        "Aku suka banget main musik",
        "pertama kali aku belajar itu dikelas 3 SMP",
        "musik yang bisa aku mainkan yaitu gitar dan bass",
        "ada beberapa lagu yang udah aku mainin, ada hati hati dijalan, main serong, dan lagu yang aku pengen pelajarin"
      ]
    },
    {
      title: "OSIS",
      description: [
        "aku sudah menjadi anggota osis dari aku SMP dan aku lanjutkan di SMK",
        "sudah berbagai macam event aku handle dengan jobdesk yang berbeda beda",
        "aku sudah menjalankan event seperti agustusan, bulan bahasa, classmeeting, MPLS, dan event besar seperti voeltura"
      ]
    },
    {
      title: "MASAK",
      description: [
        "dari gambar diatas sudah sangat mendeskripsikan ya",
        "aku juga suka masakk, pengalaman aku masak juga ga cuma dirumah",
        "waktu event pramuka aku biasanya masak, bahkan aku masak buat semua orang walau kurang bahan ya",
        "aku juga suka eksperimen masak, biasanya aku bikin kue, snack ringan, dan apapum yang pengen aku buat"
      ]
    },
    {
      title: "PRAMUKA",
      description: [
        "pramuka juga ga beda jauh dengan osis, sama-sama berorganisasi",
        "di pramuka aku sudah menjalankan banyak sekali event, entah aku menjadi panitia atau aku yang menjadi peserta",
        "ada event yang pernah aku handle yaitu aktual, dan aktual itu dilaksanakan rutin, lalu juga ada PPTA yaitu event kemah untuk peserta didik baru.",
        "untuk event yang aku ikuti juga banyak seperti longmarch, wasbang, binpuan, gt2k4, laga aksi, dan banyak webinar lainnya."
      ]
    },
    {
      title: "PIONERING",
      description: [
        "pionering juga salah satu keahlianku,",
        "walau sebenernya gabakal kepake buat kerja",
        "tapi pengalaman bareng temen yang bikin asik",
        "aku dari SMP sudah buat pionering, contohnya ada difoto yaitu burung garuda, dan aku sudah beberapa kali membuat pionering jembatan, pionering gapura, dan juga pionering menara pandang"
      ]
    }
  ];

  return (
    <section className="Skill-section" id="Skill">
      <h2>My Experience?</h2>
      <div className="Skill-container">
        {experiences.map((exp, index) => (
          <div key={index} className="Skill-card">
            <div className="placeholder-image-small">{exp.title}</div>
            <h3>{exp.title}</h3>
            <ul>
              {exp.description.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section className="Kontak-section" id="Kontak">
      <h2>Contact</h2>
      <footer>
        <div className="Kontak-container">
          <p>Contact person :</p>
          <ul>
            <li><strong>Email :</strong> angelaputrikezia86@gmail.com</li>
            <li><strong>Telepon :</strong> +62 857 3274 6112</li>
            <li><strong>Alamat :</strong> Joyo Agung greenland B11</li>
            <li>
              <a href="https://www.instagram.com/njell.low/" target="_blank" rel="noopener noreferrer">Pencet dongg!</a>
            </li>
          </ul>
        </div>
      </footer>
    </section>
  );
};

export default App;