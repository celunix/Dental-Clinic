
// main.js - simple interactions
document.addEventListener('DOMContentLoaded', function(){
  const btn = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if(btn){
    btn.addEventListener('click', ()=> nav.classList.toggle('open'));
  }

  // Appointment form validation and local "submit" simulation
  const apForm = document.getElementById('appointment-form');
  if(apForm){
    apForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = apForm.querySelector('input[name="name"]').value.trim();
      const phone = apForm.querySelector('input[name="phone"]').value.trim();
      const email = apForm.querySelector('input[name="email"]').value.trim();
      const service = apForm.querySelector('select[name="service"]').value;
      if(!name || !phone){
        alert('कृपया नाम और फोन नंबर भरें।');
        return;
      }
      // basic phone check
      if(!/^\+?\d{7,15}$/.test(phone)){
        alert('कृपया सही फोन नंबर दर्ज करें। उदाहरण: +919876543210');
        return;
      }
      // pretend submission and show summary
      const summary = `धन्यवाद ${name}!\nआपकी अपॉइंटमेंट अनुरोध प्राप्त हो गया है।\nसेवा: ${service}\nहम जल्द ही आपसे संपर्क करेंगे।`;
      alert(summary);
      apForm.reset();
    });
  }

  // Contact form simple validation
  const contactForm = document.getElementById('contact-form');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      const msg = contactForm.querySelector('textarea[name="message"]').value.trim();
      const email = contactForm.querySelector('input[name="email"]').value.trim();
      if(!msg || !email){ alert('कृपया संदेश और ईमेल भरें।'); return; }
      alert('आपका संदेश भेज दिया गया है — हम जल्द जवाब देंगे।');
      contactForm.reset();
    });
  }
});
