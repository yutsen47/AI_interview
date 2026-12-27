// ========================================
// SHIKISO Showcase Interactions
// ========================================


// 1. 手機版導覽列選單
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const topbar = document.querySelector('.topbar');

const currentPage = window.location.pathname.split('/').pop() || 'index.html';

nav?.querySelectorAll('a[href]').forEach(link => {
    const targetPage = new URL(link.href, window.location.href).pathname.split('/').pop() || 'index.html';

    if (targetPage === currentPage) {
        link.setAttribute('aria-current', 'page');
    }
});

menuButton?.addEventListener('click', () => {
    if (!nav) return;
    const isOpen = nav.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', String(isOpen));
});

// 點擊導覽連結後，自動關閉選單
nav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');

        menuButton?.setAttribute('aria-expanded', 'false');
    });
});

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


// 3. 裝飾性語音波形
const waveform = document.querySelector('.waveform');

if (waveform) {
    const heights = [
        14, 24, 39, 28, 55, 74, 44, 30, 62,
        88, 48, 35, 68, 96, 57, 38, 72, 49,
        28, 61, 83, 43, 25, 54, 34, 18
    ];

    heights.forEach((height, index) => {
        const bar = document.createElement('i');

        bar.style.setProperty('--h', `${height}px`);
        bar.style.setProperty('--d', `${index * 35}ms`);

        waveform.appendChild(bar);
    });
}


// 4. 功能卡片中的迷你語音波形
document.querySelectorAll('.mini-wave').forEach(wave => {
    const heights = [
        18, 28, 38, 25, 46, 32, 19, 39, 49,
        27, 18, 35, 43, 23, 32, 16, 26, 40, 20
    ];

    heights.forEach((height, index) => {
        const bar = document.createElement('i');

        bar.style.setProperty('--h', `${height}px`);
        bar.style.setProperty('--d', `${index * 35}ms`);
        wave.appendChild(bar);
    });
});


// 5. 桌面版滑鼠光暈效果
const glow = document.querySelector('.cursor-glow');

if (glow && window.matchMedia && window.matchMedia('(pointer:fine)').matches) {
    window.addEventListener('pointermove', event => {
        glow.style.left = `${event.clientX}px`;
        glow.style.top = `${event.clientY}px`;
    }, {
        passive: true
    });
}
