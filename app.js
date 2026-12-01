'use strict';
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Menyuni yopish' : 'Menyuni ochish');
  navigation.classList.toggle('open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open'); menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Menyuni ochish');
}));
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('js-motion');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}
const dateInput = document.querySelector('#visit-date');
function todayLocal() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
}
dateInput.min = todayLocal();
dateInput.addEventListener('input', () => dateInput.setCustomValidity(''));
document.querySelector('#year').textContent = new Date().getFullYear();
const descriptions = {
  'Terapiya': 'Umumiy holatni baholash, shikoyatlarni tinglash va zarur bo‘lsa tegishli mutaxassisga yo‘naltirish uchun dastlabki konsultatsiya.',
  'Kardiologiya': 'Yurak va qon tomirlari salomatligi bo‘yicha konsultatsiya. Zarur tekshiruvlar shifokor tomonidan individual belgilanadi.',
  'Pediatriya': 'Bolalar salomatligi, rivojlanishi va profilaktik ko‘riklar bo‘yicha pediatr maslahati.',
  'Diagnostika': 'Shifokor yo‘llanmasiga muvofiq laboratoriya va instrumental tekshiruvlarni rejalashtirish bo‘yicha ma’lumot.'
};
const dialog = document.querySelector('#service-dialog');
let selectedService = '';
document.querySelectorAll('[data-service]').forEach(button => button.addEventListener('click', () => {
  selectedService = button.dataset.service;
  document.querySelector('#dialog-title').textContent = selectedService;
  document.querySelector('#dialog-description').textContent = descriptions[selectedService];
  dialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) {
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
}});
document.querySelector('#choose-service').addEventListener('click', () => {
  document.querySelector('#service-select').value = selectedService;
  dialog.close(); document.querySelector('#appointment').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  document.querySelector('#service-select').focus({preventScroll:true});
});
document.querySelectorAll('[data-doctor]').forEach(button => button.addEventListener('click', () => {
  document.querySelector('#doctor-select').value = button.dataset.doctor;
  const mapping = {'Malika Karimova':'Terapiya','Aziz Rahimov':'Kardiologiya','Nigora Saidova':'Pediatriya'};
  document.querySelector('#service-select').value = mapping[button.dataset.doctor];
  document.querySelector('#appointment').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  document.querySelector('input[name="name"]').focus({preventScroll:true});
}));
const doctorServices = {'Malika Karimova':'Terapiya','Aziz Rahimov':'Kardiologiya','Nigora Saidova':'Pediatriya'};
document.querySelector('#service-select').addEventListener('change', event => {
  const select = document.querySelector('#doctor-select');
  if (select.value && doctorServices[select.value] !== event.target.value) select.value = '';
});
document.querySelector('#doctor-select').addEventListener('change', event => {
  if (event.target.value) document.querySelector('#service-select').value = doctorServices[event.target.value];
});
document.querySelector('#booking-form').addEventListener('submit', event => {
  event.preventDefault();
  dateInput.min = todayLocal();
  if (dateInput.value < dateInput.min) {
    dateInput.setCustomValidity('Bugungi yoki kelajakdagi sanani tanlang.'); dateInput.reportValidity(); return;
  }
  const data = new FormData(event.currentTarget);
  const date = new Date(`${data.get('date')}T12:00:00`).toLocaleDateString('uz-UZ');
  document.querySelector('#form-status').textContent = `${data.get('name')}, ${date} uchun ${data.get('service')} yo‘nalishidagi rejangiz tekshirildi. Bu demo: so‘rov yuborilmadi, qabul band qilinmadi.`;
});
