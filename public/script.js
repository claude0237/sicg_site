// Slider JS
const slides = document.getElementById('slides');
const totalSlides = slides.children.length;
let currentIndex = 0;
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function showSlide(index) {
  if(index < 0) index = totalSlides -1;
  if(index >= totalSlides) index = 0;
  slides.style.transform = `translateX(-${index * 100}%)`;
  currentIndex = index;
}

prevBtn.addEventListener('click', () => {
  showSlide(currentIndex -1);
});
nextBtn.addEventListener('click', () => {
  showSlide(currentIndex +1);
});

// Auto slide every 5 seconds
setInterval(() => {
  showSlide(currentIndex +1);
}, 5000);

// Contact form submission with backend
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  formMessage.textContent = '';
  formMessage.style.color = '#004080';

  if(!form.checkValidity()) {
    formMessage.textContent = 'Merci de remplir tous les champs correctement.';
    formMessage.style.color = 'red';
    return;
  }

  const data = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    message: form.message.value.trim()
  };

  try {
    const response = await fetch('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if(response.ok) {
      formMessage.style.color = 'green';
      formMessage.textContent = result.message;
      form.reset();
    } else {
      formMessage.style.color = 'red';
      formMessage.textContent = result.error || 'Erreur lors de l’envoi';
    }
  } catch(err) {
    formMessage.style.color = 'red';
    formMessage.textContent = 'Erreur réseau, réessayez plus tard.';
  }
});
