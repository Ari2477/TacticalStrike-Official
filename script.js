
const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/61577110900436",
  tiktok: "https://www.tiktok.com/@ts31777"
};

const facebookLink = document.querySelector(".facebook-link");
const tiktokLink = document.querySelector(".tiktok-link");
if (facebookLink) facebookLink.href = SOCIAL_LINKS.facebook;
if (tiktokLink) tiktokLink.href = SOCIAL_LINKS.tiktok;

const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')});document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
