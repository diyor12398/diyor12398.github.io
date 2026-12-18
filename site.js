const menu = document.querySelector('.menu')
const nav = document.querySelector('nav')
const cv = document.querySelector('.cv')
function toggleMenu(open) {
  nav.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',String(open))
}
document.addEventListener('click', event => {
  toggleMenu(menu.contains(event.target) && !nav.classList.contains('open'))
  if (!event.target.closest('summary')) cv.open = false
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    toggleMenu(false)
    cv.open = false
  }
})
const links = [...nav.querySelectorAll('a')]
function highlight() {
  const current = links.filter(link => document.querySelector(link.hash).getBoundingClientRect().top <= 130).pop() || links[0]
  links.forEach(link => link.removeAttribute('aria-current'))
  current.setAttribute('aria-current','location')
}
window.addEventListener('scroll',highlight,{passive:true})
highlight()
const projects = {
  unt: ['2022 · Creator', 'I built and maintained a Telegram bot with Python and aiogram to help students practice for the UNT. Students could take practice exams, answer interactive quizzes, and track their progress across sessions. I connected the bot to a database of 10,000 questions and added AI study assistance. The bot served more than 1,500 students.'],
  ted: ['Mar–Dec 2024 · Web developer', 'I built and maintained the registration and ticketing site for TEDxArgynbekov Street. I optimized the layout for phones and helped the team coordinate attendee check-in. I also worked on marketing and communications for the event.']
}
const dialog = document.querySelector('dialog')
document.querySelectorAll('[data-project]').forEach(card => {
  card.onclick = () => {
    const [role, text] = (root.lang === 'zh-CN' ? projectsZh : projects)[card.dataset.project]
    dialog.querySelector('small').textContent = role
    dialog.querySelector('h3').textContent = card.querySelector('b').textContent
    dialog.querySelector('p').textContent = text
    dialog.showModal()
  }
})
dialog.onclick = event => {
  if (event.target === dialog && (event.clientX < dialog.getBoundingClientRect().left || event.clientX > dialog.getBoundingClientRect().right || event.clientY < dialog.getBoundingClientRect().top || event.clientY > dialog.getBoundingClientRect().bottom)) dialog.close()
}


const projectsZh = {
  unt: ['2022 · 开发者', '我使用 Python 和 aiogram 开发并维护了一款 Telegram 机器人，帮助学生备考哈萨克斯坦全国大学入学考试（UNT）。学生可以参加模拟考试、完成互动测验，并随时查看学习进度。我为机器人接入了包含 10,000 道题的题库，并加入了 AI 辅导功能。这款机器人共服务了超过 1,500 名学生。'],
  ted: ['2024 年 3 月至 12 月 · 网站开发者', '我负责开发和维护 TEDxArgynbekov Street 的报名与票务网站，优化了手机端布局，并协助团队协调现场签到。我还参与了活动的市场推广与传播工作。']
}
const root = document.documentElement
const theme = document.querySelector('#theme')
const language = document.querySelector('#language')
const translations = [...document.querySelectorAll('[data-zh]')].map(el => [el, el.textContent])
const labels = [
  ['.logo','Diyorbek “Dior” Makhamajanov 首页'], ['nav','主导航'], ['.menu','切换导航菜单'],
  ['.hero','个人简介'], ['dialog button','关闭'], ['#theme','主题']
].map(([selector, zh]) => {
  const el = document.querySelector(selector)
  return [el, el.getAttribute('aria-label'), zh]
})
const description = document.querySelector('meta[name="description"]')
const englishDescription = description.content
function setLanguage(zh) {
  root.lang = zh ? 'zh-CN' : 'en'
  for (const [el, en] of translations) el.textContent = zh ? el.dataset.zh : en
  for (const [el, en, cn] of labels) el.setAttribute('aria-label',zh ? cn : en)
  description.content = zh ? 'Diyorbek “Dior” Makhamajanov，香港中文大学（深圳）电子与计算机工程专业学生。个人项目、经历与联系方式。' : englishDescription
  document.querySelector('.intro-en').hidden = zh
  document.querySelector('.intro-zh').hidden = !zh
  language.textContent = zh ? 'EN' : '中文'
  language.lang = zh ? 'en' : 'zh-CN'
  language.title = zh ? 'Switch to English' : '切换至简体中文'
  theme.title = theme.getAttribute('aria-label')
  highlight()
}
function save(key, value) {
  try { localStorage.setItem('portfolio-' + key, value) } catch {}
}
language.onclick = () => {
  setLanguage(root.lang === 'en')
  save('language',root.lang)
}
theme.value = themeMode
theme.onchange = () => {
  themeMode = theme.value
  applyTheme()
  save('theme-mode',themeMode)
}
let savedLanguage
try { savedLanguage = localStorage.getItem('portfolio-language') } catch {}
if (savedLanguage === 'zh-CN') setLanguage(true)


