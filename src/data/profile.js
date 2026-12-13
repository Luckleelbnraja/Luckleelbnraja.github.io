const baseProfile = {
  name: 'Luck Lee Lumban Raja',
  shortName: 'Luck Lee',
  initials: 'LL',
  heroImage: './assets/images/profil-hero.jpeg',
  location: 'Manado / Minahasa Utara, Sulawesi Utara, Indonesia',
  locationShort: 'Manado, Indonesia',
  contact: {
    email: 'luckleeraja@gmail.com',
    phone: '+62 81339563984',
    github: 'https://github.com/Luckleelbnraja',
    githubHandle: 'github.com/Luckleelbnraja',
    linkedin: 'https://www.linkedin.com/in/luckleelbnraja',
    linkedinHandle: 'linkedin.com/in/luckleelbnraja',
  },
  documents: {
    resume: {
      url: './assets/docs/resume.pdf.pdf',
      filename: 'Resume-Luck-Lee-Lumban-Raja.pdf',
    },
    cv: {
      url: './assets/docs/cv.pdf.pdf',
      filename: 'CV-Luck-Lee-Lumban-Raja.pdf',
    },
  },
};

export const profileContent = {
  id: {
    ...baseProfile,
    role: 'AI / Computer Vision & Full-Stack Developer',
    heroAlt: 'Potret profesional Luck Lee Lumban Raja',
    heroBadge: 'Manado / Minahasa Utara • Sulawesi Utara',
    heroSummary:
      'Builder & software developer yang membangun sistem lintas disiplin—mulai dari AI & Computer Vision, aplikasi web full-stack, otomasi asisten lokal untuk produktivitas harian, hingga prototipe game interaktif.',
    nav: {
      about: 'About',
      contact: 'Contact',
      projects: 'Projects',
      resume: 'Resume',
      cv: 'CV',
      homeAria: 'Kembali ke Beranda Luck Lee',
    },
    heroCta: {
      projects: 'Jelajahi Projects',
      resume: 'Resume',
      cv: 'CV',
    },
    about: {
      eyebrow: 'About',
      heading: 'Membangun sistem yang berguna, rapi, dan jujur pada prosesnya',
      lead: 'Seorang builder & software developer asal Manado / Minahasa Utara yang senang mengubah ide menjadi sistem nyata lintas domain.',
      paragraphs: [
        'Saya Luck Lee Lumban Raja, seorang developer dan lulusan Informatika (Universitas Klabat, sidang Desember 2026) yang berbasis di Manado / Minahasa Utara, Sulawesi Utara. Ketertarikan utama saya berada di persimpangan antara rekayasa perangkat lunak praktis dan eksplorasi teknologi baru.',
        'Saya tidak hanya fokus pada satu jalur. Sehari-hari saya membangun beragam proyek—mulai dari riset AI & Computer Vision dan aplikasi web full-stack, merancang otomasi asisten desktop lokal seperti JARVIS dan mesin konten untuk membantu produktivitas harian, hingga bereksperimen membuat prototipe game interaktif di Roblox Studio dan Unity 3D.',
        'Dalam bekerja, saya mengutamakan pendekatan yang pragmatis, terstruktur, dan jujur terhadap tahap pengembangan setiap karya. Jika sebuah sistem sudah di-hosting dan siap digunakan, saya sajikan tautan langsungnya; jika masih berupa prototipe lokal atau pengujian aktif, saya dokumentasikan arsitektur dan statusnya secara transparan.',
      ],
      highlights: [
        { label: 'Fokus Lintas Domain', value: 'AI • Web • Game' },
        { label: 'Asal / Domisili', value: 'Manado, ID' },
        { label: 'Prinsip Kerja', value: 'Calm Precision' },
        { label: 'Sidang S1 Informatika', value: 'Des 2026' },
      ],
    },
    capabilitiesHeader: {
      eyebrow: 'Capabilities',
      heading: 'Core Stack & Fokus Teknis',
      description:
        'Perangkat dan teknologi utama yang saya gunakan dalam pengembangan AI, aplikasi web, otomasi lokal, dan prototipe game.',
    },
    capabilities: [
      {
        title: 'AI & Computer Vision',
        description:
          'Pelatihan model klasifikasi citra, evaluasi metrik ketat, dan interpretabilitas keputusan model.',
        items: [
          'PyTorch',
          'Swin Vision Transformer (Swin-B / Swin-T)',
          'Grad-CAM (7x7)',
          'Image Classification',
          'Faster-Whisper',
          'Edge-TTS',
        ],
      },
      {
        title: 'Web, Backend & Database',
        description:
          'Aplikasi web full-stack ringan, API real-time lokal, autentikasi, serta penyimpanan riwayat terstruktur.',
        items: [
          'Python',
          'Flask',
          'SocketIO',
          'MySQL',
          'Firebase Authentication',
          'JavaScript',
          'HTML & CSS',
          'SQL',
        ],
      },
      {
        title: 'Game & Multimedia Tools',
        description:
          'Prototipe interaktif 3D, mekanisme gameplay, otomasi browser, dan pemrosesan video terprogram.',
        items: ['Unity 3D', 'C#', 'Roblox Studio', 'FFmpeg', 'Playwright', 'PyMuPDF'],
      },
      {
        title: 'Workflow & Environment',
        description:
          'Alur pengembangan terstruktur di lingkungan Windows dengan kontrol versi yang rapi.',
        items: ['Git', 'GitHub', 'VS Code', 'Visual Studio', 'Google Antigravity', 'Windows CLI'],
      },
    ],
    contactSection: {
      badge: 'Open to Opportunities & Collaboration',
      heading: 'Mari terhubung dan berkolaborasi',
      description:
        'Terbuka untuk peluang kerja, magang, riset kolaboratif, maupun diskusi pembangunan aplikasi web, sistem AI, otomasi lokal, dan prototipe interaktif.',
      locationLabel: 'Berbasis di',
      emailLabel: 'Email Langsung',
      sendEmail: 'Kirim Email',
      copyEmail: 'Salin Email',
      copiedEmail: 'Tersalin!',
      githubLabel: 'Kode & eksperimen',
      linkedinLabel: 'Profil profesional',
    },
    footer: {
      home: 'Home',
      projects: 'Projects',
      resume: 'Resume',
      cv: 'CV',
    },
    projectsPage: {
      backHome: 'Kembali ke Beranda',
      eyebrow: 'Portfolio Archive',
      heading: 'Projects',
      description:
        'Kumpulan proyek AI / Computer Vision, otomasi lokal, dan pengembangan game. Klik kategori di bawah untuk memfilter secara langsung—setiap proyek memiliki tepat satu tombol aksi utama sesuai statusnya.',
      filterAria: 'Filter kategori proyek',
      empty: 'Belum ada proyek pada kategori ini.',
      docNotFoundTitle: 'Dokumentasi proyek tidak ditemukan',
      docNotFoundDesc:
        'Proyek yang Anda cari mungkin tidak tersedia atau merupakan tautan eksternal.',
      backProjects: 'Kembali ke Projects',
      docEyebrow: 'Dokumentasi Proyek',
      docOverview: 'Ringkasan Sistem',
      docBackground: 'Latar Belakang',
      docArchitecture: 'Arsitektur Sistem',
      docFeatures: 'Fitur Utama',
      docTechStack: 'Tech Stack',
      docStatus: 'Status & Pengujian',
    },
    documentsMeta: {
      resume: {
        backHome: 'Kembali ke Beranda',
        eyebrow: 'Tampilan Khusus • Versi Web 1 Halaman',
        heading: 'Resume',
        downloadLabel: 'Download Resume (PDF)',
        downloadedLabel: 'PDF Diunduh',
        checkingLabel: 'Memeriksa PDF...',
        missingPrefix: 'File PDF belum tersedia di',
        missingSuffix: 'Letakkan dokumen di public/assets/docs/ untuk mengaktifkan unduhan.',
        summaryTitle: 'Ringkasan Profil',
        summaryText:
          'Pengembang muda dengan fokus pada Deep Learning Computer Vision, Explainable AI (Grad-CAM), dan pengembangan aplikasi web berbasis Python & Flask. Berpengalaman membangun sistem klasifikasi gambar seni digital menggunakan Swin Vision Transformer serta mengembangkan prototipe aplikasi lokal, otomasi video, dan game interaktif.',
        projectsTitle: 'Proyek Utama',
        educationTitle: 'Pendidikan',
        thesisLabel: 'Tugas Akhir',
        skillsTitle: 'Keahlian Teknis',
      },
      cv: {
        backHome: 'Kembali ke Beranda',
        eyebrow: 'Tampilan Khusus • Akademik & Profesional',
        heading: 'Curriculum Vitae',
        downloadLabel: 'Download CV (PDF)',
        downloadedLabel: 'PDF Diunduh',
        checkingLabel: 'Memeriksa PDF...',
        missingPrefix: 'File PDF belum tersedia di',
        missingSuffix: 'Letakkan dokumen di public/assets/docs/ untuk mengaktifkan unduhan.',
        profileTitle: '1. Profil Akademik & Profesional',
        profileText:
          'Pengembang perangkat lunak dan peneliti muda dengan minat pada Deep Learning Computer Vision, Explainable AI, pengembangan aplikasi web berbasis Python & Flask, serta sistem interaktif. Memiliki pengalaman menyelesaikan penelitian tugas akhir berbasis Swin Vision Transformer hingga tahap sidang (Desember 2026), pendaftaran Hak Kekayaan Intelektual (HKI) program komputer Art_ku, serta membangun berbagai prototipe sistem lokal dan game interaktif.',
        educationTitle: '2. Riwayat Pendidikan',
        thesisTitleLabel: 'Judul Skripsi',
        milestoneLabel: 'Capaian',
        researchTitle: '3. Riset, Publikasi & Kekayaan Intelektual',
        projectsTitle: '4. Pengalaman Proyek & Pengembangan Sistem',
        skillsTitle: '5. Keterampilan Teknis',
      },
    },
    education: [
      {
        degree: 'Sarjana (S1) — Informatika',
        institution: 'Universitas Klabat',
        period: '2022 – Januari 2027',
        thesisTitle:
          'Implementasi Swin Vision Transformer dalam Membedakan Gambar Art Asli dan AI Generated',
        milestone: 'Menyelesaikan sidang tugas akhir pada Desember 2026.',
      },
    ],
    researchAndIp: [
      {
        year: '2026',
        type: 'Riset Tugas Akhir',
        title:
          'Implementasi Swin Vision Transformer dalam Membedakan Gambar Art Asli dan AI Generated',
        description:
          'Melatih dan mengevaluasi model Swin-B pada dataset 6.272 gambar seni digital (akurasi pengujian 98,87%, ROC-AUC 0,9971) serta menganalisis interpretabilitas menggunakan Grad-CAM 7x7.',
      },
      {
        year: '2026',
        type: 'Manuskrip Ilmiah',
        title: 'Penyusunan Naskah Publikasi Jurnal',
        description:
          'Penyusunan naskah publikasi jurnal berdasarkan hasil eksperimen dan evaluasi penelitian tugas akhir.',
      },
      {
        year: '2026',
        type: 'HKI — Program Komputer',
        title: 'Pendaftaran Hak Cipta Program Komputer Art_ku',
        description:
          'Pendaftaran Hak Kekayaan Intelektual (HKI) untuk program komputer Art_ku (Implementasi Swin Vision Transformer dalam Membedakan Gambar Art Asli dan AI Generated).',
      },
    ],
    resumeExperience: [
      {
        title: 'Art_ku — Klasifikasi Gambar Art Asli vs. AI-Generated (Swin Vision Transformer)',
        bullets: [
          'Membangun aplikasi web berbasis Python & Flask dengan model Swin-B (swin_base_patch4_window7_224.ms_in22k_ft_in1k) pada 6.272 citra seni digital, mencapai akurasi pengujian 98,87% dan ROC-AUC 0,9971.',
          'Mengimplementasikan visualisasi Grad-CAM 7x7 untuk interpretasi area keputusan model, mode eksplorasi tamu, Firebase Authentication, dan pencatatan riwayat menggunakan MySQL.',
        ],
      },
      {
        title: 'JARVIS — Prototipe Asisten AI Desktop Lokal',
        bullets: [
          'Merancang prototipe asisten desktop lokal berbasis Python, Flask, dan SocketIO dengan integrasi API LLM (Gemini & Groq), Faster-Whisper, Edge-TTS, Playwright, dan PyMuPDF.',
          'Saat ini berada pada tahap penyempurnaan antarmuka (UI) dan testing alur kerja lokal.',
        ],
      },
      {
        title: 'Mesin Konten — Otomatisasi Generator Video Pendek Lokal',
        bullets: [
          'Mengembangkan prototipe alur pembuatan video otomatis berbasis Flask, Edge-TTS, Faster-Whisper, dan FFmpeg dengan efek Ken Burns untuk kategori Stoicism, Hidden History, Science, dan Urban Legends.',
          'Masih dalam tahap pengembangan, penyempurnaan UI, dan pengujian menyeluruh.',
        ],
      },
      {
        title: 'Prototipe Game Interaktif (Roblox Studio & Unity 3D)',
        bullets: [
          'Mengembangkan prototipe game di Roblox Studio dengan fitur fishing, digging + radar, boat, VIP villa, serta sistem monetization Robux, dan prototipe 3D Bagansiapiapi: Zombie Apocalypse di Unity.',
        ],
      },
    ],
    resumeSkills: [
      {
        category: 'AI & Computer Vision',
        value: 'PyTorch, Swin Vision Transformer (Swin-B / Swin-T), Grad-CAM, Image Classification',
      },
      {
        category: 'Web, Backend & Database',
        value: 'Python, Flask, MySQL, Firebase Authentication, HTML, CSS, JavaScript',
      },
      {
        category: 'Tools & Game Engines',
        value: 'Git, GitHub, Windows CLI, Unity 3D, Roblox Studio, FFmpeg, Playwright',
      },
    ],
    cvSkills: [
      {
        category: 'Bahasa Pemrograman & Query',
        value: 'Python, C#, JavaScript, HTML, CSS, SQL',
      },
      {
        category: 'AI, Web & Database',
        value: 'PyTorch, Swin Transformer, Grad-CAM, Flask, SocketIO, MySQL, Firebase Authentication',
      },
      {
        category: 'Game & Multimedia',
        value: 'Unity 3D, Roblox Studio, FFmpeg, Playwright',
      },
      {
        category: 'Lingkungan Pengembangan',
        value: 'Visual Studio, VS Code, Google Antigravity, Git, GitHub, Windows Command Prompt',
      },
    ],
    cvProjects: [
      {
        name: 'Art_ku (Aplikasi Web Klasifikasi & Explainable AI)',
        description:
          'Aplikasi berbasis Flask dengan model Swin-B (akurasi 98,87%, ROC-AUC 0,9971), visualisasi Grad-CAM 7x7, mode eksplorasi tamu, autentikasi Firebase, dan riwayat berbasis MySQL.',
      },
      {
        name: 'JARVIS (Prototipe Asisten AI Desktop Lokal)',
        description:
          'Sistem asisten lokal berbasis Python, Flask, SocketIO, Faster-Whisper, Edge-TTS, Playwright, dan PyMuPDF (tahap perbaikan UI dan testing lanjutan).',
      },
      {
        name: 'Mesin Konten (Prototipe Generator Video Otomatis Lokal)',
        description:
          'Alur pembuatan video lokal berbasis Flask, Edge-TTS, Faster-Whisper, dan FFmpeg dengan efek Ken Burns untuk kategori Stoicism, Hidden History, Science, dan Urban Legends (tahap pengembangan, perbaikan UI, dan testing).',
      },
      {
        name: 'Prototipe Game (Roblox Studio & Unity 3D)',
        description:
          'Mekanisme gameplay dan monetization di Roblox Studio serta prototipe 3D Bagansiapiapi: Zombie Apocalypse di Unity.',
      },
    ],
  },

  en: {
    ...baseProfile,
    role: 'AI / Computer Vision & Full-Stack Developer',
    heroAlt: 'Professional portrait of Luck Lee Lumban Raja',
    heroBadge: 'Manado / North Minahasa • North Sulawesi',
    heroSummary:
      'A builder & software developer creating practical systems across disciplines—from AI & Computer Vision and full-stack web apps to local automation assistants for daily productivity and interactive game prototypes.',
    nav: {
      about: 'About',
      contact: 'Contact',
      projects: 'Projects',
      resume: 'Resume',
      cv: 'CV',
      homeAria: 'Return to Luck Lee Home',
    },
    heroCta: {
      projects: 'Explore Projects',
      resume: 'Resume',
      cv: 'CV',
    },
    about: {
      eyebrow: 'About',
      heading: 'Building useful, structured systems with honest engineering',
      lead: 'A builder & software developer from Manado / North Minahasa who enjoys turning ideas into working systems across domains.',
      paragraphs: [
        'I am Luck Lee Lumban Raja, a software developer and Informatics graduate (Universitas Klabat, thesis defense completed December 2026) based in Manado / North Minahasa, North Sulawesi, Indonesia. My core interest sits at the intersection of practical software engineering and exploring new tools.',
        'Rather than staying locked in a single niche, I like building across the stack—from AI & Computer Vision research and full-stack web applications, to local desktop automation tools like JARVIS and a short-video content engine for everyday productivity, all the way to interactive game prototypes in Roblox Studio and Unity 3D.',
        'My workflow is pragmatic, structured, and transparent about where each project stands. If something is hosted and ready to try, I share its live link; if it is still a local prototype under active testing, I document its architecture and progress honestly.',
      ],
      highlights: [
        { label: 'Cross-Domain Focus', value: 'AI • Web • Game' },
        { label: 'Based In', value: 'Manado, ID' },
        { label: 'Work Ethic', value: 'Calm Precision' },
        { label: 'B.S. Thesis Defense', value: 'Dec 2026' },
      ],
    },
    capabilitiesHeader: {
      eyebrow: 'Capabilities',
      heading: 'Core Stack & Technical Focus',
      description:
        'Primary tools and technologies I use across AI research, web engineering, local automation, and game prototypes.',
    },
    capabilities: [
      {
        title: 'AI & Computer Vision',
        description:
          'Image classification training, rigorous metric evaluation, and interpretable model decisions.',
        items: [
          'PyTorch',
          'Swin Vision Transformer (Swin-B / Swin-T)',
          'Grad-CAM (7x7)',
          'Image Classification',
          'Faster-Whisper',
          'Edge-TTS',
        ],
      },
      {
        title: 'Web, Backend & Database',
        description:
          'Lightweight full-stack web apps, real-time local APIs, authentication, and structured history storage.',
        items: [
          'Python',
          'Flask',
          'SocketIO',
          'MySQL',
          'Firebase Authentication',
          'JavaScript',
          'HTML & CSS',
          'SQL',
        ],
      },
      {
        title: 'Game & Multimedia Tools',
        description:
          '3D interactive prototypes, gameplay systems, browser automation, and scripted video processing.',
        items: ['Unity 3D', 'C#', 'Roblox Studio', 'FFmpeg', 'Playwright', 'PyMuPDF'],
      },
      {
        title: 'Workflow & Environment',
        description:
          'Structured development workflows on Windows with clean version control practices.',
        items: ['Git', 'GitHub', 'VS Code', 'Visual Studio', 'Google Antigravity', 'Windows CLI'],
      },
    ],
    contactSection: {
      badge: 'Open to Opportunities & Collaboration',
      heading: 'Let’s connect and build together',
      description:
        'Open to full-time roles, internships, collaborative research, and conversations around web applications, AI systems, local automation, and interactive prototypes.',
      locationLabel: 'Based in',
      emailLabel: 'Direct Email',
      sendEmail: 'Send Email',
      copyEmail: 'Copy Email',
      copiedEmail: 'Copied!',
      githubLabel: 'Code & experiments',
      linkedinLabel: 'Professional profile',
    },
    footer: {
      home: 'Home',
      projects: 'Projects',
      resume: 'Resume',
      cv: 'CV',
    },
    projectsPage: {
      backHome: 'Back to Home',
      eyebrow: 'Portfolio Archive',
      heading: 'Projects',
      description:
        'A curated collection of AI / Computer Vision, local automation, and game development work. Select a category below to filter instantly—each card carries exactly one primary action matching its status.',
      filterAria: 'Filter projects by category',
      empty: 'No projects found in this category.',
      docNotFoundTitle: 'Project documentation not found',
      docNotFoundDesc:
        'The project you are looking for may not exist or uses an external link.',
      backProjects: 'Back to Projects',
      docEyebrow: 'Project Documentation',
      docOverview: 'System Overview',
      docBackground: 'Background',
      docArchitecture: 'System Architecture',
      docFeatures: 'Key Features',
      docTechStack: 'Tech Stack',
      docStatus: 'Status & Testing Notes',
    },
    documentsMeta: {
      resume: {
        backHome: 'Back to Home',
        eyebrow: 'Dedicated View • 1-Page Web Version',
        heading: 'Resume',
        downloadLabel: 'Download Resume (PDF)',
        downloadedLabel: 'PDF Downloaded',
        checkingLabel: 'Checking PDF...',
        missingPrefix: 'PDF file is not available at',
        missingSuffix: 'Place the document inside public/assets/docs/ to enable downloads.',
        summaryTitle: 'Profile Summary',
        summaryText:
          'Early-career software developer focused on Deep Learning Computer Vision, Explainable AI (Grad-CAM), and Python & Flask web applications. Experienced in building a digital art classification system using Swin Vision Transformer as well as local automation tools, video pipelines, and interactive game prototypes.',
        projectsTitle: 'Key Projects',
        educationTitle: 'Education',
        thesisLabel: 'Undergraduate Thesis',
        skillsTitle: 'Technical Skills',
      },
      cv: {
        backHome: 'Back to Home',
        eyebrow: 'Dedicated View • Academic & Professional',
        heading: 'Curriculum Vitae',
        downloadLabel: 'Download CV (PDF)',
        downloadedLabel: 'PDF Downloaded',
        checkingLabel: 'Checking PDF...',
        missingPrefix: 'PDF file is not available at',
        missingSuffix: 'Place the document inside public/assets/docs/ to enable downloads.',
        profileTitle: '1. Academic & Professional Profile',
        profileText:
          'Software developer and researcher with interests in Deep Learning Computer Vision, Explainable AI, Python & Flask web development, and interactive systems. Completed undergraduate thesis defense on Swin Vision Transformer (December 2026), registered Intellectual Property (IP/HKI) for the Art_ku computer program, and built multiple local system and game prototypes.',
        educationTitle: '2. Education',
        thesisTitleLabel: 'Thesis Title',
        milestoneLabel: 'Milestone',
        researchTitle: '3. Research, Publication & Intellectual Property',
        projectsTitle: '4. Project & System Engineering Experience',
        skillsTitle: '5. Technical Skills',
      },
    },
    education: [
      {
        degree: 'Bachelor of Science (S1) — Informatics',
        institution: 'Universitas Klabat',
        period: '2022 – January 2027',
        thesisTitle:
          'Implementation of Swin Vision Transformer in Distinguishing Original Art and AI-Generated Images',
        milestone: 'Completed undergraduate thesis defense in December 2026.',
      },
    ],
    researchAndIp: [
      {
        year: '2026',
        type: 'Undergraduate Thesis Research',
        title:
          'Implementation of Swin Vision Transformer in Distinguishing Original Art and AI-Generated Images',
        description:
          'Trained and evaluated Swin-B on a dataset of 6,272 digital artworks (98.87% test accuracy, 0.9971 ROC-AUC) and analyzed interpretability using 7x7 Grad-CAM heatmaps.',
      },
      {
        year: '2026',
        type: 'Scientific Manuscript',
        title: 'Journal Publication Manuscript Preparation',
        description:
          'Drafted a journal manuscript synthesizing experimental findings and evaluation metrics from the thesis research.',
      },
      {
        year: '2026',
        type: 'IP / Copyright — Computer Program',
        title: 'Art_ku Computer Program Copyright Registration',
        description:
          'Registered Intellectual Property (HKI) for the Art_ku computer program (Swin Vision Transformer implementation for distinguishing original and AI-generated art).',
      },
    ],
    resumeExperience: [
      {
        title: 'Art_ku — Original vs. AI-Generated Art Classification (Swin Vision Transformer)',
        bullets: [
          'Built a Python & Flask web application powered by Swin-B (swin_base_patch4_window7_224.ms_in22k_ft_in1k) on 6,272 digital artworks, achieving 98.87% test accuracy and 0.9971 ROC-AUC.',
          'Implemented 7x7 Grad-CAM visualization for model interpretability, guest exploration mode, Firebase Authentication, and MySQL history logging.',
        ],
      },
      {
        title: 'JARVIS — Local Desktop AI Assistant Prototype',
        bullets: [
          'Designed a local desktop assistant prototype using Python, Flask, and SocketIO integrating Gemini & Groq LLM APIs, Faster-Whisper, Edge-TTS, Playwright, and PyMuPDF.',
          'Currently undergoing UI refinement and local workflow testing.',
        ],
      },
      {
        title: 'Mesin Konten — Local Short-Video Generator Automation',
        bullets: [
          'Built an automated local video generation pipeline with Flask, Edge-TTS, Faster-Whisper, and FFmpeg using Ken Burns motion effects across Stoicism, Hidden History, Science, and Urban Legends.',
          'Currently in active development, UI refinement, and end-to-end testing.',
        ],
      },
      {
        title: 'Interactive Game Prototypes (Roblox Studio & Unity 3D)',
        bullets: [
          'Developed an interactive Roblox Studio game featuring fishing, digging + radar, boats, a VIP villa, and Robux monetization, plus the 3D survival prototype Bagansiapiapi: Zombie Apocalypse in Unity.',
        ],
      },
    ],
    resumeSkills: [
      {
        category: 'AI & Computer Vision',
        value: 'PyTorch, Swin Vision Transformer (Swin-B / Swin-T), Grad-CAM, Image Classification',
      },
      {
        category: 'Web, Backend & Database',
        value: 'Python, Flask, MySQL, Firebase Authentication, HTML, CSS, JavaScript',
      },
      {
        category: 'Tools & Game Engines',
        value: 'Git, GitHub, Windows CLI, Unity 3D, Roblox Studio, FFmpeg, Playwright',
      },
    ],
    cvSkills: [
      {
        category: 'Languages & Querying',
        value: 'Python, C#, JavaScript, HTML, CSS, SQL',
      },
      {
        category: 'AI, Web & Database',
        value: 'PyTorch, Swin Transformer, Grad-CAM, Flask, SocketIO, MySQL, Firebase Authentication',
      },
      {
        category: 'Game & Multimedia',
        value: 'Unity 3D, Roblox Studio, FFmpeg, Playwright',
      },
      {
        category: 'Development Environment',
        value: 'Visual Studio, VS Code, Google Antigravity, Git, GitHub, Windows Command Prompt',
      },
    ],
    cvProjects: [
      {
        name: 'Art_ku (Classification & Explainable AI Web App)',
        description:
          'Flask web application using Swin-B (98.87% accuracy, 0.9971 ROC-AUC), 7x7 Grad-CAM visualization, guest exploration mode, Firebase Auth, and MySQL history.',
      },
      {
        name: 'JARVIS (Local Desktop AI Assistant Prototype)',
        description:
          'Local assistant system built with Python, Flask, SocketIO, Faster-Whisper, Edge-TTS, Playwright, and PyMuPDF (ongoing UI polish and testing).',
      },
      {
        name: 'Mesin Konten (Local Short-Video Automation Prototype)',
        description:
          'Local video assembly pipeline powered by Flask, Edge-TTS, Faster-Whisper, and FFmpeg with Ken Burns effects for Stoicism, Hidden History, Science, and Urban Legends (in active testing).',
      },
      {
        name: 'Game Prototypes (Roblox Studio & Unity 3D)',
        description:
          'Gameplay & monetization systems in Roblox Studio and the 3D prototype Bagansiapiapi: Zombie Apocalypse in Unity.',
      },
    ],
  },
};

export const getProfile = (lang = 'id') => profileContent[lang] || profileContent.id;
export const profile = profileContent.id;
