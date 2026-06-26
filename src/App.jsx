import { useMemo, useRef, useState } from 'react'

const imageBase = '/day-assets/'
const musicSrc = '/day-assets/rahatlatici-muzik.mp3'

const moments = [
  { time: '05:20', title: 'Sabah namazı', tag: 'İbadet', image: 'sabahnamazı (1).jpeg', text: 'Gün sakin ve huzurlu başlıyor.', energy: 30 },
  { time: '06:15', title: 'Beş dakika daha', tag: 'Uyku', image: '2.yatış.jpeg', text: 'Alarm çalıyor ama yatak hâlâ çok güçlü.', energy: 15 },
  { time: '07:05', title: 'Hazırlık', tag: 'Rutin', image: 'dişfırça.jpeg', text: 'Dişler fırçalanıyor, sistem açılıyor.', energy: 45 },
  { time: '07:40', title: 'Kahvaltı', tag: 'Yemek', image: 'kahvaltı.jpg.jpeg', text: 'Güne sağlam bir sofrayla giriş.', energy: 65 },
  { time: '09:10', title: 'Sabah dersi', tag: 'Ders', image: 'sabahders.jpeg', text: 'Arkadaşlarla ders modu açılıyor.', energy: 55 },
  { time: '12:20', title: 'Öğle arası', tag: 'Mola', image: 'öğlearası.jpeg', text: 'Çimde kısa mola, gün nefes alıyor.', energy: 62 },
  { time: '13:35', title: 'Öğleden sonra ders', tag: 'Ders', image: 'öğledensonraders.jpeg.jpeg', text: 'Kamera önde, sınıf arkada.', energy: 58 },
  { time: '15:10', title: 'İkindi namazı', tag: 'İbadet', image: 'ikindinamazı.jpeg', text: 'Günün ortasında sakin bir duruş.', energy: 50 },
  { time: '16:05', title: 'Okul çıkışı', tag: 'Yol', image: 'okuldönüş.jpg', text: 'Ders bitiyor, motorlar hazır.', energy: 75 },
  { time: '16:30', title: 'Motor turu', tag: 'Yol', image: 'motor.jpeg', text: 'Günün hareketli kısmı başlıyor.', energy: 80 },
  { time: '17:00', title: 'Halı saha', tag: 'Spor', image: 'halısaha.jpeg.jpg', text: 'Takım hazır, rekabet başlıyor.', energy: 90 },
  { time: '18:20', title: 'Günlük tekrar', tag: 'Ders', image: 'günlüktekrar.jpeg', text: 'Defter açık, konular toparlanıyor.', energy: 60 },
  { time: '18:55', title: 'Kitap ve kahve', tag: 'Mola', image: 'kitap_kahve.jpeg', text: 'Biraz kahve, biraz kitap, güzel sakinlik.', energy: 52 },
  { time: '19:35', title: 'Proje zamanı', tag: 'Proje', image: 'proje.jpg', text: 'Kulaklık takıldıysa ciddi işler başlamıştır.', energy: 70 },
  { time: '20:15', title: 'Akşam namazı', tag: 'İbadet', image: 'akşam namazı.jpg.jpeg', text: 'Günün temposu kısa bir an duruyor.', energy: 45 },
  { time: '20:45', title: 'Akşam yemeği', tag: 'Yemek', image: 'akşamyemek.jpeg', text: 'Kalabalık masa, güzel muhabbet.', energy: 72 },
  { time: '21:25', title: 'İkram saati', tag: 'Arkadaş', image: 'ikram1.jpeg.jpeg', text: 'Tatlı, içecek, selfie ve sohbet.', energy: 78 },
  { time: '22:10', title: 'PlayStation', tag: 'Oyun', image: 'ps.jpeg', text: 'Skor tabelası konuşuyor.', energy: 82 },
  { time: '23:05', title: 'Yatsı namazı', tag: 'İbadet', image: 'yatsı namazı.jpg.png', text: 'Günün son huzurlu durağı.', energy: 38 },
  { time: '23:50', title: 'Uyku', tag: 'Uyku', image: 'uyku.jpeg', text: 'Gün kaydedildi, sistem kapanıyor.', energy: 10 },
]

const filters = ['Tümü', 'Ders', 'İbadet', 'Yemek', 'Mola', 'Spor', 'Oyun', 'Uyku']

export default function App() {
  const audioRef = useRef(null)
  const [active, setActive] = useState(0)
  const [filter, setFilter] = useState('Tümü')
  const [score, setScore] = useState(0)
  const [dark, setDark] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  const [preview, setPreview] = useState(null)

  const current = moments[active]

  const visibleMoments = useMemo(() => {
    if (filter === 'Tümü') return moments
    return moments.filter((item) => item.tag === filter)
  }, [filter])

  const next = () => setActive((active + 1) % moments.length)
  const prev = () => setActive((active - 1 + moments.length) % moments.length)
  const random = () => setActive(Math.floor(Math.random() * moments.length))

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = 0.35
    audio.loop = true

    if (musicOn) {
      audio.pause()
      setMusicOn(false)
      return
    }

    try {
      await audio.play()
      setMusicOn(true)
    } catch {
      setMusicOn(false)
    }
  }

  return (
    <>
      <style>{styles}</style>

      <main className={dark ? 'app dark' : 'app'}>
        <audio ref={audioRef} src={musicSrc} preload="auto" loop />

        <header className="hero">
          <div className="heroText">
            <span className="badge">24 Saatlik Hikaye</span>
            <h1>Bir Günüm</h1>
            <p>Namaz, okul, arkadaşlar, ders, spor, yemek ve oyunla geçen hareketli bir gün.</p>

            <div className="actions">
              <button onClick={prev}>Önceki</button>
              <button className="mainBtn" onClick={next}>Sonraki</button>
              <button onClick={random}>Karıştır</button>
            </div>
          </div>

          <button className="heroPhoto" onClick={() => setPreview(current)}>
            <img src={imageBase + current.image} alt={current.title} />
            <div className="photoInfo">
              <span>{current.time}</span>
              <h2>{current.title}</h2>
              <p>{current.text}</p>
            </div>
          </button>
        </header>

        <section className="controlPanel">
          <div>
            <span>Enerji</span>
            <strong>{current.energy}/100</strong>
            <div className="bar">
              <i style={{ width: `${current.energy}%` }} />
            </div>
          </div>

          <div className="miniActions">
            <button onClick={() => setScore(score + 1)}>Anı Yakala: {score}</button>
            <button onClick={toggleMusic}>{musicOn ? 'Müziği Kapat' : 'Müziği Aç'}</button>
            <button onClick={() => setDark(!dark)}>{dark ? 'Gündüz Modu' : 'Gece Modu'}</button>
          </div>
        </section>

        <section className="filters">
          {filters.map((item) => (
            <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>
              {item}
            </button>
          ))}
        </section>

        <section className="timeline">
          {visibleMoments.map((item) => {
            const index = moments.indexOf(item)

            return (
              <article key={item.time + item.title} className={index === active ? 'card active' : 'card'}>
                <button className="cardImage" onClick={() => { setActive(index); setPreview(item) }}>
                  <img src={imageBase + item.image} alt={item.title} />
                </button>

                <div className="cardBody">
                  <span>{item.time} / {item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <button onClick={() => setActive(index)}>Bu ana git</button>
                </div>
              </article>
            )
          })}
        </section>

        {preview && (
          <div className="lightbox" onClick={() => setPreview(null)}>
            <button className="close">x</button>
            <img src={imageBase + preview.image} alt={preview.title} />
          </div>
        )}
      </main>
    </>
  )
}

const styles = `
* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: Inter, system-ui, Arial, sans-serif;
  background: #f4f0e8;
}

button { font: inherit; }

.app {
  min-height: 100vh;
  padding: 28px;
  color: #17202a;
  background:
    radial-gradient(circle at top left, rgba(47, 138, 136, .20), transparent 35%),
    linear-gradient(135deg, #fff4df, #eef7f6 55%, #f7f7fb);
}

.app.dark {
  color: #f8f3ea;
  background: linear-gradient(135deg, #111721, #202431 55%, #101316);
}

.hero {
  display: grid;
  grid-template-columns: .9fr 1.1fr;
  gap: 28px;
  align-items: center;
  max-width: 1180px;
  min-height: 78vh;
  margin: 0 auto;
}

.badge {
  display: inline-block;
  padding: 8px 12px;
  border-radius: 8px;
  background: #17202a;
  color: white;
  font-weight: 800;
}

.app.dark .badge {
  background: #f8f3ea;
  color: #17202a;
}

h1 {
  margin: 18px 0 12px;
  font-size: clamp(48px, 9vw, 120px);
  line-height: .9;
}

.heroText p {
  max-width: 520px;
  font-size: 20px;
  line-height: 1.5;
  opacity: .78;
}

.actions, .miniActions, .filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.actions button, .miniActions button, .filters button, .cardBody button {
  min-height: 42px;
  padding: 0 14px;
  border: 1px solid rgba(0, 0, 0, .12);
  border-radius: 8px;
  cursor: pointer;
  background: rgba(255, 255, 255, .75);
  font-weight: 800;
}

.mainBtn, .filters .selected {
  background: #2f8a88 !important;
  color: white;
}

.heroPhoto {
  position: relative;
  height: min(72vh, 680px);
  min-height: 460px;
  overflow: hidden;
  border: 0;
  border-radius: 8px;
  cursor: zoom-in;
  background: #111;
  box-shadow: 0 30px 90px rgba(0, 0, 0, .22);
}

.heroPhoto img, .cardImage img, .lightbox img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.heroPhoto img, .cardImage img {
  transition: transform .4s ease;
}

.heroPhoto:hover img, .cardImage:hover img {
  transform: scale(1.04);
}

.photoInfo {
  position: absolute;
  left: 18px;
  right: 18px;
  bottom: 18px;
  padding: 16px;
  border-radius: 8px;
  color: white;
  text-align: left;
  background: rgba(0, 0, 0, .55);
  backdrop-filter: blur(10px);
}

.photoInfo span {
  font-weight: 900;
  color: #82d8d6;
}

.photoInfo h2 {
  margin: 5px 0;
  font-size: 34px;
}

.photoInfo p {
  margin: 0;
}

.controlPanel {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 18px;
  max-width: 1180px;
  margin: 0 auto 18px;
  padding: 16px;
  border-radius: 8px;
  background: rgba(255, 255, 255, .68);
}

.app.dark .controlPanel, .app.dark .card {
  background: rgba(255, 255, 255, .08);
}

.controlPanel span {
  display: block;
  opacity: .7;
  font-weight: 800;
}

.bar {
  height: 9px;
  margin-top: 10px;
  overflow: hidden;
  border-radius: 8px;
  background: rgba(0, 0, 0, .14);
}

.bar i {
  display: block;
  height: 100%;
  border-radius: 8px;
  background: #2f8a88;
}

.filters {
  max-width: 1180px;
  margin: 0 auto 24px;
}

.timeline {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  max-width: 1180px;
  margin: 0 auto;
}

.card {
  overflow: hidden;
  border-radius: 8px;
  background: rgba(255, 255, 255, .82);
  box-shadow: 0 16px 40px rgba(0, 0, 0, .08);
}

.card.active {
  outline: 3px solid #2f8a88;
}

.cardImage {
  width: 100%;
  aspect-ratio: 4 / 3;
  border: 0;
  padding: 0;
  cursor: zoom-in;
  background: #111;
}

.cardBody {
  padding: 14px;
}

.cardBody span {
  color: #2f8a88;
  font-weight: 900;
}

.cardBody h3 {
  margin: 6px 0;
  font-size: 22px;
}

.cardBody p {
  min-height: 48px;
  opacity: .75;
}

.lightbox {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgba(0, 0, 0, .86);
}

.lightbox img {
  max-width: min(100%, 1000px);
  max-height: 88vh;
  border-radius: 8px;
  object-fit: contain;
}

.close {
  position: fixed;
  top: 18px;
  right: 18px;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 8px;
  color: white;
  background: rgba(255, 255, 255, .2);
  cursor: pointer;
  font-size: 20px;
  font-weight: 900;
}

@media (max-width: 850px) {
  .hero, .controlPanel, .timeline {
    grid-template-columns: 1fr;
  }

  .hero { min-height: auto; }

  .heroPhoto { min-height: 380px; }
}

@media (max-width: 520px) {
  .app { padding: 14px; }

  .actions button, .miniActions button {
    width: 100%;
  }

  .photoInfo h2 {
    font-size: 26px;
  }
}
`