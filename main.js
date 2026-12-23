const html = document.documentElement
const one = (s) => document.querySelector(s), all = (s) => [...document.querySelectorAll(s)]

// Язык: тексты на обоих языках лежат в index.html, лишний прячет CSS
const titles = { ru: 'Рашид Агалыков, фуллстек-разработчик', en: 'Rashid Agalykov, fullstack developer' }
document.title = titles[html.lang]
all('[data-lang]').forEach((link) => link.addEventListener('click', (event) => {
  event.preventDefault()
  html.lang = link.dataset.lang
  document.title = titles[html.lang]
  try { localStorage.setItem('lang', html.lang) } catch (e) {}
}))

// Буквы на крыше гаснут и загораются по клику
all('.ltr').forEach((letter) => letter.addEventListener('click', () => letter.classList.toggle('off')))

// Солнце или луна меняют время года
const year = ['winter', 'spring', 'summer', 'autumn']
one('#season').addEventListener('click', () => {
  html.dataset.season = year[(year.indexOf(html.dataset.season) + 1) % 4]
  delete html.dataset.holiday
})

// Луна в сегодняшней фазе. Точка отсчёта: новолуние 6 января 2000 года
const phase = (Date.now() / 864e5 - 10962.76) / 29.530588853 % 1
const bulge = Math.cos(2 * Math.PI * phase), full = bulge < 0
one('#moon').setAttribute('d', phase < .5
  ? `M0-34A34 34 0 0 1 0 34A${Math.abs(bulge) * 34} 34 0 0 ${full ? 1 : 0} 0-34Z`
  : `M0-34A34 34 0 0 0 0 34A${Math.abs(bulge) * 34} 34 0 0 ${full ? 0 : 1} 0-34Z`)

// Лифт возвращает наверх
one('#up').addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }))

// Номер этажа в лифте
const watch = new IntersectionObserver((seen) => seen.forEach((it) => {
  if (it.isIntersecting) one('#floor').textContent = it.target.dataset.n
}), { rootMargin: '-50% 0px -50% 0px' })
all('[data-n]').forEach((floor) => watch.observe(floor))

// Комнаты, которых почти не видно, стоят на паузе: так страница меньше греет телефон
html.classList.add('js')
const sight = new IntersectionObserver((seen) => seen.forEach((it) => it.target.classList.toggle('seen', it.intersectionRatio > .35)), { threshold: [0, .35, .4] })
all('.room').forEach((room) => sight.observe(room))

// Бот Wildberries: цена из таблицы расходится по ценникам
let price = 1290, away = false, timers = []
const money = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ')
all('[data-step]').forEach((button) => button.addEventListener('click', () => {
  price = Math.min(9990, Math.max(90, price + Number(button.dataset.step)))
  timers.forEach(clearTimeout)
  one('#price').textContent = one('.art-shop [data-tail]').textContent = money(price) + ' ₽'
  one('.art-shop').classList.add('busy')
  away = !away
  one('.robot').style.transform = away ? 'translateX(420px)' : ''
  const tags = all('.tag')
  if (!away) tags.reverse()
  timers = tags.flatMap((tag, i) => [
    setTimeout(() => tag.classList.add('swap'), 150 + i * 100),
    setTimeout(() => { tag.querySelector('.price').textContent = money(price); tag.classList.remove('swap') }, 320 + i * 100)])
  timers.push(setTimeout(() => one('.art-shop').classList.remove('busy'), 500 + tags.length * 100))
}))

// Часы в Бишкеке
const tick = () => { one('#time').textContent = new Date().toLocaleTimeString('ru-RU', { timeZone: 'Asia/Bishkek', hour: '2-digit', minute: '2-digit' }) }
tick(); setInterval(tick, 10000); one('.clock').hidden = false
