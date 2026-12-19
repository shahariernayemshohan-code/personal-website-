
document.getElementById("year").textContent=new Date().getFullYear();
const navLinks=[...document.querySelectorAll(".nav a[href^='#']")],navItems=navLinks.map(link=>({link,target:document.getElementById(link.getAttribute("href").slice(1))})).filter(x=>x.target);
const updateNav=()=>{const marker=window.innerHeight*.46;let active=null;for(const item of navItems){if(item.target.getBoundingClientRect().top<=marker)active=item;else break;}if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2)active=navItems.at(-1)||null;navItems.forEach(item=>{const yes=item===active;item.link.classList.toggle("active",yes);if(yes)item.link.setAttribute("aria-current","location");else item.link.removeAttribute("aria-current");});};window.addEventListener("scroll",updateNav,{passive:true});window.addEventListener("resize",updateNav);updateNav();
const filters=[...document.querySelectorAll(".filter-pill")],items=[...document.querySelectorAll(".archive-item")],count=document.getElementById("archive-count");
const applyArchiveFilter=(filter)=>{
  let visible=0;
  items.forEach(item=>{
    const matches=filter==="all"||item.dataset.category===filter;
    item.hidden=!matches;
    item.style.display=matches?"":"none";
    if(matches)visible++;
  });
  filters.forEach(button=>{
    const active=button.dataset.filter===filter;
    button.classList.toggle("active",active);
    button.setAttribute("aria-pressed",String(active));
  });
  if(count)count.textContent=String(visible).padStart(2,"0");
};
document.querySelector(".filter-list")?.addEventListener("click",event=>{
  const button=event.target.closest(".filter-pill");
  if(!button||!event.currentTarget.contains(button))return;
  event.preventDefault();
  applyArchiveFilter(button.dataset.filter||"all");
});
 const box=document.getElementById("photo-lightbox"),photo=document.getElementById("photo-lightbox-image"),close=document.getElementById("photo-lightbox-close"),prev=document.getElementById("photo-lightbox-prev"),next=document.getElementById("photo-lightbox-next"),counter=document.getElementById("photo-lightbox-counter"),caption=document.getElementById("photo-lightbox-caption");let index=0,prior=null,activeEntries=[];const archiveEntries=()=>[...document.querySelectorAll(".archive-item:not([hidden]) .archive-image img")].map(img=>({img,caption:img.closest(".archive-item").querySelector("figcaption b").textContent}));const show=(i,entries=activeEntries)=>{if(!entries.length)return;activeEntries=entries;index=(i+entries.length)%entries.length;const entry=entries[index];photo.src=entry.img.currentSrc||entry.img.src;photo.alt=entry.img.alt;caption.textContent=entry.caption;counter.textContent=String(index+1).padStart(2,"0")+" / "+String(entries.length).padStart(2,"0");prev.hidden=false;next.hidden=false;};const closeBox=()=>{box.classList.remove("open");box.setAttribute("aria-hidden","true");photo.removeAttribute("src");document.body.style.overflow="";if(prior)prior.focus();};document.querySelectorAll(".archive-image").forEach(btn=>btn.addEventListener("click",()=>{prior=document.activeElement;const entries=archiveEntries();show(entries.findIndex(entry=>entry.img===btn.querySelector("img")),entries);box.classList.add("open");box.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";close.focus();}));const projectEntries=[...document.querySelectorAll(".project-image")].map(link=>({img:link.querySelector("img"),caption:link.closest(".project").querySelector("h3").textContent}));document.querySelectorAll(".project-image").forEach((link,i)=>link.addEventListener("click",e=>{e.preventDefault();prior=document.activeElement;show(i,projectEntries);box.classList.add("open");box.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";close.focus();}));close.addEventListener("click",closeBox);prev.addEventListener("click",()=>show(index-1));next.addEventListener("click",()=>show(index+1));box.addEventListener("click",e=>{if(e.target===box)closeBox();});document.addEventListener("keydown",e=>{if(!box.classList.contains("open"))return;if(e.key==="Escape")closeBox();if(e.key==="ArrowLeft")show(index-1);if(e.key==="ArrowRight")show(index+1);if(e.key==="Tab"){const f=[close,prev,next].filter(el=>!el.hidden);if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus();}}});
if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver"in window){const reveal=document.querySelectorAll(".section-head,.project,.archive-item,.philosophy-copy,.philosophy-sticky,.social,.contact-main");reveal.forEach((el,i)=>{el.classList.add("reveal");el.style.transitionDelay=(i%3)*55+"ms";});const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.1,rootMargin:"0px 0px -30px 0px"});reveal.forEach(el=>observer.observe(el));}




/* Accessible compact navigation for small screens */
(()=>{
 const toggle=document.querySelector(".menu-toggle");
 const nav=document.getElementById("site-navigation");
 if(!toggle||!nav)return;
 const close=()=>{toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation");nav.classList.remove("is-open");};
 toggle.addEventListener("click",()=>{
  const open=toggle.getAttribute("aria-expanded")!=="true";
  toggle.setAttribute("aria-expanded",String(open));
  toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
  nav.classList.toggle("is-open",open);
 });
 nav.addEventListener("click",event=>{if(event.target.closest("a"))close();});
 document.addEventListener("keydown",event=>{if(event.key==="Escape")close();});
 window.addEventListener("resize",()=>{if(window.innerWidth>700)close();});
})();
