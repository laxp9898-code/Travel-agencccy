/*==========================================
LUXTRAVEL - script.js (Part 1)
==========================================*/

// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}

// Sticky Navbar

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(0,0,0,.85)";
        header.style.backdropFilter = "blur(20px)";

    } else {

        header.style.background = "rgba(0,0,0,.45)";
        header.style.backdropFilter = "blur(18px)";

    }

});

// Reveal Animation

const reveals = document.querySelectorAll(
".destination-card,.tour-card,.feature,.timeline-item,.gallery-item,.testimonial-card,.stat-box"
);

function revealElements() {

    const trigger = window.innerHeight * 0.85;

    reveals.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if (top < trigger) {

            item.style.opacity = "1";
            item.style.transform = "translateY(0)";

        }

    });

}

reveals.forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(60px)";
    item.style.transition = "all .8s ease";

});

window.addEventListener("scroll", revealElements);

revealElements();

// Animated Counter

const counters = document.querySelectorAll(".stat-box h2");

function animateCounter(counter) {

    const text = counter.innerText.replace(/[^0-9]/g, "");

    const target = Number(text);

    if (!target) return;

    let current = 0;

    const speed = target / 120;

    const interval = setInterval(() => {

        current += speed;

        if (current >= target) {

            current = target;

            clearInterval(interval);

        }

        if (counter.innerText.includes("+")) {

            counter.innerText = Math.floor(current) + "+";

        } else {

            counter.innerText = Math.floor(current);

        }

    }, 20);

}

counters.forEach(counter => {

    animateCounter(counter);

});

// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});
/*==========================================
LUXTRAVEL - script.js (Part 2)
==========================================*/

// Active Navigation on Scroll

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (pageYOffset >= sectionTop &&
            pageYOffset < sectionTop + sectionHeight) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// Scroll To Top Button

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className = "top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.opacity = "1";
        topBtn.style.pointerEvents = "auto";

    } else {

        topBtn.style.opacity = "0";
        topBtn.style.pointerEvents = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// Newsletter Validation

const newsletter = document.querySelector(".newsletter form");

if(newsletter){

newsletter.addEventListener("submit",function(e){

e.preventDefault();

const email=this.querySelector("input").value.trim();

if(email===""){

alert("Please enter your email.");

return;

}

alert("Thank you for subscribing!");

this.reset();

});

}

// Contact Form

const contactForm=document.querySelector(".contact-form");

if(contactForm){

contactForm.addEventListener("submit",function(e){

e.preventDefault();

alert("Your message has been sent successfully.");

this.reset();

});

}

// Button Hover Animation

document.querySelectorAll(".btn-primary,.btn-secondary").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="translateY(-6px) scale(1.03)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="translateY(0) scale(1)";

});

});

// Gallery Hover

document.querySelectorAll(".gallery-item").forEach(item=>{

item.addEventListener("mousemove",(e)=>{

const rect=item.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

item.style.transform=`perspective(1000px) rotateY(${(x-rect.width/2)/25}deg) rotateX(${-(y-rect.height/2)/25}deg)`;

});

item.addEventListener("mouseleave",()=>{

item.style.transform="perspective(1000px) rotateX(0deg) rotateY(0deg)";

});

});

// Fade Hero

window.addEventListener("scroll",()=>{

const hero=document.querySelector(".hero-content");

const value=window.scrollY;

if(hero){

hero.style.opacity=1-value/700;

hero.style.transform=`translateY(${value*0.3}px)`;

}

});

// Console Message

console.log("Luxury Travel Website Loaded Successfully");