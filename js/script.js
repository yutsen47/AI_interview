// ========================================
// SHIKISO Showcase Interactions
// ========================================


// 1. 手機版導覽列選單
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const topbar = document.querySelector('.topbar');

function pageName(pathname) {
    const file = pathname.split('/').pop();
    return file || 'index.html';
}

const currentPage = pageName(window.location.pathname);

nav?.querySelectorAll('a[href]').forEach(link => {
    const targetPage = pageName(new URL(link.href).pathname);

    if (targetPage === currentPage) {
        link.setAttribute('aria-current', 'page');
    }
});

function setMenu(open) {
    nav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? '關閉導覽選單' : '開啟導覽選單');
}

if (nav && menuButton) {
    menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.addEventListener('click', event => {
        if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && nav.classList.contains('open')) {
            setMenu(false);
            menuButton.focus();
        }
    });
    window.matchMedia('(max-width: 720px)').addEventListener('change', () => setMenu(false));
}

if (topbar) {
    let scrollUpdatePending = false;

    const updateTopbar = () => {
        topbar.classList.toggle('scrolled', window.scrollY > 12);
        scrollUpdatePending = false;
    };

    window.addEventListener('scroll', () => {
        if (!scrollUpdatePending) {
            window.requestAnimationFrame(updateTopbar);
            scrollUpdatePending = true;
        }
    }, { passive: true });

    updateTopbar();
}


// 2. 區塊捲動顯示動畫
const revealItems = document.querySelectorAll('.reveal');
const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(el => {
        el.classList.add('visible');
    });
} else {
    document.documentElement.classList.add('js-ready');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    // 監聽所有具有 reveal class 的元素
    revealItems.forEach(el => {
        observer.observe(el);
    });
}

// 3. 桌面版背景光暈
const glow = document.querySelector('.cursor-glow');
if (glow && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', event => {
        glow.style.setProperty('--x', event.clientX + 'px');
        glow.style.setProperty('--y', event.clientY + 'px');
    }, { passive: true });
}

// Decorative voice waveform.
const waveform = document.querySelector('.waveform');
if (waveform) {
    const heights = [14, 24, 39, 28, 55, 74, 44, 30, 62, 88, 48, 35, 68, 96, 57, 38, 72, 49, 28, 61, 83, 43, 25, 54, 34, 18];
    heights.forEach((height, index) => {
        const bar = document.createElement('i');
        bar.style.setProperty('--h', `${height}px`);
        bar.style.setProperty('--d', `${index * 35}ms`);
        waveform.appendChild(bar);
    });
}
