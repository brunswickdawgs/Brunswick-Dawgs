const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeMenu();}});
document.querySelectorAll('[data-tier]').forEach(link=>link.addEventListener('click',()=>{
 const tier=link.dataset.tier;
 document.querySelector('#selected-tier').textContent='Interested in '+tier+'? Call or text Anthony Tippins to arrange your sponsorship.';
 const separator=/iPad|iPhone|iPod/.test(navigator.userAgent)?'&':'?';
 document.querySelector('#text-coach').href='sms:+19128189290'+separator+'body='+encodeURIComponent('Hi Anthony Tippins! I am interested in the Brunswick Dawgs '+tier+' sponsorship. Please send me the next steps.');
}));
document.querySelector('#year').textContent=new Date().getFullYear();
