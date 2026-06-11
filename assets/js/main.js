const bodyHidden = () => {
    document.querySelector('body').style.overflow = 'hidden';
}

const bodyVisible = () => {
    document.querySelector('body').style.overflow = 'visible';
}

const phoneInp = document.querySelectorAll('input[type="tel"]');

if (phoneInp.length) {
    phoneInp.forEach(el => {
        IMask(el, {
            mask: '+{7}(000) 000-00-00',
        })
    });
}

const bars = document.querySelector('.header .bars');
const menu = document.querySelector('.menu');
const menuCloseBtn = document.querySelector('.menu-head button');
const menuBg = document.querySelector('.menu-bg');

if (menu) {
    bars.onclick = () => {
        menu.classList.add('active');
    }
    menuCloseBtn.onclick = () => {
        menu.classList.remove('active');
        menu.classList.add('end-active');
        setTimeout(() => {
            menu.classList.remove('end-active');
        }, 400);
    }
    menuBg.onclick = () => {
        menu.classList.remove('active');
        menu.classList.add('end-active');
        setTimeout(() => {
            menu.classList.remove('end-active');
        }, 400);
    }
}