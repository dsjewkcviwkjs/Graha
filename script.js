let lastScrollY = window.scrollY;
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  const current = window.scrollY;
  if (current > lastScrollY && current > 80) {
    navbar.style.transform = 'translateY(-120%)';
  } else {
    navbar.style.transform = 'translateY(0)';
  }
  if (current > 60) {
    navbar.style.boxShadow = '0 12px 40px rgba(6,30,80,0.12)';
    navbar.style.background = 'linear-gradient(180deg, rgba(255,255,255,0.85), rgba(255,255,255,0.5))';
  } else {
    navbar.style.boxShadow = '';
    navbar.style.background = '';
  }
  lastScrollY = current;
});

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(!target) return;
    target.scrollIntoView({behavior:'smooth',block:'start'});
  });
});

const revealTargets = document.querySelectorAll('.card, .gallery-grid img, .testimonial, .value-card, .section-title, details');
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
      obs.unobserve(entry.target);
    }
  });
},{threshold:0.12});

revealTargets.forEach(t => {
  t.style.opacity = 0;
  t.style.transform = 'translateY(12px)';
  revealObserver.observe(t);
});

function createBubble(){
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  const size = Math.random()*48 + 16;
  bubble.style.width = size + 'px';
  bubble.style.height = size + 'px';
  bubble.style.left = Math.random()*100 + 'vw';
  bubble.style.opacity = (Math.random()*0.25) + 0.6;
  document.body.appendChild(bubble);
  setTimeout(()=> bubble.remove(), 7000);
}

for(let i=0;i<8;i++){ setTimeout(createBubble, i*220); }
setInterval(createBubble, 900);

const back = document.createElement('button');
back.innerText = '↑';
back.title = 'Kembali ke atas';
Object.assign(back.style,{
  position:'fixed', right:'18px', bottom:'18px', padding:'10px 12px',
  borderRadius:'10px', border:'none', background:'#0a6eff', color:'white',
  fontSize:'18px', cursor:'pointer', boxShadow:'0 8px 22px rgba(10,110,255,0.12)', zIndex:120, opacity:0, transition:'0.25s'
});
document.body.appendChild(back);
window.addEventListener('scroll', ()=> {
  back.style.opacity = window.scrollY > 420 ? '1' : '0';
});
back.addEventListener('click', ()=> window.scrollTo({top:0,behavior:'smooth'}));

(function responsiveNav(){
  const navLinks = document.querySelector('.nav-links');
  const burger = document.createElement('button');
  burger.innerText = '☰';
  Object.assign(burger.style,{fontSize:'20px',background:'transparent',border:'none',cursor:'pointer',display:'none'});
  document.querySelector('.nav-row').insertBefore(burger, document.querySelector('.nav-row').children[1]);

  function check(){
    if(window.innerWidth < 850){
      burger.style.display = 'block';
      navLinks.style.display = 'none';
    } else {
      burger.style.display = 'none';
      navLinks.style.display = 'flex';
    }
  }
  check();
  window.addEventListener('resize', check);
  burger.addEventListener('click', ()=> {
    navLinks.style.display = (navLinks.style.display === 'flex') ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.background = 'rgba(255,255,255,0.98)';
    navLinks.style.padding = '12px';
    navLinks.style.borderRadius = '12px';
    navLinks.style.boxShadow = '0 8px 30px rgba(6,30,80,0.06)';
  });
})();

document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contactForm');
  const notification = document.getElementById('notification');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('name').value;
      const phone = document.getElementById('phone').value;
      const email = document.getElementById('email').value;
      
      if (!name || !phone || !email) {
        alert('Mohon isi data yang diperlukan (Nama, Telepon, Email)');
        return;
      }

      console.log('Form data:', {
        name: name,
        phone: phone,
        email: email,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value,
        pickup: document.getElementById('pickup').checked
      });

      notification.style.display = 'block';

      notification.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      contactForm.reset();
      
      setTimeout(() => {
        notification.style.display = 'none';
      }, 5000);
    });
  }
});