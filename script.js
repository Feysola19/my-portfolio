const aniName = document.getElementById("typed-name");
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");
const fullName = "Feyisola Ogunfowokan";
const nav = document.querySelector("nav");
const scrollBtn = document.getElementById("scrollTop")

let index = 0;

function typeWriter() {
    
    aniName.textContent += fullName[index];
    index++;
    if(index === fullName.length){
        clearInterval(interval)
    }
}
const interval = setInterval(typeWriter, 80)

window.addEventListener("scroll", () => {
    sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const scrollPosition = window.scrollY;

    if(scrollPosition >= sectionTop - 100 && scrollPosition < sectionTop + sectionHeight - 100){
        navLinks.forEach((link) => {
        link.classList.remove("active");
        })
        const activeLink = document.querySelector(`nav ul li a[href="#${section.id}"]`);
        if(activeLink){
        activeLink.classList.add("active");
}


    }
});
if(window.scrollY > 300){
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }



    if(window.scrollY > 300){
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }
        

});


const btn = document.querySelector(".hero-btn");
const projectsSection = document.getElementById("projects");
btn.addEventListener("click", () => {
projectsSection.scrollIntoView({ behavior: "smooth" });
});
const bars = document.querySelectorAll(".progress-bar");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.width;
    }
  });
}, { threshold: 0.5 });

bars.forEach(bar => observer.observe(bar));



scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

;



const sectionObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");

      // optional: stop observing after it appears once
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.2 // triggers when 20% is visible
});

sections.forEach(section => {
  sectionObserver.observe(section)
});

fetch("https://api.github.com/users/Feysola19/repos")
    .then(response => response.json())
    .then(data => {
        console.log(data);
    })


