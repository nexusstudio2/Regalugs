document.addEventListener('DOMContentLoaded', function () {
  const heartBg = document.getElementById('heartBg');
  const total = 12;

  for (let i = 0; i < total; i++) {
    const s = document.createElement('span');
    s.textContent = '♥';
    s.style.left = Math.random() * 100 + '%';
    s.style.fontSize = (14 + Math.random() * 18) + 'px';
    s.style.animationDuration = (10 + Math.random() * 10) + 's';
    s.style.animationDelay = (Math.random() * 10) + 's';
    heartBg.appendChild(s);
  }
});