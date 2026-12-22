document.addEventListener('DOMContentLoaded', () => {

   // 1. Navbar Scroll Effect
   const navbar = document.querySelector('.navbar');
   window.addEventListener('scroll', () => {
      if (window.scrollY > 50) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
   });

   // 2. Smooth Element Fade-in on Scroll (Intersection Observer)
   const fadeElements = document.querySelectorAll('.fade-up');
   if(fadeElements.length > 0) {
     const observer = new IntersectionObserver((entries) => {
       entries.forEach(entry => {
         if (entry.isIntersecting) {
           entry.target.classList.add('visible');
           observer.unobserve(entry.target);
         }
       });
     }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
   
     fadeElements.forEach(el => observer.observe(el));
   }

   // 3. Pricing Toggle Logic
   const monthBtn = document.getElementById('monthlyBtn');
   const yearBtn = document.getElementById('yearlyBtn');
   const priceVals = document.querySelectorAll('.price-val');

   if(monthBtn && yearBtn) {
     monthBtn.addEventListener('click', () => {
       monthBtn.classList.add('active');
       yearBtn.classList.remove('active');
       priceVals.forEach(el => {
          el.innerText = el.parentElement.getAttribute('data-monthly');
       });
     });
 
     yearBtn.addEventListener('click', () => {
       yearBtn.classList.add('active');
       monthBtn.classList.remove('active');
       priceVals.forEach(el => {
          el.innerText = el.parentElement.getAttribute('data-yearly');
       });
     });
   }
   
   // 4. Simple interactive mock slot selection
   const slots = document.querySelectorAll('.slot');
   slots.forEach(slot => {
     slot.addEventListener('click', () => {
       slots.forEach(s => s.classList.remove('active'));
       slot.classList.add('active');
     });
   });
 });
