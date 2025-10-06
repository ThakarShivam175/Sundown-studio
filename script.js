// Initialize Locomotive Scroll
const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});

// Select all .elem elements
const elems = document.querySelectorAll(".elem");

// Select the fixed image box
const fixed = document.querySelector("#fixed-image");

// Add hover functionality
elems.forEach((elem) => {
  elem.addEventListener("mouseenter", () => {
    const image = elem.getAttribute("data-image"); // get image from attribute
    fixed.style.backgroundImage = `url(${image})`;
    fixed.style.display = "block"; // show image box
    console.log("Hover on:", elem.querySelector("h2").innerText);
  });

  elem.addEventListener("mouseleave", () => {
    fixed.style.display = "none"; // hide image box
    console.log("Hover off:", elem.querySelector("h2").innerText);
  });
});
 const swiper = new Swiper('.swiper', {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: false,
      breakpoints: {
        640: {
          slidesPerView: 1.2,
        },
        768: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 3,
        },
        1280: {
          slidesPerView: 4,
        }
      }
    })

function loaderAnimation() {
  var loader = document.querySelector("#loader");
setTimeout(function(){
  loader.classList.add("hide");
},4200);
}
// swiperAnimation();
loaderAnimation();

document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger-icon");
  const menu = document.getElementById("full-screen-menu");
  const menuImageContainer = document.querySelector(".menu-image-container");
  const menuImage = document.getElementById("menu-image");
  const menuLinks = document.querySelectorAll(".menu-items a");

  // GSAP timeline
  const tl = gsap.timeline({ paused: true, reversed: true });

  tl.to(menu, {
    opacity: 1,
    visibility: "visible",
    duration: 0.8,
    ease: "power1.inOut",
  }).from(menuLinks, {
    y: 100,
    opacity: 0,
    stagger: 0.1,
    duration: 0.5,
    ease: "power2.out",
  });

  // Toggle menu on button click
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("is-active");
    menu.classList.toggle("active"); // 👈 makes it visible/clickable
    tl.reversed() ? tl.play() : tl.reverse();
  });

  // Hover image change
  menuLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => {
      const imageUrl = link.dataset.image;
      menuImage.src = imageUrl;
      gsap.to(menuImage, { opacity: 1, duration: 0.4, ease: "power2.inOut" });
    });

    link.addEventListener("mouseleave", () => {
      gsap.to(menuImage, { opacity: 0, duration: 0.4, ease: "power2.inOut" });
    });
  });
});