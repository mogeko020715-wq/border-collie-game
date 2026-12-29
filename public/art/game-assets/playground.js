if (new URLSearchParams(window.location.search).has('embed')) {
  document.querySelector('.preview-shell').classList.add('is-embedded')
  document.querySelector('.preview-header').hidden = true
  document.querySelector('.preview-nav').hidden = true
}
const scene = document.querySelector('.companion-play-scene')
document.querySelector('#replay').addEventListener('click', () => {
  scene.classList.remove('is-playing')
  void scene.offsetWidth
  scene.classList.add('is-playing')
})
const photo = document.querySelector('.relationship-photo')
photo.addEventListener('click', () => {
  const flipped = photo.classList.toggle('is-flipped')
  photo.setAttribute('aria-pressed', String(flipped))
  photo.setAttribute('aria-label', flipped ? '查看照片正面' : '查看照片背面')
  document.querySelector('.relationship-photo-hint').textContent = flipped ? '点击照片返回画面' : '点击照片查看背面'
})
