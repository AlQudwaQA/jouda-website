// WhatsApp: replace the number below with the company's WhatsApp number,
// in international format with no + or spaces (e.g. 97412345678 for Qatar).
const WHATSAPP_NUMBER = '97400000000';
const whatsappMessage = encodeURIComponent('Hello, I would like to ask about your land transport services.');
const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;
document.getElementById('whatsappFloat').href = whatsappLink;
document.getElementById('whatsappContact').href = whatsappLink;

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Arabic / English toggle
const toggle = document.getElementById('langToggle');
const root = document.documentElement;

function setLanguage(lang) {
  const isAr = lang === 'ar';
  root.lang = isAr ? 'ar' : 'en';
  root.dir = isAr ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-en][data-ar]').forEach((el) => {
    el.textContent = isAr ? el.dataset.ar : el.dataset.en;
  });
  toggle.textContent = isAr ? 'English' : 'العربية';
  localStorage.setItem('joudat-lang', lang);
}

toggle.addEventListener('click', () => {
  setLanguage(root.lang === 'ar' ? 'en' : 'ar');
});

const saved = localStorage.getItem('joudat-lang');
if (saved) setLanguage(saved);

// Quote form: no backend yet, so it only checks the required fields
const form = document.getElementById('quoteForm');
const status = document.getElementById('formStatus');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const required = form.querySelectorAll('[required]');
  let ok = true;
  required.forEach((input) => {
    const valid = input.value.trim() !== '' && (input.type !== 'email' || input.checkValidity());
    input.setAttribute('aria-invalid', String(!valid));
    if (!valid) ok = false;
  });
  const isAr = root.lang === 'ar';
  if (!ok) {
    status.textContent = isAr ? 'يرجى تعبئة الحقول المطلوبة بشكل صحيح.' : 'Please fill in the required fields correctly.';
    return;
  }
  form.reset();
  status.textContent = isAr ? 'شكراً، تم استلام طلبك وسنرد قريباً.' : 'Thank you. We have received your request and will reply shortly.';
});
