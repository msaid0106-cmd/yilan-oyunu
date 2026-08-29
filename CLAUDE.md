# Yılan Oyunu

Vite + TypeScript, framework yok. Render HTML5 Canvas 2D. Çıktı statik.

## Komutlar

- `npm run dev` — geliştirme sunucusu
- `npm run build` — typecheck + prod build (`dist/`)
- `npm run lint` — ESLint
- `npm run typecheck` — `tsc --noEmit`
- `npm run format` — Prettier

## Klasör kuralı

`src/game/` DOM'a ve canvas'a dokunmaz: state alır, state döner (saf fonksiyonlar).
Çizim `src/render/`, giriş `src/input/`, kalıcılık `src/storage/`, ekran yönetimi `src/main.ts`.

## Notlar

- Oyun döngüsü `requestAnimationFrame` + biriktirici; `setInterval` kullanılmaz.
- Sabitler: ızgara/hücre `src/game/grid.ts`, hız `src/game/state.ts`.
- En yüksek skor `localStorage` `snake:highscore`.
- Ayrıntılı proje dokümanı: `yilan-oyunu.md`.
