if (new URLSearchParams(window.location.search).has('embed')) {
  document.querySelector('.preview-shell').classList.add('is-embedded')
  document.querySelector('.preview-header').hidden = true
  document.querySelector('.preview-nav').hidden = true
}
document.querySelector('#replay').addEventListener('click', () => {
  const scene = document.querySelector('.companion-play-scene')
  scene.classList.remove('is-playing')
  void scene.offsetWidth
  scene.classList.add('is-playing')
})
document.querySelector('.preview-shell').addEventListener('click', (event) => {
  const photo = event.target.closest('.relationship-photo')
  if (!photo) return
  const flipped = photo.classList.toggle('is-flipped')
  photo.setAttribute('aria-pressed', String(flipped))
  photo.setAttribute('aria-label', flipped ? '查看照片正面' : '查看照片背面')
  document.querySelector('.relationship-photo-hint').textContent = flipped ? '点击照片返回画面' : '点击照片查看背面'
})
