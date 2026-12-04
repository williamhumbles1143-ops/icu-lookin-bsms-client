(function(){
 "use strict";
 const opening=document.getElementById("icuOpening");if(!opening)return;
 const logo=opening.querySelector("img");
 const content=[...document.body.children].filter(el=>el!==opening&&!['SCRIPT','STYLE','LINK'].includes(el.tagName));
 const previous=content.map(el=>[el,el.inert]);content.forEach(el=>el.inert=true);
 const oldOverflow=document.documentElement.style.overflow;document.documentElement.style.overflow="hidden";
 let started=false,finished=false,timer,welcomeTimer,completeWordTimer;
 function finish(){if(finished)return;finished=true;clearTimeout(timer);clearTimeout(welcomeTimer);clearTimeout(completeWordTimer);opening.remove();previous.forEach(([el,inert])=>el.inert=inert);document.documentElement.style.overflow=oldOverflow}
 function start(){if(started||finished)return;started=true;requestAnimationFrame(()=>{if(finished)return;welcomeTimer=setTimeout(()=>{
   if(finished)return;
   const welcome=opening.querySelector(".icu-opening-welcome");
   if(welcome){welcome.style.visibility="visible";const word=welcome.querySelector("span");if(word)word.style.clipPath="inset(0 0 0 0)"}
  },2000);
  completeWordTimer=setTimeout(()=>{
   const word=opening.querySelector(".icu-opening-welcome")?.querySelector("span");
   if(word){word.style.transition="none";word.style.clipPath="none"}
  },3300);timer=setTimeout(finish,5000)})}
 logo.addEventListener("load",start,{once:true});logo.addEventListener("error",start,{once:true});
 if(logo.complete)start();
 // Never leave the front page blocked if an image request stalls.
 const fallback=setTimeout(start,3000);
 window.addEventListener("pagehide",()=>{clearTimeout(fallback);finish()},{once:true});
})();
