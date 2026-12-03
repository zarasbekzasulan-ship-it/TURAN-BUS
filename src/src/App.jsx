
import { useMemo, useState } from 'react'

const cities = ['Алматы', 'Шымкент', 'Сарыагаш', 'Астана']

const trips = [
  { id: 1, from: 'Алматы', to: 'Сарыагаш', time: '21:00', arrival: '08:30', price: 12000, seats: 18, date: 'Ежедневно' },
  { id: 2, from: 'Сарыагаш', to: 'Алматы', time: '20:30', arrival: '08:00', price: 12000, seats: 12, date: 'Ежедневно' },
  { id: 3, from: 'Алматы', to: 'Сарыагаш', time: '19:00', arrival: '06:30', price: 14000, seats: 9, date: 'По расписанию' },
]

function App() {
  const [from, setFrom] = useState('Алматы')
  const [to, setTo] = useState('Сарыагаш')
  const [date, setDate] = useState('')
  const [searched, setSearched] = useState(false)
  const [selectedTrip, setSelectedTrip] = useState(null)
  const [seat, setSeat] = useState(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [notice, setNotice] = useState('')

  const results = useMemo(
    () => trips.filter(t => t.from === from && t.to === to),
    [from, to]
  )

  function searchTrips(e) {
    e.preventDefault()
    setSearched(true)
    setSelectedTrip(null)
    setSeat(null)
    setNotice('')
  }

  function reverseRoute() {
    setFrom(to)
    setTo(from)
    setSearched(false)
    setSelectedTrip(null)
    setSeat(null)
    setNotice('')
  }

  function book(e) {
    e.preventDefault()
    if (!selectedTrip || !seat || !name.trim() || !phone.trim()) return

    setNotice(
      `Заявка подготовлена: ${name}, место ${seat}, ${selectedTrip.from} — ${selectedTrip.to}. Это демонстрационный режим: билет ещё не оплачен и не подтверждён оператором.`
    )
    setSelectedTrip(null)
    setSeat(null)
    setName('')
    setPhone('')
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="TURAN BUS — главная">
          <span className="brand-mark">T</span>
          <span><b>TURAN</b><small>BUS</small></span>
        </a>
        <nav>
          <a href="#routes">Маршруты</a>
          <a href="#about">О сервисе</a>
          <a href="#contacts">Контакты</a>
        </nav>
        <a className="top-phone" href="tel:+77000000000">Связаться с нами</a>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-dot" /> ПОЕЗДКИ ПО КАЗАХСТАНУ</div>
            <h1>Дорога домой<br /><em>становится ближе.</em></h1>
            <p className="hero-copy">Находите удобные автобусные рейсы, выбирайте место и оставляйте заявку на билет онлайн.</p>
            <div className="hero-points">
              <span>✓ Удобный выбор рейса</span>
              <span>✓ Поддержка пассажиров</span>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="sun"></div>
            <div className="road-line"></div>
            <div className="bus-illustration">
              <div className="bus-window"><i></i><i></i><i></i><i></i></div>
              <div className="bus-front"></div>
              <div className="bus-wheel wheel-one"></div>
              <div className="bus-wheel wheel-two"></div>
              <div className="bus-label">TURAN BUS</div>
            </div>
            <div className="art-caption">ВАШ ПУТЬ · НАША ЗАБОТА</div>
          </div>
          <div className="hero-stamp"><strong>TB</strong><span>НАДЁЖНО<br />И УДОБНО</span></div>
        </section>

        <section className="search-wrap" id="routes">
          <div className="search-heading">
            <div>
              <span className="section-kicker">ПЛАНИРУЙТЕ ПОЕЗДКУ</span>
              <h2>Найдите свой рейс</h2>
            </div>
            <span className="search-note">Всего несколько шагов до поездки</span>
          </div>

          <form className="search-card" onSubmit={searchTrips}>
            <label className="field">
              <span>ОТКУДА</span>
              <select value={from} onChange={e => setFrom(e.target.value)}>
                {cities.map(city => <option key={city}>{city}</option>)}
              </select>
            </label>

            <button className="swap" type="button" onClick={reverseRoute} aria-label="Поменять города местами">⇄</button>

            <label className="field">
              <span>КУДА</span>
              <select value={to} onChange={e => setTo(e.target.value)}>
                {cities.map(city => <option key={city}>{city}</option>)}
              </select>
            </label>

            <label className="field date-field">
              <span>ДАТА ПОЕЗДКИ</span>
              <input type="date" value={date} onChange={e => setDate(e.target.value)} />
            </label>

            <button className="search-button" type="submit">Найти рейс <b>→</b></button>
          </form>

          {searched && (
            <div className="results">
              <div className="results-title">
                <h3>{from} — {to}</h3>
                <span>{results.length ? `${results.length} варианта` : 'Рейсы пока не добавлены'}</span>
              </div>

              {results.map(trip => (
                <article className="trip-card" key={trip.id}>
                  <div className="trip-time">
                    <b>{trip.time}</b>
                    <small>{trip.from}</small>
                  </div>
                  <div className="trip-line">
                    <span></span>
                    <small>{trip.date}</small>
                    <span></span>
                  </div>
                  <div className="trip-time">
                    <b>{trip.arrival}</b>
                    <small>{trip.to}</small>
                  </div>
                  <div className="trip-price">
                    <b>{trip.price.toLocaleString('ru-RU')} ₸</b>
                    <small>за пассажира</small>
                  </div>
                  <button className="choose-button" onClick={() => { setSelectedTrip(trip); setNotice('') }}>Выбрать</button>
                </article>
              ))}
            </div>
          )}

          {selectedTrip && (
            <form className="booking-panel" onSubmit={book}>
              <div className="booking-head">
                <div>
                  <span className="section-kicker">ОФОРМЛЕНИЕ ЗАЯВКИ</span>
                  <h3>{selectedTrip.from} — {selectedTrip.to}</h3>
                </div>
                <button type="button" className="close-button" onClick={() => setSelectedTrip(null)}>×</button>
              </div>

              <p className="booking-sub">Выберите место в салоне и оставьте контактные данные.</p>

              <div className="seat-grid" aria-label="Выбор места">
                {Array.from({ length: 20 }, (_, i) => i + 1).map(n => (
                  <button
                    type="button"
                    key={n}
                    disabled={[3, 7, 11, 16].includes(n)}
                    className={`seat ${seat === n ? 'active' : ''} ${[3, 7, 11, 16].includes(n) ? 'taken' : ''}`}
                    onClick={() => setSeat(n)}
                  >
                    {n}
                  </button>
                ))}
              </div>

              <div className="booking-fields">
                <label>Ваше имя
                  <input required value={name} onChange={e => setName(e.target.value)} placeholder="Как к вам обращаться?" />
                </label>
                <label>Телефон
                  <input required value={phone} onChange={e => setPhone(e.target.value)} placeholder="+7 (___) ___-__-__" />
                </label>
              </div>

              <div className="booking-bottom">
                <span>Стоимость: <b>{selectedTrip.price.toLocaleString('ru-RU')} ₸</b></span>
                <button className="search-button" type="submit" disabled={!seat}>Отправить заявку →</button>
              </div>
            </form>
          )}

          {notice && <div className="notice" role="status">{notice}</div>}

          <p className="demo-note">Демонстрационная версия: расписание, наличие мест и заявки пока не подключены к диспетчеру и базе данных.</p>
        </section>

        <section className="benefits" id="about">
          <div className="benefit-intro">
            <span className="section-kicker">ПОЧЕМУ TURAN BUS</span>
            <h2>Путешествуйте<br />с уверенностью.</h2>
            <p>Мы создаём удобный сервис, который соединяет пассажиров и автобусных перевозчиков.</p>
          </div>
          <div className="benefit">
            <span className="benefit-icon">01</span>
            <h3>Просто выбрать</h3>
            <p>Понятный поиск направления и времени отправления.</p>
          </div>
          <div className="benefit">
            <span className="benefit-icon">02</span>
            <h3>Удобно связаться</h3>
            <p>Оставьте заявку, чтобы уточнить детали поездки.</p>
          </div>
          <div className="benefit">
            <span className="benefit-icon">03</span>
            <h3>Всё развивается</h3>
            <p>Новые маршруты и перевозчики будут добавляться постепенно.</p>
          </div>
        </section>
      </main>

      <footer id="contacts">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">T</span>
          <span><b>TURAN</b><small>BUS</small></span>
        </a>
        <p>Ваш путь начинается здесь.</p>
        <div className="footer-right">
          <a href="tel:+77000000000">+7 (700) 000-00-00</a>
          <small>© 2026 TURAN BUS</small>
        </div>
      </footer>
    </div>
  )
}

export default App
