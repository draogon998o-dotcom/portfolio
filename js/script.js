const header = document.querySelector('.header');
const hamburger = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');
const topBtn = document.querySelector('.top');
const mode = document.querySelector('.mode');

mode.addEventListener('click', () => {
    document.body.classList.toggle('light');

    if (document.body.classList.contains('light')) {
        mode.textContent = '☾';
    } else {
        mode.textContent = '☀';
    }
});

const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');

tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        panels.forEach((p) => p.classList.remove('active'));
        tab.classList.add('active');
        document.querySelector('#' + tab.dataset.tab).classList.add('active');
    });
});

const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.card');

filters.forEach((filter) => {
    filter.addEventListener('click', () => {
        filters.forEach((f) => f.classList.remove('active'));
        filter.classList.add('active');

        cards.forEach((card) => {
            if (filter.dataset.filter === 'all') {
                card.classList.remove('hide');
            } else {
                card.classList.toggle('hide', filter.dataset.filter !== card.dataset.category);
            }
        });
    });
});

hamburger.addEventListener('click', () => {
    menu.classList.toggle('open');

    if (menu.classList.contains('open')) {
        hamburger.textContent = '✕';
        header.classList.add('scrolled');
    } else {
        hamburger.textContent = '☰';
        header.classList.toggle('scrolled', window.scrollY > 50);
    }
});

document.querySelectorAll('.menu a').forEach((link) => {
    link.addEventListener('click', () => {
        menu.classList.remove('open');
        hamburger.textContent = '☰';
    });
});

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
    topBtn.classList.toggle('show', window.scrollY > 500);
});

topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

const overlay = document.querySelector('.overlay');
const modalImg = document.querySelector('.modal-img');
const modalTitle = document.querySelector('.modal-title');
const modalDesc = document.querySelector('.modal-desc');
const modalTag = document.querySelector('.modal-tag');

function closeModal() {
    overlay.classList.remove('show');
}

cards.forEach((card) => {
    card.addEventListener('click', () => {
        modalImg.src = card.dataset.img;
        modalImg.alt = card.dataset.title;
        modalTitle.textContent = card.dataset.title;
        modalDesc.textContent = card.dataset.desc;
        modalTag.textContent = card.dataset.tag;
        overlay.classList.add('show');
    });
});

document.querySelector('.close').addEventListener('click', closeModal);

overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
        closeModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

new Typed('#typed', {
    strings: ['웹을 공부합니다.', 'C#으로 개발합니다.', '보안전문가를 꿈꿉니다.'],
    typeSpeed: 80,
    backSpeed: 40,
    loop: true
});

AOS.init({
    duration: 800,
    once: true
});