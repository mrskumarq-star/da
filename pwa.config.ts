import { defineConfig } from '@/types/config';

export default defineConfig({
  manifest: {
    id: '/',
    name: 'Daily Study',
    short_name: 'Daily Study',
    description: 'Daily Study – SSC Stenographer Preparation',
    dir: 'auto',
    lang: 'en-IN',
    background_color: '#FFFFFF',
    theme_color: '#047857',
    display: 'standalone',
    orientation: 'natural',
    scope: '/',
    start_url: '/?utm_source=homescreen',
    prefer_related_applications: false,
    shortcuts: [
      {
        name: 'Shortcut 1',
        short_name: 'Shortcut 1',
        description: 'Shortcut 1 description goes here...',
        url: '/search/label/shortcut-1?utm_source=homescreen',
      },
      {
        name: 'Shortcut 2',
        short_name: 'Shortcut 2',
        description: 'Shortcut 2 description goes here...',
        url: '/search/label/shortcut-2?utm_source=homescreen',
      },
    ],
  },

  pwa: {
    logs: true,
  },

  // OneSignal is only available if you are using cloudflare workers
  oneSignal: {
    enabled: false,
    appId: '********-****-****-****-************',
    allowLocalhostAsSecureOrigin: true,
  },

  // Blogspot origin for jsDelivr
  origin: 'https://aspirant0505.blogspot.com',
});
