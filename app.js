const find = s => document.querySelector(s)
const dialog = find('#viewer')
const shot = find('#shot')
function expand(anchor) {
  const caption = anchor.dataset.caption
  find('#caption').textContent = caption
  const img = dialog.querySelector('img')
  img.src = anchor.href
  img.alt = caption
  dialog.showModal()
}

for (const item of document.querySelectorAll('.preview')) {
  item.addEventListener('click', e => {
    e.preventDefault()
    expand(item)
  })
}
dialog.querySelector('button').onclick = () => dialog.close()
dialog.onclick = e => { if (e.target === dialog) dialog.close() }
find('#zoom').onclick = () => expand(shot)
const steps = [...document.querySelectorAll('.step')]
steps.forEach((step, index) => {
  step.setAttribute('aria-current', String(!index))
  step.onclick = e => {
    e.preventDefault()
    steps.forEach(other => {
      other.classList.toggle('active', step === other)
      other.setAttribute('aria-current', String(step === other))
    })
    shot.href = step.href
    shot.dataset.caption = step.dataset.caption
    shot.firstElementChild.src = step.href
    shot.firstElementChild.alt = step.dataset.caption
    find('#title').textContent = ['电脑端 · 开启共享', '手机端 · 扫码配对', '电脑端 · 允许控制'][index]
    if (matchMedia('(max-width: 820px)').matches) expand(step)
  }
})
const feedback = find('#feedback')
find('#copy').onclick = async () => {
  const url = new URL('./', location.href).href
  try {
    await navigator.clipboard.writeText(url)
    feedback.textContent = '已复制下载页网址'
  } catch {
    feedback.textContent = url
  }
}
for (const link of document.querySelectorAll('.download')) {
  link.addEventListener('click', () => {
    feedback.textContent = link.id === 'windows'
      ? '下载完成后，打开浏览器的下载记录，运行 EXE 安装程序。'
      : '请在安卓手机的「下载」中打开 APK，按系统提示安装。'
  })
}
