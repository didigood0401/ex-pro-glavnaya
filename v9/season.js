(()=>{'use strict';
// Сезонные предложения и тексты верхней полосы.
const slides=[
  {
    "image": "../v8/assets/winter1.webp",
    "alt": "Оранжевая зимняя палатка EX-PRO Зима 1 на льду горного озера",
    "kicker": "Зимняя рыбалка  /  EX-PRO Зима 1",
    "title": "Зимняя палатка на двоих",
    "text": "Сборка за 2 минуты без помощника. При покупке палатки – скидка 40% на пол.",
    "link": "https://ex-equip.ru/catalog/winter-tents/palatka-kub-ex-pro-winter-1",
    "button": "Купить за 29 000 ₽",
    "action": "Выбрать палатку для рыбалки",
    "motto": "Не покупай палатку, пока не спросил у практиков.",
    "advice": "Спросить о палатке"
  },
  {
    "image": "../v5/assets/source-19.webp",
    "alt": "Мобильная баня EX-PRO на заснеженном берегу",
    "kicker": "Мобильные бани  /  EX-PRO",
    "title": "Баня на берегу озера",
    "text": "Берите парную с собой. Выберите форму и размер бани под свою компанию.",
    "link": "https://ex-equip.ru/catalog/mobile-saunas",
    "button": "Выбрать баню",
    "action": "Подобрать мобильную баню",
    "motto": "Сколько места нужно для выездной бани?",
    "advice": "Спросить о бане"
  },
  {
    "image": "../v8/assets/exclusive-day.jpg",
    "alt": "Светлая палатка с панорамными окнами на деревянном помосте",
    "kicker": "Индивидуальный пошив",
    "title": "Палатка по вашим меркам",
    "text": "Расскажите, где будет стоять палатка. Обсудим размеры, окна и комплектацию.",
    "link": "https://ex-equip.ru/exclusive-tents",
    "button": "Рассчитать стоимость",
    "action": "Обсудить индивидуальный заказ",
    "motto": "Есть свой чертёж или идея для лагеря?",
    "advice": "Обсудить проект"
  },
  {
    "image": "../v5/assets/source-23.webp",
    "alt": "Синяя палатка EX-PRO у горного озера",
    "kicker": "Производство в Барнауле",
    "title": "От выкройки до стоянки",
    "text": "Шьём палатки в Барнауле. Подберём модель под ваш маршрут, сезон и число спальных мест.",
    "link": "https://ex-equip.ru/catalog",
    "button": "Открыть каталог",
    "action": "Подобрать снаряжение",
    "motto": "Собираетесь в горы или на рыбалку?",
    "advice": "Задать вопрос"
  }
];
const $=q=>document.querySelector(q);
const root=$('.seasonal'),buttons=[...root.querySelectorAll('[data-slide]')];
let index=0, start=null;
function show(n){
 index=(n+slides.length)%slides.length;
 const s=slides[index],img=$('#season-photo');
 root.dataset.activeSlide=String(index);
 img.src=s.image;img.alt=s.alt;
 if(img.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{opacity:.55,transform:'scale(1.025)'},{opacity:1,transform:'scale(1)'}],{duration:380,easing:'ease-out'});
 $('#season-kicker').textContent=s.kicker;$('#season-title').textContent=s.title;
 $('#season-description').textContent=s.text;$('#season-link').href=s.link;
 $('#season-link span').textContent=s.button;
 $('#season-motto').textContent=s.motto;$('#season-help').firstChild.nodeValue=s.advice+' ';$('#season-help').dataset.call=s.action;
 $('#slide-count').textContent='0'+(index+1)+' / 04';
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
}
buttons.forEach(b=>b.onclick=()=>show(+b.dataset.slide));
root.querySelectorAll('[data-slide-step]').forEach(b=>b.onclick=()=>show(index+Number(b.dataset.slideStep)));
root.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1));buttons[index].focus({preventScroll:true})}});
root.addEventListener('touchstart',e=>{start=e.touches.length===1&&!e.target.closest('button,a')?e.touches[0]:null},{passive:true});
root.addEventListener('touchcancel',()=>start=null);
root.addEventListener('touchend',e=>{if(!start)return;const d=e.changedTouches[0],x=d.clientX-start.clientX,y=d.clientY-start.clientY;start=null;if(Math.abs(x)>55&&Math.abs(x)>1.4*Math.abs(y))show(index+(x<0?1:-1))},{passive:true});
// Allow a direct tap on slide navigation even immediately after a swipe.
for(const button of root.querySelectorAll('.slide-nav button')){
 let origin;
 button.addEventListener('touchstart',e=>{origin=e.touches.length===1?e.touches[0]:null},{passive:true});
 button.addEventListener('touchcancel',()=>origin=null,{passive:true});
 button.addEventListener('touchmove',e=>{
  if(!origin||e.touches.length!==1||Math.hypot(e.touches[0].clientX-origin.clientX,e.touches[0].clientY-origin.clientY)>9)origin=null
 },{passive:true});
 button.addEventListener('touchend',e=>{
  const a=origin,t=e.changedTouches[0];origin=null;
  if(!a||e.touches.length||!e.cancelable||e.defaultPrevented)return;
  if(a.identifier===t.identifier&&Math.hypot(t.clientX-a.clientX,t.clientY-a.clientY)<9&&button.contains(document.elementFromPoint(t.clientX,t.clientY))){
   e.preventDefault();button.focus({preventScroll:true});button.click()
  }
 },{passive:false});
}
show(0);
})();