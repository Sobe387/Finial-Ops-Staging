self.addEventListener('push', event => {
  event.waitUntil(self.registration.showNotification('Finial Ops Staging', {
    body: 'You have a new notification.',
    icon: new URL('finial-icon-192.png', self.registration.scope).href,
    tag: 'finial-ops-staging-notification'
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const existing = windows.find(client => client.url.startsWith(self.registration.scope));
    if (existing) await existing.focus();
    else await self.clients.openWindow(self.registration.scope);
  })());
});
