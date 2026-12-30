// หน้า play/ ปิดแล้ว ตัวนี้มาแทนตัวเก็บไฟล์ออฟไลน์ของเกมในเครื่องที่เคยเปิด
// ลบเฉพาะไฟล์ที่เก็บจาก play/ เลิกลงทะเบียนตัวเอง แล้วโหลดหน้าที่เปิดค้างใหม่ให้เห็นหน้าปิด
// ห้ามแตะไฟล์ของหน้าอื่นใน origin เดียวกัน หน้าแรกของเว็บใช้ชื่อขึ้นต้นเดียวกัน
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
	event.waitUntil((async () => {
		const scope = self.registration.scope;
		for (const name of await caches.keys()) {
			const cache = await caches.open(name);
			const all = await cache.keys();
			const mine = all.filter((r) => r.url.startsWith(scope));
			await Promise.all(mine.map((r) => cache.delete(r)));
			if (mine.length && mine.length === all.length) {
				await caches.delete(name);
			}
		}
		const open = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
		await self.registration.unregister();
		await Promise.all(open.filter((c) => c.url.startsWith(scope)).map((c) => c.navigate(c.url).catch(() => {})));
	})());
});
