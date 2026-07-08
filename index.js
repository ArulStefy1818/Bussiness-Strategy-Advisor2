/*=========================
    HAMBURGER MENU
=========================*/

const menuBtn = document.querySelector(".menu-btn");
const closeBtn = document.querySelector(".close-btn");
const mobileMenu = document.querySelector(".mobile-menu");

menuBtn.addEventListener("click", () => {
    mobileMenu.classList.add("active");
    document.body.style.overflow = "hidden";
});

closeBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
    document.body.style.overflow = "auto";
});

/* Close menu when clicking menu links */

document.querySelectorAll(".mobile-menu a").forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
        document.body.style.overflow = "auto";
    });
});


/*=========================
      STICKY NAVBAR
=========================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 60){
        navbar.classList.add("sticky");
    }else{
        navbar.classList.remove("sticky");
    }

});


/*=========================
    ACTIVE MENU
=========================*/

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click",function(){

        navLinks.forEach(item=>item.classList.remove("active"));

        this.classList.add("active");

    });

});


/*=========================
   VIDEO BACKGROUND SLIDER
=========================*/

const videos = document.querySelectorAll(".video-slider video");

let currentVideo = 0;

videos[currentVideo].classList.add("active");

function changeVideo(){

    videos[currentVideo].classList.remove("active");

    currentVideo++;

    if(currentVideo >= videos.length){
        currentVideo = 0;
    }

    videos[currentVideo].classList.add("active");

}

setInterval(changeVideo,8000);


/*=========================
   HERO TEXT ANIMATION
=========================*/

window.addEventListener("load",()=>{

    const hero = document.querySelector(".hero-content");

    hero.classList.add("show");

});


/*=========================
     SCROLL REVEAL
=========================*/

const revealElements = document.querySelectorAll(
".card,.hero-bottom div,.hero-content,.quote-btn");

function reveal(){

    let windowHeight = window.innerHeight;

    revealElements.forEach(el=>{

        let top = el.getBoundingClientRect().top;

        if(top < windowHeight-120){

            el.classList.add("show");

        }

    });

}

window.addEventListener("scroll",reveal);

reveal();


/*=========================
    SMOOTH SCROLL
=========================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


/*=========================
      BUTTON RIPPLE
=========================*/

const buttons = document.querySelectorAll(".btn,.quote-btn");

buttons.forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="translateY(-4px) scale(1.03)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="translateY(0) scale(1)";

    });

});


/*=========================
   PARALLAX HERO EFFECT
=========================*/

window.addEventListener("scroll",()=>{

    const hero=document.querySelector(".hero");

    let offset=window.pageYOffset;

    hero.style.backgroundPositionY=offset*0.5+"px";

});


/*=========================
   CARD HOVER ANIMATION
=========================*/

document.querySelectorAll(".card").forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        card.style.setProperty("--x",x+"px");

        card.style.setProperty("--y",y+"px");

    });

});


/*=========================
     PRELOADER (Optional)
=========================*/

window.addEventListener("load",()=>{

    const loader=document.querySelector("#loader");

    if(loader){

        loader.style.opacity="0";

        setTimeout(()=>{

            loader.style.display="none";

        },600);

    }

});

AOS.init({
    duration:1200,
    once:true,
    offset:120,
    easing:"ease-in-out"
});


