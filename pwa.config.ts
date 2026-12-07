
import { defineConfig } from '@/types/config';

export default defineConfig({
  manifest: {
    id: '/',
    name: 'Daily Study',
    short_name: 'Daily Study',
    description:
      'Daily Study – SSC Stenographer preparation, study videos, notes, practice and revision.',

    dir: 'auto',
    lang: 'en-IN',

    background_color: '#FFFFFF',
    theme_color: '#047857',

    display: 'standalone',
    display_override: ['standalone', 'minimal-ui'],

    // Allow portrait and landscape orientation.
    orientation: 'any',

    scope: '/',
    start_url: '/?utm_source=homescreen',

    prefer_related_applications: false,

    categories: [
      'education',
      'productivity',
      'books',
    ],

    launch_handler: {
      client_mode: 'navigate-existing',
    },

    shortcuts: [
      {
        name: 'Daily Study Home',
        short_name: 'Home',
        description: 'Open Daily Study homepage',
        url: '/',
      },
      {
        name: 'Study Videos',
        short_name: 'Videos',
        description: 'Open Daily Study Videos',
        url: '/2026/12/daily-study.html',
      },
    ],
  },

  pwa: {
    logs: true,
  },

  oneSignal: {
    enabled: false,
    appId: '********-****-****-****-************',
    allowLocalhostAsSecureOrigin: true,
  },

  origin: 'https://aspirant0505.blogspot.com',
});
