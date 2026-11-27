// 모바일 메뉴
const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');

menuButton.addEventListener('click', function () {
  menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', menu.classList.contains('open'));
});

const links = menu.querySelectorAll('a');
for (let i = 0; i < links.length; i++) {
  links[i].addEventListener('click', function () {
    menu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
}
