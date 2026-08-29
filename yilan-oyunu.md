# Yılan Oyunu — Proje Dokümanı

Web tabanlı, tek sayfa, offline çalışan basit yılan oyunu.

## 1. Stack

- Vite + TypeScript (framework yok)
- Render: HTML5 Canvas 2D
- Stil: tek `style.css`
- Build çıktısı statik → Netlify / GitHub Pages

## 2. Oyun Kuralları

- Izgara: 20 x 20 hücre, hücre boyutu 20px (canvas 400x400)
- Yılan 3 parça uzunlukta, ortada, sağa doğru başlar
- Her tick'te bir hücre ilerler; başlangıç tick = 150ms
- Yem yenince: uzunluk +1, skor +1, tick 2ms azalır (min 70ms)
- Yem, yılanın üzerinde olmayan rastgele boş hücreye doğar
- Ölüm: duvara çarpma veya kendi gövdesine çarpma
- 180° dönüş yasak (sağa giderken sola basılamaz)
- Yön girişi kuyruğa alınır, tick'te işlenir (tek tick'te çift dönüş engellenir)

## 3. Kontroller

| Giriş             | Aksiyon          |
| ----------------- | ---------------- |
| Ok tuşları / WASD | Yön              |
| Space             | Duraklat / devam |
| R                 | Yeniden başlat   |
| Ekranda swipe     | Mobil yön        |

## 4. Ekranlar

1. **Başlangıç**: oyun adı, en yüksek skor, "Başla" butonu
2. **Oyun**: canvas + üstte skor
3. **Game Over**: skor, en yüksek skor, "Tekrar Oyna"

En yüksek skor `localStorage` içinde `snake:highscore` anahtarında tutulur.

## 5. Klasör Yapısı (feature-first)

```
src/
  main.ts              # giriş noktası, ekran yönetimi
  game/
    state.ts           # GameState tipi, initialState()
    logic.ts           # tick(state): state — saf fonksiyon, DOM yok
    grid.ts            # hücre/koordinat yardımcıları
    food.ts            # yem doğurma
  render/
    canvas.ts          # state'i canvas'a çizer
    hud.ts             # skor ve ekranlar
  input/
    keyboard.ts
    touch.ts
  storage/
    highscore.ts
  style.css
index.html
```

Kural: `game/` klasörü DOM'a ve canvas'a dokunmaz. Sadece state alır, state döner. Test edilebilirliği bu ayrım sağlar.

## 6. Temel Tipler

```ts
type Point = { x: number; y: number };
type Direction = "up" | "down" | "left" | "right";
type Status = "idle" | "running" | "paused" | "over";

type GameState = {
  snake: Point[]; // [0] = baş
  direction: Direction;
  pendingDirection: Direction | null;
  food: Point;
  score: number;
  status: Status;
  tickMs: number;
};
```

## 7. Oyun Döngüsü

`requestAnimationFrame` ile çalışır, birikmiş süre `tickMs`'i geçince `tick()` çağrılır. `setInterval` kullanılmaz.

## 8. Düzen Protokolü

- Prettier + ESLint + `tsc --noEmit` + pre-commit hook (husky + lint-staged)
- Proje kökünde kısa `CLAUDE.md`: stack, klasör kuralı, komutlar
- `npm run dev` / `npm run build` / `npm run lint` / `npm run typecheck`

## 9. Yapılacaklar Sırası

1. Vite + TS iskeleti, düzen protokolü kurulumu
2. `game/` saf mantık (tick, çarpışma, yem)
3. Canvas render
4. Klavye girişi + oyun döngüsü
5. Ekranlar + skor + localStorage
6. Mobil swipe + responsive canvas
7. Build ve deploy

## 10. Kapsam Dışı (v1)

Çoklu oyuncu, seviyeler, engeller, ses, animasyon, sunucu.
