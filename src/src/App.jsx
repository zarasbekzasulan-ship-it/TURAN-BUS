import { useMemo, useState } from 'react'

const cities = ['Алматы', 'Шымкент', 'Сарыагаш', 'Астана']

const trips = [
  { id: 1, from: 'Алматы', to: 'Сарыагаш', time: '21:00', arrival: '08:30', price: 12000, seats: 18, date: 'daily' },
  { id: 2, from: 'Сарыагаш', to: 'Алматы', time: '20:30', arrival: '08:00', price: 12000, seats: 12, date: 'daily' },
  { id: 3, from: 'Алматы', to: 'Сарыагаш', time: '19:00', arrival: '06:30', price: 14000, seats: 9, date: 'scheduled' },
]

const translations = {
  kk: {
    routes: 'Бағыттар',
    about: 'Біз туралы',
    contacts: 'Байланыс',
    contactUs: 'Бізбен байланысу',
    headline: 'Үйге апарар жол жақындай түседі.',
    description: 'Ыңғайлы автобус рейстерін тауып, орын таңдап, билетке өтінім қалдырыңыз.',
    eyebrow: 'ҚАЗАҚСТАН БОЙЫНША САПАРЛАР',
    pointOne: 'Рейсті ыңғайлы таңдау',
    pointTwo: 'Жолаушыларды қолдау',
    artCaption: 'СІЗДІҢ ЖОЛЫҢЫЗ · БІЗДІҢ ҚАМҚОРЛЫҒЫМЫЗ',
    stamp: 'СЕНІМДІ ЖӘНЕ ЫҢҒАЙЛЫ',
    plan: 'САПАРДЫ ЖОСПАРЛАҢЫЗ',
    findTrip: 'Өз рейсіңізді табыңыз',
    searchNote: 'Сапарға дейін бірнеше қадам ғана',
    from: 'ҚАЙДАН',
    to: 'ҚАЙДА',
    travelDate: 'ЖОЛ ЖҮРУ КҮНІ',
    search: 'Рейс іздеу',
    variants: n => `${n} нұсқа`,
    noTrips: 'Әзірге рейстер қосылмаған',
    daily: 'Күн сайын',
    scheduled: 'Кесте бойынша',
    perPassenger: 'Бір жолаушыға',
    choose: 'Таңдау',
    booking: 'ӨТІНІМ РӘСІМДЕУ',
    bookingSub: 'Автобустан орын таңдап, байланыс деректерін қалдырыңыз.',
    name: 'Аты-жөніңіз',
    namePlaceholder: 'Атыңызды жазыңыз',
    phone: 'Телефон',
    phonePlaceholder: '+7 (___) ___-__-__',
    cost: 'Бағасы:',
    send: 'Өтінім жіберу',
    demo: 'Демонстрациялық нұсқа: кесте, орындар және өтінімдер әзірге диспетчер мен деректер базасына қосылмаған.',
    why: 'НЕГЕ TURAN BUS',
    journey: 'Сапарыңызды сеніммен бастаңыз.',
    benefitIntro: 'Біз жолаушылар мен автобус тасымалдаушыларын байланыстыратын ыңғайлы сервис жасаймыз.',
    benefitOne: 'Таңдау оңай',
    benefitOneText: 'Бағыт пен жөнелту уақытын түсінікті іздеу.',
    benefitTwo: 'Байланысу ыңғайлы',
    benefitTwoText: 'Сапар мәліметтерін нақтылау үшін өтінім қалдырыңыз.',
    benefitThree: 'Сервис дамып келеді',
    benefitThreeText: 'Жаңа бағыттар мен тасымалдаушылар біртіндеп қосылады.',
    footer: 'Сіздің жолыңыз осы жерден басталады.',
    passenger: 'Жолаушы',
    requestPrepared: (name, seat, from, to) => `Өтінім дайындалды: ${name}, ${seat}-орын, ${from} — ${to}. Бұл демонстрациялық нұсқа: билет әлі төленген жоқ және оператор растаған жоқ.`,
    seatLabel: 'Орын таңдау',
    swap: 'Қалаларды ауыстыру',
  },
  ru: {
    routes: 'Маршруты',
    about: 'О сервисе',
    contacts: 'Контакты',
    contactUs: 'Связаться с нами',
    headline: 'Дорога домой становится ближе.',
    description: 'Находите удобные автобусные рейсы, выбирайте место и оставляйте заявку онлайн.',
    eyebrow: 'ПОЕЗДКИ ПО КАЗАХСТАНУ',
    pointOne: 'Удобный выбор рейса',
    pointTwo: 'Поддержка пассажиров',
    artCaption: 'ВАШ ПУТЬ · НАША ЗАБОТА',
    stamp: 'НАДЁЖНО И УДОБНО',
    plan: 'ПЛАНИРУЙТЕ ПОЕЗДКУ',
    findTrip: 'Найдите свой рейс',
    searchNote: 'Всего несколько шагов до поездки',
    from: 'ОТКУДА',
    to: 'КУДА',
    travelDate: 'ДАТА ПОЕЗДКИ',
    search: 'Найти рейс',
    variants: n => `${n} варианта`,
    noTrips: 'Рейсы пока не добавлены',
    daily: 'Ежедневно',
    scheduled: 'По расписанию',
    perPassenger: 'За пассажира',
    choose: 'Выбрать',
    booking: 'ОФОРМЛЕНИЕ ЗАЯВКИ',
    bookingSub: 'Выберите место в салоне и оставьте контактные данные.',
    name: 'Ваше имя',
    namePlaceholder: 'Как к вам обращаться?',
    phone: 'Телефон',
    phonePlaceholder: '+7 (___) ___-__-__',
    cost: 'Стоимость:',
    send: 'Отправить заявку',
    demo: 'Демонстрационная версия: расписание, наличие мест и заявки пока не подключены к диспетчеру и базе данных.',
    why: 'ПОЧЕМУ TURAN BUS',
    journey: 'Путешествуйте с уверенностью.',
    benefitIntro: 'Мы создаём удобный сервис, который соединяет пассажиров и автобусных перевозчиков.',
    benefitOne: 'Просто выбрать',
    benefitOneText: 'Понятный поиск направления и времени отправления.',
    benefitTwo: 'Удобно связаться',
    benefitTwoText: 'Оставьте заявку, чтобы уточнить детали поездки.',
    benefitThree: 'Всё развивается',
    benefitThreeText: 'Новые маршруты и перевозчики будут добавляться постепенно.',
    footer: 'Ваш путь начинается здесь.',
    passenger: 'Пассажир',
    requestPrepared: (name, seat, from, to) => `Заявка подготовлена: ${name}, место ${seat}, ${from} — ${to}. Это демонстрационный режим: билет ещё не оплачен и не подтверждён оператором.`,
    seatLabel: 'Выбор места',
    swap: 'Поменять города местами',
  },
  en: {
    routes: 'Routes',
    about: 'About us',
    contacts: 'Contacts',
    contactUs: 'Contact us',
    headline: 'The road home feels closer.',
    description: 'Find convenient bus trips, choose your seat and submit a booking request online.',
    eyebrow: 'TRAVEL ACROSS KAZAKHSTAN',
    pointOne: 'Easy trip selection',
    pointTwo: 'Passenger support',
    artCaption: 'YOUR JOURNEY · OUR CARE',
    stamp: 'RELIABLE AND COMFORTABLE',
    plan: 'PLAN YOUR TRIP',
    findTrip: 'Find your trip',
    searchNote: 'Just a few steps to your journey',
    from: 'FROM',
    to: 'TO',
    travelDate: 'TRAVEL DATE',
    search: 'Search trips',
    variants: n => `${n} options`,
    noTrips: 'No trips have been added yet',
    daily: 'Daily',
    scheduled: 'Scheduled',
    perPassenger: 'Per passenger',
    choose: 'Choose',
    booking: 'BOOKING REQUEST',
    bookingSub: 'Choose a seat and leave your contact details.',
    name: 'Your name',
    namePlaceholder: 'Enter your name',
    phone: 'Phone',
    phonePlaceholder: '+7 (___) ___-__-__',
    cost: 'Price:',
    send: 'Send request',
    demo: 'Demo version: schedules, seat availability and booking requests are not yet connected to the dispatcher or database.',
    why: 'WHY TURAN BUS',
    journey: 'Travel with confidence.',
    benefitIntro: 'We are building a convenient service connecting passengers and bus operators.',
    benefitOne: 'Easy to choose',
    benefitOneText: 'Simple search by destination and departure time.',
    benefitTwo: 'Easy to contact',
    benefitTwoText: 'Leave a request to clarify your trip details.',
    benefitThree: 'Growing service',
    benefitThreeText: 'New routes and carriers will be added gradually.',
    footer: 'Your journey starts here.',
    passenger: 'Passenger',
    requestPrepared: (name, seat, from, to) => `Request prepared: ${name}, seat ${seat}, ${from} — ${to}. Demo mode: the ticket has not been paid for or confirmed by an operator.`,
    seatLabel: 'Seat selection',
    swap: 'Swap cities',
  },
}

function App() {
  const [lang, setLang] = useState('kk')
  const [from, setFrom] = useState('Алматы')
  const [to, setTo] = useState('Сарыагаш')
  const [date, setDate] = useState('')
  const [searched, setSearched] = useState(false)
  const [selectedTrip, setSelectedTrip] = useState(null)
  const [seat, setSeat] = useState(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [notice, setNotice] = useState('')

  const t = translations[lang]

  const cityNames = {
    kk: {
      Алматы: 'Алматы',
      Шымкент: 'Шымкент',
      Сарыагаш: 'Сарыағаш',
      Астана: 'Астана',
    },
    ru: {
      Алматы: 'Алматы',
      Шымкент: 'Шымкент',
      Сарыагаш: 'Сарыагаш',
      Астана: 'Астана',
    },
    en: {
      Алматы: 'Almaty',
      Шымкент: 'Shymkent',
      Сарыагаш: 'Saryagash',
      Астана: 'Astana',
    },
  }

  const cityLabel = city => cityNames[lang][city] || city

  const results = useMemo(
    () => trips.filter(trip => trip.from === from && trip.to === to),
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
      t.requestPrepared(
        name.trim(),
        seat,
        cityLabel(selectedTrip.from),
        cityLabel(selectedTrip.to)
      )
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

        <div className="language-switch" aria-label="Choose language">
          <button type="button" className={lang === 'kk' ? 'active' : ''} onClick={() => setLang('kk')}>KZ</button>
          <button type="button" className={lang === 'ru' ? 'active' : ''} onClick={() => setLang('ru')}>RU</button>
          <button type="button" className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
        </div>

        <nav>
          <a href="#routes">{t.routes}</a>
          <a href="#about">{t.about}</a>
          <a href="#contacts">{t.contacts}</a>
        </nav>

        <a className="top-phone" href="tel:+77000000000">{t.contactUs}</a>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-dot" /> {t.eyebrow}
            </div>

            <h1>{t.headline}</h1>
            <p className="hero-copy">{t.description}</p>

            <div className="hero-points">
              <span>✓ {t.pointOne}</span>
              <span>✓ {t.pointTwo}</span>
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
            <div className="art-caption">{t.artCaption}</div>
          </div>

          <div className="hero-stamp">
            <strong>TB</strong>
            <span>{t.stamp}</span>
          </div>
        </section>

        <section className="search-wrap" id="routes">
          <div className="search-heading">
            <div>
              <span className="section-kicker">{t.plan}</span>
              <h2>{t.findTrip}</h2>
            </div>
            <span className="search-note">{t.searchNote}</span>
          </div>

          <form className="search-card" onSubmit={searchTrips}>
            <label className="field">
              <span>{t.from}</span>
              <select value={from} onChange={e => setFrom(e.target.value)}>
                {cities.map(city => (
                  <option key={city} value={city}>{cityLabel(city)}</option>
                ))}
              </select>
            </label>

            <button
              className="swap"
              type="button"
              onClick={reverseRoute}
              aria-label={t.swap}
              title={t.swap}
            >
              ⇄
            </button>

            <label className="field">
              <span>{t.to}</span>
              <select value={to} onChange={e => setTo(e.target.value)}>
                {cities.map(city => (
                  <option key={city} value={city}>{cityLabel(city)}</option>
                ))}
              </select>
            </label>

            <label className="field date-field">
              <span>{t.travelDate}</span>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
              />
            </label>

            <button className="search-button" type="submit">
              {t.search} <b>→</b>
            </button>
          </form>

          {searched && (
            <div className="results">
              <div className="results-title">
                <h3>{cityLabel(from)} — {cityLabel(to)}</h3>
                <span>{results.length ? t.variants(results.length) : t.noTrips}</span>
              </div>

              {results.map(trip => (
                <article className="trip-card" key={trip.id}>
                  <div className="trip-time">
                    <b>{trip.time}</b>
                    <small>{cityLabel(trip.from)}</small>
                  </div>

                  <div className="trip-line">
                    <span></span>
                    <small>{trip.date === 'daily' ? t.daily : t.scheduled}</small>
                    <span></span>
                  </div>

                  <div className="trip-time">
                    <b>{trip.arrival}</b>
                    <small>{cityLabel(trip.to)}</small>
                  </div>

                  <div className="trip-price">
                    <b>{trip.price.toLocaleString('ru-RU')} ₸</b>
                    <small>{t.perPassenger}</small>
                  </div>

                  <button
                    className="choose-button"
                    type="button"
                    onClick={() => {
                      setSelectedTrip(trip)
                      setNotice('')
                    }}
                  >
                    {t.choose}
                  </button>
                </article>
              ))}
            </div>
          )}

          {selectedTrip && (
            <form className="booking-panel" onSubmit={book}>
              <div className="booking-head">
                <div>
                  <span className="section-kicker">{t.booking}</span>
                  <h3>{cityLabel(selectedTrip.from)} — {cityLabel(selectedTrip.to)}</h3>
                </div>

                <button
                  type="button"
                  className="close-button"
                  onClick={() => setSelectedTrip(null)}
                  aria-label="Close"
                >
                  ×
                </button>
              </div>

              <p className="booking-sub">{t.bookingSub}</p>

              <div className="seat-grid" aria-label={t.seatLabel}>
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
                <label>
                  {t.name}
                  <input
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                  />
                </label>

                <label>
                  {t.phone}
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder={t.phonePlaceholder}
                  />
                </label>
              </div>

              <div className="booking-bottom">
                <span>{t.cost} <b>{selectedTrip.price.toLocaleString('ru-RU')} ₸</b></span>
                <button className="search-button" type="submit" disabled={!seat}>
                  {t.send} →
                </button>
              </div>
            </form>
          )}

          {notice && <div className="notice" role="status">{notice}</div>}

          <p className="demo-note">{t.demo}</p>
        </section>

        <section className="benefits" id="about">
          <div className="benefit-intro">
            <span className="section-kicker">{t.why}</span>
            <h2>{t.journey}</h2>
            <p>{t.benefitIntro}</p>
          </div>

          <div className="benefit">
            <span className="benefit-icon">01</span>
            <h3>{t.benefitOne}</h3>
            <p>{t.benefitOneText}</p>
          </div>

          <div className="benefit">
            <span className="benefit-icon">02</span>
            <h3>{t.benefitTwo}</h3>
            <p>{t.benefitTwoText}</p>
          </div>

          <div className="benefit">
            <span className="benefit-icon">03</span>
            <h3>{t.benefitThree}</h3>
            <p>{t.benefitThreeText}</p>
          </div>
        </section>
      </main>

      <footer id="contacts">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">T</span>
          <span><b>TURAN</b><small>BUS</small></span>
        </a>

        <p>{t.footer}</p>

        <div className="footer-right">
          <a href="tel:+77000000000">+7 (700) 000-00-00</a>
          <small>© 2026 TURAN BUS</small>
        </div>
      </footer>
    </div>
  )
}

export default App
