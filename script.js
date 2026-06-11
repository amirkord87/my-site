// === ذرات پس‌زمینه ===
function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        const size = Math.random() * 4 + 2;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.top = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 15 + 's';
        p.style.animationDuration = (Math.random() * 10 + 15) + 's';
        container.appendChild(p);
    }
}
createParticles();

// === دارک مد ===
const toggle = document.getElementById('darkToggle');
toggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    toggle.textContent = document.body.classList.contains('light') ? '☀️' : '🌙';
    localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');
});
if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light');
    toggle.textContent = '☀️';
}

// === تایپ افکت ===
const words = ['طراح وب', 'توسعه‌دهنده فرانت‌اند', 'برنامه‌نویس PHP', 'فریلنسر'];
let w = 0, c = 0, del = false;
const el = document.getElementById('typing');
function type() {
    const cur = words[w];
    el.textContent = cur.substring(0, c);
    if (!del && c < cur.length) { c++; setTimeout(type, 100); }
    else if (del && c > 0) { c--; setTimeout(type, 50); }
    else { del = !del; if (!del) w = (w + 1) % words.length; setTimeout(type, 1500); }
}
type();

// === دکمه بازگشت ===
const btt = document.getElementById('backToTop');
window.addEventListener('scroll', () => btt.classList.toggle('show', scrollY > 500));
btt.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));