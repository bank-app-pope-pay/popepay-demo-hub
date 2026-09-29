export async function registerOfflineApp() {
 if (!('serviceWorker' in navigator)) return;
 const host = location.hostname;
 const refused = !import.meta.env.PROD || window.self !== window.top || host.startsWith('id-preview--') || host.startsWith('preview--') || host === 'lovableproject.com' || host.endsWith('.lovableproject.com') || host === 'lovableproject-dev.com' || host.endsWith('.lovableproject-dev.com') || host === 'beta.lovable.dev' || host.endsWith('.beta.lovable.dev') || new URLSearchParams(location.search).has('sw') && new URLSearchParams(location.search).get('sw') === 'off';
 if (refused) { const registrations = await navigator.serviceWorker.getRegistrations(); await Promise.all(registrations.filter(r => r.active?.scriptURL.endsWith('/sw.js') || r.waiting?.scriptURL.endsWith('/sw.js') || r.installing?.scriptURL.endsWith('/sw.js')).map(r => r.unregister())); return; }
 const { registerSW } = await import('virtual:pwa-register');
 registerSW({ immediate: true });
}
