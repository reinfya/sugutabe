'use strict';

document.addEventListener("DOMContentLoaded", function () {
    const menuBtn = document.querySelector('.header__btn');
    const nav = document.querySelector('.nav');

    menuBtn.addEventListener('click', function () {
        menuBtn.classList.toggle('active');
        nav.classList.toggle('active');
    });
});

window.addEventListener('DOMContentLoaded', () => {
    const title = document.querySelector('.fv__title');
    setTimeout(() => {
        title.classList.add('fadeup');
    }, 300); // 必要に応じて遅延を調整
});