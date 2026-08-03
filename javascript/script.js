const menu=document.getElementById("menu");

const nav=document.querySelector(".nav-links");

menu.onclick=function(){

nav.classList.toggle("active");

}

window.addEventListener("scroll",function(){

let navbar=document.getElementById("navbar");

navbar.classList.toggle("scrolled",window.scrollY>50);

});