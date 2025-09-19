// Smooth nav scrolling
document.querySelectorAll('[data-link]').forEach(a=>{
  a.addEventListener('click', e=>{
    e.preventDefault();
    const href = a.getAttribute('href');
    const target = document.querySelector(href);
    if(target) target.scrollIntoView({behavior:'smooth'});
  });
});

// Slider logic
(function(){
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dots = Array.from(document.querySelectorAll('.dot'));
  let idx = 0;
  const delay = 3500; // ms
  let timer = null;

  function show(i){
    slides.forEach(s=>s.classList.remove('active'));
    dots.forEach(d=>d.classList.remove('active'));
    slides[i].classList.add('active');
    dots[i].classList.add('active');
    idx = i;
  }
  function next(){ show((idx+1) % slides.length); }
  timer = setInterval(next, delay);

  dots.forEach(d=>{
    d.addEventListener('click', ()=>{
      clearInterval(timer);
      show(Number(d.getAttribute('data-to')));
      timer = setInterval(next, delay);
    });
    d.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); d.click() } })
  });
})();

// Form: basic client-side validation and friendly message after submit
document.getElementById('contact-form').addEventListener('submit', function(e){
  // Let the browser handle posting to Formspree endpoint.
  // Show a quick message to the user and allow form to submit naturally.
  const name = document.getElementById('name').value.trim();
  if(!name){ alert('Please fill in your name.'); e.preventDefault(); return; }

  // Optionally show a loading state (here we keep it simple).
  // After successful submit, Formspree will redirect or respond depending on account settings.
  setTimeout(()=>{ alert('Thanks ' + name + '! Your message is being sent.'); }, 100);
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
