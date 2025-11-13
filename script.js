document.addEventListener("DOMContentLoaded", () => {

  // ========= Mobile Navigation =========
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');

  menuBtn?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // ========= Smooth Scroll =========
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ========= Auto-Sliding Reviews =========
  const reviewTrack = document.querySelector('.review-track');
  let autoScroll;

  function startAutoScroll() {
    if (window.matchMedia('(min-width: 900px)').matches) {
      autoScroll = setInterval(() => {
        reviewTrack.scrollBy({ left: 360, behavior: 'smooth' });
        if (reviewTrack.scrollLeft + reviewTrack.clientWidth >= reviewTrack.scrollWidth - 5) {
          reviewTrack.scrollTo({ left: 0, behavior: 'smooth' });
        }
      }, 2600);
    }
  }

  function stopAutoScroll() {
    clearInterval(autoScroll);
  }

  if (reviewTrack) {
    startAutoScroll();
    reviewTrack.addEventListener('mouseenter', stopAutoScroll);
    reviewTrack.addEventListener('mouseleave', startAutoScroll);
    window.addEventListener('resize', () => { stopAutoScroll(); startAutoScroll(); });
  }

// ========= Gallery Lightbox =========
const galleryItems = document.querySelectorAll('.gallery .g');

// Create the modal dynamically
let modal = document.createElement('div');
modal.classList.add('modal');
modal.style.position = "fixed";
modal.style.inset = "0";
modal.style.display = "none";
modal.style.alignItems = "center";
modal.style.justifyContent = "center";
modal.style.background = "rgba(5, 5, 8, 0.9)";
modal.style.backdropFilter = "blur(8px)";
modal.style.zIndex = "9999";
modal.style.transition = "opacity 0.3s ease";

modal.innerHTML = `
  <div class="modal__inner container" style="max-width:90%; max-height:90%;">
    <img id="lightboxImg" src="" alt="Gallery Image" 
      style="width:auto; max-width:100%; max-height:90vh; border-radius:16px; box-shadow:0 0 40px rgba(229,9,20,.5); transform:scale(0.85); transition:transform 0.4s ease, opacity 0.4s ease;">
  </div>
`;
document.body.appendChild(modal);

const modalImg = modal.querySelector('#lightboxImg');

// Function to open modal
function openModal(imgUrl) {
  modalImg.src = imgUrl;
  modal.style.display = "flex";
  modal.style.opacity = "0";
  setTimeout(() => {
    modal.style.opacity = "1";
    modalImg.style.transform = "scale(1)";
    modalImg.style.opacity = "1";
  }, 50);
}

// Function to close modal
function closeModal() {
  modal.style.opacity = "0";
  modalImg.style.transform = "scale(0.85)";
  setTimeout(() => {
    modal.style.display = "none";
  }, 300);
}

// Open image on click
galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const bg = window.getComputedStyle(item).backgroundImage;
    const imageUrl = bg.slice(5, -2);
    openModal(imageUrl);
  });
});

// Close on outside click or Esc
modal.addEventListener('click', (e) => {
  if (e.target === modal || e.target === modalImg) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

  
  // ========= GSAP Animations =========
  gsap.registerPlugin(ScrollTrigger);

  // City Cards
  gsap.from("#cities .city", {
    scrollTrigger: {
      trigger: "#cities",
      start: "top 80%",
    },
    opacity: 0,
    y: 60,
    duration: 1.2,
    ease: "power3.out",
    stagger: 0.15
  });

  // Explore Tiles
  gsap.from("#explore .tile", {
    scrollTrigger: {
      trigger: "#explore",
      start: "top 80%",
    },
    opacity: 0,
    y: 80,
    scale: 1.05,
    duration: 1.4,
    ease: "power3.out",
    stagger: 0.2
  });

  // Gallery Fade-In
  gsap.from("#gallery .g", {
    scrollTrigger: {
      trigger: "#gallery",
      start: "top 85%",
    },
    opacity: 0,
    y: 40,
    duration: 1,
    ease: "power2.out",
    stagger: 0.05
  });

  // CTA Cards
  gsap.from("#buy .card", {
    scrollTrigger: {
      trigger: "#buy",
      start: "top 90%",
    },
    opacity: 0,
    y: 70,
    scale: 1.03,
    duration: 1.3,
    ease: "power3.out"
  });

  // ========= Parallax Mouse Effect =========
  function parallaxEffect(event) {
    const x = (event.clientX / window.innerWidth - 0.5) * 40;
    const y = (event.clientY / window.innerHeight - 0.5) * 40;
    document.querySelectorAll(".parallax").forEach(el => {
      gsap.to(el, {
        x: x,
        y: y,
        duration: 1.2,
        ease: "power3.out"
      });
    });
  }
  window.addEventListener("mousemove", parallaxEffect);

  // ========= Background Ambient Sound =========
  const ambience = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-horror-sci-fi-ambience-2750.mp3");
  ambience.volume = 0.05;
  ambience.loop = true;
  window.addEventListener("click", () => ambience.play(), { once: true });

  // ========= Subtle Glitch Animation =========
  gsap.to('.glitch', {
    duration: 0.05,
    opacity: 0.4,
    repeat: -1,
    yoyo: true,
    ease: "steps(2)",
    repeatDelay: 3 + Math.random() * 3
  });
});

// ========= ANIMATION: Features Cards =========
gsap.from(".features .card", {
  scrollTrigger: {
    trigger: ".features",
    start: "top 85%",
    toggleActions: "play none none reverse"
  },
  opacity: 0,
  y: 80,
  scale: 0.9,
  duration: 1.2,
  ease: "power3.out",
  stagger: 0.25
});

// ========= ANIMATION: Gallery Items =========
gsap.from(".gallery .g", {
  scrollTrigger: {
    trigger: ".gallery",
    start: "top 90%",
    toggleActions: "play none none reverse"
  },
  opacity: 0,
  y: 60,
  scale: 0.9,
  rotationY: 8,
  duration: 1.2,
  ease: "power4.out",
  stagger: 0.15
});

// ========= HOVER ANIMATION: Gallery Images =========
document.querySelectorAll(".gallery .g").forEach((img) => {
  img.addEventListener("mouseenter", () => {
    gsap.to(img, {
      scale: 1.05,
      rotationY: 0,
      boxShadow: "0 0 35px rgba(229,9,20,.5)",
      duration: 0.4,
      ease: "power2.out"
    });
  });
  img.addEventListener("mouseleave", () => {
    gsap.to(img, {
      scale: 1,
      boxShadow: "0 0 10px rgba(0,0,0,.5)",
      duration: 0.5,
      ease: "power3.out"
    });
  });
});

// ========= GLOW EFFECT: Feature Cards on Hover =========
document.querySelectorAll(".features .card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    gsap.to(card, {
      y: -8,
      boxShadow: "0 0 40px rgba(229,9,20,0.4)",
      duration: 0.4,
      ease: "power2.out"
    });
  });
  card.addEventListener("mouseleave", () => {
    gsap.to(card, {
      y: 0,
      boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
      duration: 0.4,
      ease: "power2.inOut"
    });
  });
});

// ========= CITY CARDS ANIMATION =========
gsap.from("#cities .city", {
  scrollTrigger: {
    trigger: "#cities",
    start: "top 85%",
    toggleActions: "play none none reverse"
  },
  opacity: 0,
  y: 100,
  rotationX: 15,
  scale: 0.9,
  filter: "brightness(0.5)",
  transformOrigin: "center bottom",
  duration: 1.4,
  ease: "power4.out",
  stagger: 0.25,
  onStart: () => {
    gsap.to("#cities .city", {
      boxShadow: "0 0 40px rgba(229,9,20,0.4)",
      repeat: 1,
      yoyo: true,
      duration: 0.6,
      delay: 0.5,
      ease: "sine.inOut"
    });
  }
});

// ========= CITY CARD HOVER EFFECT =========
document.querySelectorAll("#cities .city").forEach(city => {
  city.addEventListener("mouseenter", () => {
    gsap.to(city, {
      scale: 1.05,
      rotationX: 0,
      y: -8,
      boxShadow: "0 0 50px rgba(229,9,20,0.6)",
      duration: 0.4,
      ease: "power3.out"
    });

    // slight red glow pulse
    gsap.to(city.querySelector('.thumb'), {
      filter: "brightness(1.15) saturate(1.4)",
      duration: 0.4,
      ease: "power2.out"
    });
  });

  city.addEventListener("mouseleave", () => {
    gsap.to(city, {
      scale: 1,
      y: 0,
      boxShadow: "0 0 15px rgba(0,0,0,0.6)",
      duration: 0.5,
      ease: "power3.inOut"
    });

    gsap.to(city.querySelector('.thumb'), {
      filter: "brightness(1) saturate(1)",
      duration: 0.4,
      ease: "power2.inOut"
    });
  });
});
// ================== REGISTER GSAP PLUGIN ==================
gsap.registerPlugin(ScrollTrigger);

// ================== CITY CARD ENTRY ANIMATION ==================
gsap.utils.toArray("#cities .city").forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 90%",   // starts animation when card enters view
      toggleActions: "play none none reverse"
    },
    opacity: 0,
    y: 80,
    scale: 0.9,
    rotationX: 10,
    duration: 1.2,
    ease: "power3.out",
    delay: i * 0.2, // stagger effect
    onStart: () => {
      gsap.fromTo(card, 
        { boxShadow: "0 0 0 rgba(229,9,20,0)" },
        { boxShadow: "0 0 25px rgba(229,9,20,0.4)", duration: 0.5, yoyo: true, repeat: 1, ease: "sine.inOut" }
      );
    }
  });
});

// ================== CITY CARD HOVER ANIMATION ==================
document.querySelectorAll("#cities .city").forEach((city) => {
  const thumb = city.querySelector(".thumb");

  city.addEventListener("mouseenter", () => {
    gsap.to(city, {
      scale: 1.05,
      y: -8,
      boxShadow: "0 0 40px rgba(229,9,20,0.5)",
      duration: 0.4,
      ease: "power3.out"
    });

    if (thumb) {
      gsap.to(thumb, {
        filter: "brightness(1.15) contrast(1.2)",
        duration: 0.4
      });
    }
  });

  city.addEventListener("mouseleave", () => {
    gsap.to(city, {
      scale: 1,
      y: 0,
      boxShadow: "0 0 15px rgba(0,0,0,0.4)",
      duration: 0.5,
      ease: "power2.out"
    });

    if (thumb) {
      gsap.to(thumb, {
        filter: "brightness(1) contrast(1)",
        duration: 0.4
      });
    }
  });
});




