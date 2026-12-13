export const projectCategories = [
  { key: 'All', label: { id: 'Semua', en: 'All' } },
  {
    key: 'AI & Computer Vision',
    label: { id: 'AI & Computer Vision', en: 'AI & Computer Vision' },
  },
  { key: 'Web & Automation', label: { id: 'Web & Automation', en: 'Web & Automation' } },
  { key: 'Game Dev', label: { id: 'Game Dev', en: 'Game Dev' } },
];

export const projects = [
  {
    slug: 'art-ku',
    title: {
      id: 'Art_ku — Klasifikasi Gambar Art Asli vs. AI-Generated',
      en: 'Art_ku — Original vs. AI-Generated Art Classification',
    },
    shortTitle: 'Art_ku',
    category: 'AI & Computer Vision',
    type: 'external',
    url: 'https://bit.ly/4iWwbxS',
    status: { id: 'Hosted / Live', en: 'Hosted / Live' },
    statusTone: 'live',
    year: '2026',
    summary: {
      id: 'Aplikasi web Flask dengan model Swin-B (swin_base_patch4_window7_224.ms_in22k_ft_in1k) pada 6.272 citra seni digital, mencapai akurasi pengujian 98,87% dan ROC-AUC 0,9971, dilengkapi Grad-CAM 7x7, mode tamu, Firebase Auth, dan MySQL.',
      en: 'Flask web application powered by Swin-B (swin_base_patch4_window7_224.ms_in22k_ft_in1k) trained on 6,272 digital artworks, achieving 98.87% test accuracy and 0.9971 ROC-AUC, featuring 7x7 Grad-CAM, guest mode, Firebase Auth, and MySQL.',
    },
    metrics: ['98,87% Acc', '0,9971 AUC', 'Grad-CAM 7x7'],
    techStack: ['Python', 'Flask', 'PyTorch', 'Swin-B', 'Grad-CAM', 'Firebase Auth', 'MySQL'],
    coverImage: './assets/images/art-ku-cover.jpeg',
    coverAlt: {
      id: 'Visual ikon proyek Art_ku — klasifikasi gambar seni digital asli dan AI-generated',
      en: 'Visual icon for Art_ku — original vs. AI-generated digital art classifier',
    },
    actionLabel: { id: 'Kunjungi Live App', en: 'Visit Live App' },
  },
  {
    slug: 'roblox-interactive-prototype',
    title: {
      id: 'Roblox Studio Interactive Game Prototype',
      en: 'Roblox Studio Interactive Game Prototype',
    },
    shortTitle: 'Roblox Game Prototype',
    category: 'Game Dev',
    type: 'external',
    url: 'https://www.roblox.com/games/138088992261065',
    status: { id: 'Hosted / Live', en: 'Hosted / Live' },
    statusTone: 'live',
    year: '2026',
    summary: {
      id: 'Prototipe game interaktif di Roblox Studio dengan fitur fishing, digging + radar, boat, VIP villa, serta sistem monetization Robux yang dirancang untuk pengalaman eksplorasi santai.',
      en: 'Interactive Roblox Studio game prototype featuring fishing, digging + radar, boats, a VIP villa, and Robux monetization designed for relaxed exploration.',
    },
    metrics: ['Fishing & Digging', 'VIP Villa', 'Robux'],
    techStack: ['Roblox Studio', 'Luau', 'Gameplay Systems', 'Monetization'],
    coverImage: './assets/images/roblox-cover.jpeg',
    coverAlt: {
      id: 'Visual ikon proyek Roblox Studio Interactive Game Prototype',
      en: 'Visual icon for Roblox Studio Interactive Game Prototype',
    },
    actionLabel: { id: 'Buka Pengalaman Roblox', en: 'Open Roblox Experience' },
  },
  {
    slug: 'jarvis-desktop-assistant',
    title: {
      id: 'JARVIS — Prototipe Asisten AI Desktop Lokal',
      en: 'JARVIS — Local Desktop AI Assistant Prototype',
    },
    shortTitle: 'JARVIS',
    category: 'Web & Automation',
    type: 'documentation',
    url: '#/projects/jarvis-desktop-assistant',
    status: { id: 'Local Prototype • In Testing', en: 'Local Prototype • In Testing' },
    statusTone: 'testing',
    year: '2026',
    summary: {
      id: 'Asisten desktop lokal berbasis Python, Flask, SocketIO, API LLM (Gemini & Groq), Faster-Whisper, Edge-TTS, Playwright, dan PyMuPDF. Saat ini dalam tahap penyempurnaan UI dan pengujian alur kerja lokal.',
      en: 'Local desktop assistant built with Python, Flask, SocketIO, Gemini & Groq LLM APIs, Faster-Whisper, Edge-TTS, Playwright, and PyMuPDF. Currently in UI refinement and local workflow testing.',
    },
    metrics: ['Local AI', 'Voice I/O', 'SocketIO'],
    techStack: [
      'Python',
      'Flask',
      'SocketIO',
      'Gemini & Groq API',
      'Faster-Whisper',
      'Edge-TTS',
      'Playwright',
      'PyMuPDF',
    ],
    coverImage: './assets/images/jarvis-doc.jpeg',
    coverAlt: {
      id: 'Visual konsep antarmuka JARVIS — prototipe asisten AI desktop lokal',
      en: 'Concept visual for JARVIS — local desktop AI assistant prototype',
    },
    actionLabel: { id: 'Lihat Dokumentasi', en: 'View Documentation' },
    documentation: {
      id: {
        subtitle:
          'Asisten AI desktop lokal dengan alur suara dua arah, otomasi browser, dan pembaca dokumen.',
        overview:
          'JARVIS dirancang sebagai prototipe asisten desktop yang berjalan di lingkungan lokal pengguna. Sistem ini menggabungkan backend Python/Flask dengan komunikasi real-time SocketIO sehingga respons teks, status proses, dan output audio dapat diperbarui secara langsung di antarmuka web lokal.',
        background:
          'Kebutuhan untuk menguji integrasi LLM modern (Gemini & Groq) dengan input suara lokal, pembacaan dokumen PDF, serta otomasi browser mendorong pembangunan satu hub lokal terpadu. Fokus utama proyek ini bukan klaim produk siap komersial, melainkan eksplorasi arsitektur modular yang mudah diuji dan dikembangkan bertahap.',
        architecture: [
          {
            layer: 'Interface & Real-Time Bridge',
            detail:
              'Antarmuka web lokal terhubung ke server Flask melalui SocketIO untuk komunikasi dua arah tanpa reload.',
          },
          {
            layer: 'Speech Pipeline (Input & Output)',
            detail:
              'Faster-Whisper menangani transkripsi suara menjadi teks secara lokal, sementara Edge-TTS menghasilkan narasi suara respons.',
          },
          {
            layer: 'LLM Orchestration',
            detail:
              'Integrasi fleksibel ke API Gemini & Groq untuk penalaran bahasa alami dan peringkasan informasi.',
          },
          {
            layer: 'Utility Modules',
            detail:
              'Playwright digunakan untuk otomasi tugas web terkendali dan PyMuPDF untuk ekstraksi teks dari dokumen PDF.',
          },
        ],
        features: [
          'Komunikasi real-time berbasis Flask + SocketIO untuk pembaruan status tugas dan percakapan.',
          'Dukungan input suara menggunakan Faster-Whisper dan output suara natural menggunakan Edge-TTS.',
          'Integrasi ganda API LLM (Gemini & Groq) untuk fleksibilitas pengujian respons.',
          'Ekstraksi dan pembacaan isi file PDF lokal memanfaatkan PyMuPDF.',
          'Modul otomasi browser berbasis Playwright untuk alur kerja web berulang.',
        ],
        statusNotes: [
          'Status saat ini: Local Prototype • In Testing (berjalan di lingkungan lokal Windows).',
          'Fokus iterasi: penyempurnaan antarmuka (UI), stabilitas latensi voice pipeline, dan pengujian skenario harian.',
        ],
        images: [
          {
            src: './assets/images/jarvis-doc.jpeg',
            caption:
              'Identitas visual prototipe JARVIS — fokus pada inti pemrosesan lokal & sinyal real-time.',
          },
        ],
      },
      en: {
        subtitle:
          'A local desktop AI assistant featuring two-way voice I/O, browser automation, and document reading.',
        overview:
          'JARVIS is designed as a desktop assistant prototype running inside the user’s local environment. It combines a Python/Flask backend with real-time SocketIO messaging so text replies, task status, and audio output update seamlessly in a local web UI.',
        background:
          'Exploring how modern LLMs (Gemini & Groq) can work alongside local speech input, PDF reading, and controlled browser automation motivated building a unified local hub. Rather than claiming commercial readiness, the focus is on clean modular architecture that can be tested iteratively.',
        architecture: [
          {
            layer: 'Interface & Real-Time Bridge',
            detail:
              'Local web interface connected to a Flask server via SocketIO for instant two-way updates without page reloads.',
          },
          {
            layer: 'Speech Pipeline (Input & Output)',
            detail:
              'Faster-Whisper handles local speech-to-text transcription while Edge-TTS synthesizes natural spoken responses.',
          },
          {
            layer: 'LLM Orchestration',
            detail:
              'Flexible integration with Gemini & Groq APIs for natural language reasoning and summarization.',
          },
          {
            layer: 'Utility Modules',
            detail:
              'Playwright automates controlled browser workflows and PyMuPDF extracts text from local PDF documents.',
          },
        ],
        features: [
          'Real-time Flask + SocketIO messaging for live task and conversation updates.',
          'Voice input via Faster-Whisper and natural spoken output via Edge-TTS.',
          'Dual LLM API integration (Gemini & Groq) for flexible response testing.',
          'Local PDF extraction and reading powered by PyMuPDF.',
          'Playwright browser automation module for repetitive web workflows.',
        ],
        statusNotes: [
          'Current status: Local Prototype • In Testing (runs in a local Windows environment).',
          'Next iterations: UI refinement, voice pipeline latency stability, and daily workflow testing.',
        ],
        images: [
          {
            src: './assets/images/jarvis-doc.jpeg',
            caption:
              'Visual identity for the JARVIS prototype — emphasizing local processing and real-time signals.',
          },
        ],
      },
    },
  },
  {
    slug: 'mesin-konten',
    title: {
      id: 'Mesin Konten — Otomatisasi Generator Video Pendek Lokal',
      en: 'Mesin Konten — Local Short-Video Generator Automation',
    },
    shortTitle: 'Mesin Konten',
    category: 'Web & Automation',
    type: 'documentation',
    url: '#/projects/mesin-konten',
    status: { id: 'Local Prototype • In Testing', en: 'Local Prototype • In Testing' },
    statusTone: 'testing',
    year: '2026',
    summary: {
      id: 'Pipeline generator video pendek lokal berbasis Flask, Edge-TTS, Faster-Whisper, dan FFmpeg dengan efek Ken Burns untuk kategori Stoicism, Hidden History, Science, dan Urban Legends.',
      en: 'Local short-video generation pipeline built with Flask, Edge-TTS, Faster-Whisper, and FFmpeg using Ken Burns motion effects across Stoicism, Hidden History, Science, and Urban Legends.',
    },
    metrics: ['FFmpeg Pipeline', 'Ken Burns', 'Auto Subtitle'],
    techStack: ['Python', 'Flask', 'Edge-TTS', 'Faster-Whisper', 'FFmpeg'],
    coverImage: './assets/images/mesin-konten.jpeg',
    coverAlt: {
      id: 'Visual ikon proyek Mesin Konten — otomatisasi generator video pendek lokal',
      en: 'Visual icon for Mesin Konten — local short-video generator automation',
    },
    actionLabel: { id: 'Lihat Dokumentasi', en: 'View Documentation' },
    documentation: {
      id: {
        subtitle:
          'Pipeline lokal untuk menyusun narasi suara, subtitle tersinkronisasi, dan komposisi video pendek otomatis.',
        overview:
          'Mesin Konten adalah prototipe alat produksi video pendek yang dijalankan secara lokal untuk mempercepat proses penyusunan konten bertema Stoicism, Hidden History, Science, dan Urban Legends. Seluruh tahapan—mulai dari sintesis suara hingga rendering visual—dirangkai dalam satu alur Python & Flask.',
        background:
          'Pembuatan video pendek secara manual membutuhkan banyak langkah berulang seperti perekaman voice-over, penyusunan subtitle per segmen, dan pemberian gerak kamera pada gambar statis. Mesin Konten dibuat untuk menguji sejauh mana langkah-langkah tersebut dapat diotomasi secara rapi menggunakan FFmpeg dan model speech lokal.',
        architecture: [
          {
            layer: 'Control Panel (Flask)',
            detail:
              'Antarmuka lokal untuk memilih kategori konten, mengatur naskah, dan memantau progres pipeline rendering.',
          },
          {
            layer: 'Voice Generation',
            detail:
              'Edge-TTS menghasilkan file audio narasi dengan tempo dan artikulasi yang stabil untuk tiap kategori.',
          },
          {
            layer: 'Timing & Subtitles',
            detail:
              'Faster-Whisper menyelaraskan audio narasi menjadi timestamp yang dipakai untuk penataan subtitle otomatis.',
          },
          {
            layer: 'Video Assembly (FFmpeg)',
            detail:
              'Menggabungkan aset visual, efek gerak kamera Ken Burns, audio, dan subtitle menjadi video pendek akhir.',
          },
        ],
        features: [
          'Template alur produksi untuk 4 kategori utama: Stoicism, Hidden History, Science, dan Urban Legends.',
          'Sintesis narasi suara otomatis menggunakan Edge-TTS.',
          'Sinkronisasi timestamp audio & subtitle menggunakan Faster-Whisper.',
          'Rendering video otomatis berbasis FFmpeg dengan efek zoom/pan Ken Burns.',
        ],
        statusNotes: [
          'Status saat ini: Local Prototype • In Testing.',
          'Fokus iterasi: perbaikan antarmuka (UI), konsistensi timing subtitle lintas durasi, serta pengujian menyeluruh.',
        ],
        images: [
          {
            src: './assets/images/mesin-konten.jpeg',
            caption:
              'Identitas visual Mesin Konten — integrasi strip film, gelombang audio, dan otomasi pipeline.',
          },
        ],
      },
      en: {
        subtitle:
          'A local pipeline for assembling voice narration, synced subtitles, and automated short-form videos.',
        overview:
          'Mesin Konten is a local short-video production prototype built to streamline content creation across Stoicism, Hidden History, Science, and Urban Legends. Every stage—from voice synthesis to final video rendering—is orchestrated in a single Python & Flask workflow.',
        background:
          'Producing short videos manually involves repetitive steps such as recording voice-overs, timing subtitles, and animating still visuals. Mesin Konten explores how cleanly those steps can be automated with FFmpeg and local speech tools.',
        architecture: [
          {
            layer: 'Control Panel (Flask)',
            detail:
              'Local interface to select content categories, configure scripts, and monitor rendering progress.',
          },
          {
            layer: 'Voice Generation',
            detail:
              'Edge-TTS generates steady, articulate narration audio tailored to each content category.',
          },
          {
            layer: 'Timing & Subtitles',
            detail:
              'Faster-Whisper aligns narration audio into timestamps used for automated subtitle styling.',
          },
          {
            layer: 'Video Assembly (FFmpeg)',
            detail:
              'Combines visual assets, Ken Burns camera motion, voice-over audio, and subtitles into the final clip.',
          },
        ],
        features: [
          'Production templates for 4 core categories: Stoicism, Hidden History, Science, and Urban Legends.',
          'Automated voice-over synthesis using Edge-TTS.',
          'Audio-to-subtitle timestamp alignment with Faster-Whisper.',
          'Automated FFmpeg rendering with Ken Burns zoom/pan camera motion.',
        ],
        statusNotes: [
          'Current status: Local Prototype • In Testing.',
          'Next iterations: UI improvements, subtitle timing consistency across durations, and thorough testing.',
        ],
        images: [
          {
            src: './assets/images/mesin-konten.jpeg',
            caption:
              'Visual identity for Mesin Konten — combining filmstrip, audio waveform, and pipeline automation.',
          },
        ],
      },
    },
  },
  {
    slug: 'bagansiapiapi-zombie-apocalypse',
    title: {
      id: 'Bagansiapiapi: Zombie Apocalypse (Unity 3D Prototype)',
      en: 'Bagansiapiapi: Zombie Apocalypse (Unity 3D Prototype)',
    },
    shortTitle: 'Bagansiapiapi: ZA',
    category: 'Game Dev',
    type: 'documentation',
    url: '#/projects/bagansiapiapi-zombie-apocalypse',
    status: { id: 'In Development', en: 'In Development' },
    statusTone: 'dev',
    year: '2026',
    summary: {
      id: 'Prototipe game aksi-bertahan hidup 3D berlatar kota pesisir di Unity 3D dengan zona aman, interaksi NPC, dan sistem pertarungan dasar.',
      en: '3D action-survival game prototype set in a coastal town built with Unity 3D, featuring a safe zone, NPC interaction, and core combat mechanics.',
    },
    metrics: ['Unity 3D', 'C#', 'Survival'],
    techStack: ['Unity 3D', 'C#', 'Level Design', 'NPC Interaction', 'Combat Prototype'],
    coverImage: './assets/images/unity-zombie.jpeg',
    coverAlt: {
      id: 'Visual ikon proyek Bagansiapiapi: Zombie Apocalypse di Unity 3D',
      en: 'Visual icon for Bagansiapiapi: Zombie Apocalypse in Unity 3D',
    },
    actionLabel: { id: 'Lihat Dokumentasi', en: 'View Documentation' },
    documentation: {
      id: {
        subtitle:
          'Prototipe game aksi-bertahan hidup 3D berlatar kota pesisir dengan zona aman dan interaksi NPC.',
        overview:
          'Bagansiapiapi: Zombie Apocalypse adalah prototipe game 3D yang dibangun menggunakan Unity 3D dan C#. Proyek ini mengangkat suasana kota pesisir sebagai latar utama, memadukan eksplorasi zona aman, interaksi dengan NPC, serta mekanisme pertarungan bertahan hidup.',
        background:
          'Proyek ini dimulai sebagai eksplorasi perancangan dunia 3D bertema lokal dengan nuansa atmosferik. Fokus pengembangan awal adalah membangun fondasi gameplay inti—pergerakan karakter, struktur zona aman, dan alur interaksi dasar—sebelum masuk ke tahap pemolesan aset visual dan keseimbangan pertarungan.',
        architecture: [
          {
            layer: 'Environment & Safe Zone',
            detail:
              'Penyusunan area kota pesisir 3D dan batas zona aman sebagai titik awal navigasi dan pemulihan pemain.',
          },
          {
            layer: 'Character & Combat Controller',
            detail:
              'Skrip C# di Unity untuk kendali pemain, respons pertarungan dasar, dan manajemen status bertahan hidup.',
          },
          {
            layer: 'NPC Interaction System',
            detail:
              'Mekanisme interaksi sederhana dengan karakter NPC di dalam zona aman untuk mendukung progres alur permainan.',
          },
        ],
        features: [
          'Latar kota pesisir 3D yang terinspirasi dari nuansa Bagansiapiapi.',
          'Sistem zona aman sebagai pusat interaksi dan persiapan pemain.',
          'Interaksi dasar dengan NPC untuk mendukung narasi dan panduan gameplay.',
          'Prototipe mekanisme pertarungan aksi-bertahan hidup berbasis C#.',
        ],
        statusNotes: [
          'Status saat ini: In Development (prototipe Unity 3D).',
          'Fokus iterasi: penyempurnaan sistem pertarungan, optimasi scene 3D, dan pengembangan alur misi zona aman.',
        ],
        images: [
          {
            src: './assets/images/unity-zombie.jpeg',
            caption:
              'Ilustrasi konsep Bagansiapiapi: Zombie Apocalypse — siluet kota pesisir dan kompas navigasi.',
          },
        ],
      },
      en: {
        subtitle:
          'A 3D action-survival prototype set in a coastal town with safe zones and NPC interactions.',
        overview:
          'Bagansiapiapi: Zombie Apocalypse is a 3D game prototype built in Unity 3D and C#. Set in an atmospheric coastal town, it combines safe-zone exploration, NPC dialogue/interactions, and survival combat mechanics.',
        background:
          'The project started as a local-themed 3D world-building experiment. Early development focuses on establishing core gameplay foundations—character movement, safe-zone structure, and basic interaction loops—before visual asset polish and combat balancing.',
        architecture: [
          {
            layer: 'Environment & Safe Zone',
            detail:
              '3D coastal town layout and safe-zone boundaries serving as the player’s navigation hub and recovery point.',
          },
          {
            layer: 'Character & Combat Controller',
            detail:
              'Unity C# scripts handling player movement, core combat responsiveness, and survival state tracking.',
          },
          {
            layer: 'NPC Interaction System',
            detail:
              'Lightweight interaction system for NPCs inside the safe zone to guide progression and context.',
          },
        ],
        features: [
          '3D coastal town setting inspired by the atmosphere of Bagansiapiapi.',
          'Safe-zone system acting as the central hub for preparation and interaction.',
          'Core NPC interactions supporting narrative context and gameplay guidance.',
          'C#-based action-survival combat prototype.',
        ],
        statusNotes: [
          'Current status: In Development (Unity 3D prototype).',
          'Next iterations: combat feel refinement, 3D scene optimization, and safe-zone mission flow.',
        ],
        images: [
          {
            src: './assets/images/unity-zombie.jpeg',
            caption:
              'Concept illustration for Bagansiapiapi: Zombie Apocalypse — coastal town silhouette and compass.',
          },
        ],
      },
    },
  },
];

export function localizeProject(project, lang = 'id') {
  if (!project) return null;
  const pick = (field) => (typeof field === 'object' && field !== null ? field[lang] || field.id : field);
  return {
    ...project,
    title: pick(project.title),
    status: pick(project.status),
    summary: pick(project.summary),
    coverAlt: pick(project.coverAlt),
    actionLabel: pick(project.actionLabel),
    documentation: project.documentation ? pick(project.documentation) : null,
  };
}

export const getProjectBySlug = (slug, lang = 'id') => {
  const found = projects.find((project) => project.slug === slug);
  return localizeProject(found, lang);
};
