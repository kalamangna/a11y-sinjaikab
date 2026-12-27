export const translations = {
  id: {
    widgetTitle: 'Aksesibilitas Web',
    reset: 'Reset Pengaturan',
    close: 'Tutup',
    toggleLang: 'Ganti bahasa ke Inggris',
    resetDone: 'Semua pengaturan kembali ke normal',
    resetAlreadyNormal: 'Pengaturan sudah normal',
    activeCount: '{count} aktif',
    readingGuideHint: 'Gerakkan kursor atau jari untuk memandu bacaan',
    sinjaikabWeb: 'sinjaikab.go.id',
    sinjaikabWebTitle: 'Buka sinjaikab.go.id (tab baru)',
    features: {
      textSize: {
        title: 'Ukuran Teks',
        desc: 'Perbesar teks hingga +45%',
        levels: ['Normal', '+15%', '+30%', '+45%']
      },
      contrast: {
        title: 'Mode Kontras',
        desc: 'Gelap, terang, balik warna, atau monokrom',
        modes: {
          normal: 'Normal',
          dark: 'Gelap',
          light: 'Terang',
          invert: 'Balik Warna',
          monochrome: 'Monokrom'
        }
      },
      dyslexiaFont: {
        title: 'Font Disleksia',
        desc: 'Ganti ke font OpenDyslexic',
        active: 'Aktif',
        inactive: 'Nonaktif'
      },
      textSpacing: {
        title: 'Jarak Teks',
        desc: 'Atur jarak huruf dan tinggi baris',
        levels: ['Normal', 'Lebar', 'Sangat Lebar']
      },
      highlightLinks: {
        title: 'Sorot Tautan',
        desc: 'Beri sorotan pada semua tautan',
        active: 'Aktif',
        inactive: 'Nonaktif'
      },
      cursor: {
        title: 'Kursor & Panduan',
        desc: 'Perbesar kursor atau garis baca',
        modes: {
          normal: 'Normal',
          big: 'Kursor Besar',
          readingGuide: 'Garis Baca'
        }
      },
      pauseAnimations: {
        title: 'Hentikan Animasi',
        desc: 'Hentikan gerakan dan kedipan',
        active: 'Aktif',
        inactive: 'Nonaktif'
      }
    }
  },
  en: {
    widgetTitle: 'Web Accessibility',
    reset: 'Reset Settings',
    close: 'Close',
    toggleLang: 'Switch language to Indonesian',
    resetDone: 'All settings restored to normal',
    resetAlreadyNormal: 'Settings are already normal',
    activeCount: '{count} active',
    readingGuideHint: 'Move cursor or finger to guide reading',
    sinjaikabWeb: 'sinjaikab.go.id',
    sinjaikabWebTitle: 'Open sinjaikab.go.id (new tab)',
    features: {
      textSize: {
        title: 'Text Size',
        desc: 'Enlarge text up to +45%',
        levels: ['Normal', '+15%', '+30%', '+45%']
      },
      contrast: {
        title: 'Contrast Mode',
        desc: 'Dark, light, invert, or monochrome',
        modes: {
          normal: 'Normal',
          dark: 'Dark',
          light: 'Light',
          invert: 'Invert',
          monochrome: 'Monochrome'
        }
      },
      dyslexiaFont: {
        title: 'Dyslexia Font',
        desc: 'Switch to OpenDyslexic font',
        active: 'Active',
        inactive: 'Inactive'
      },
      textSpacing: {
        title: 'Text Spacing',
        desc: 'Adjust letter and line spacing',
        levels: ['Normal', 'Wide', 'Extra Wide']
      },
      highlightLinks: {
        title: 'Highlight Links',
        desc: 'Highlight and underline links',
        active: 'Active',
        inactive: 'Inactive'
      },
      cursor: {
        title: 'Cursor & Guide',
        desc: 'Enlarge cursor or reading guide line',
        modes: {
          normal: 'Normal',
          big: 'Big Cursor',
          readingGuide: 'Reading Guide'
        }
      },
      pauseAnimations: {
        title: 'Pause Animations',
        desc: 'Stop page motion and blinking',
        active: 'Active',
        inactive: 'Inactive'
      }
    }
  }
};

export function detectLanguage(configuredLang) {
  if (configuredLang && translations[configuredLang]) {
    return configuredLang;
  }
  const htmlLang = document.documentElement.lang?.toLowerCase().slice(0, 2);
  if (htmlLang && translations[htmlLang]) {
    return htmlLang;
  }
  return 'id'; // default Bahasa Indonesia
}
