// Web dosyalarını www/ klasörüne kopyalar. Yönetim paneli ve sunucuya özel dosyalar pakete girmez.
import { cpSync, rmSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const src = new URL('..', import.meta.url).pathname, out = new URL('./www', import.meta.url).pathname;
const skip = new Set(['app', 'supabase', '.git', '.impeccable', 'admin.html', 'admin.js', 'admin.css', 'vercel.json', 'sw.js', 'robots.txt', 'sitemap.xml', 'README.md', 'DESIGN.md', 'PRODUCT.md', 'node_modules']);
rmSync(out, { recursive: true, force: true }); mkdirSync(out);
for (const f of readdirSync(src)) if (!skip.has(f) && !f.startsWith('.')) cpSync(join(src, f), join(out, f), { recursive: true });
console.log('www hazır');
