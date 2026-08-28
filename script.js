document.querySelectorAll('.faq__question').forEach((button) => {
  button.addEventListener('click', () => {
    const currentItem = button.closest('.faq__item');
    const shouldOpen = button.getAttribute('aria-expanded') !== 'true';

    document.querySelectorAll('.faq__item').forEach((item) => {
      item.classList.remove('is-open');
      item.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
      item.querySelector('.faq__answer').setAttribute('aria-hidden', 'true');
    });

    if (shouldOpen) {
      currentItem.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
      currentItem.querySelector('.faq__answer').setAttribute('aria-hidden', 'false');
    }
  });
});

const siteHeader = document.querySelector('.site-header');
const menuButton = document.querySelector('.site-header__menu');
const mobileNavigation = document.querySelector('#mobile-navigation');

if (siteHeader && menuButton && mobileNavigation) {
  const closeMobileMenu = () => {
    siteHeader.classList.remove('is-menu-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'メニューを開く');
    mobileNavigation.setAttribute('aria-hidden', 'true');
  };

  menuButton.addEventListener('click', () => {
    const shouldOpen = menuButton.getAttribute('aria-expanded') !== 'true';
    siteHeader.classList.toggle('is-menu-open', shouldOpen);
    menuButton.setAttribute('aria-expanded', String(shouldOpen));
    menuButton.setAttribute('aria-label', shouldOpen ? 'メニューを閉じる' : 'メニューを開く');
    mobileNavigation.setAttribute('aria-hidden', String(!shouldOpen));
  });

  mobileNavigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMobileMenu();
      menuButton.focus();
    }
  });
}
