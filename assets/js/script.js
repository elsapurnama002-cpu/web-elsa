
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');


menuToggle.addEventListener('click', () => {
  
  navMenu.classList.toggle('active');

  
  const icon = menuToggle.querySelector('i');
  if (navMenu.classList.contains('active')) {
    icon.classList.replace('fa-bars', 'fa-xmark');
  } else {
    icon.classList.replace('fa-xmark', 'fa-bars');
  }
});
