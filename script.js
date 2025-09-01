// // // // Optional future scroll animations
// // // // You can add more effects later


// // // document.addEventListener("DOMContentLoaded", () => {
// // //   console.log("Portfolio Loaded Successfully!");

// // //   const hamburger = document.getElementById("hamburger");
// // //   const navLinks = document.getElementById("nav-links");

// // //   hamburger.addEventListener("click", () => {
// // //     navLinks.classList.toggle("active");
// // //   });
// // // });

// // document.addEventListener("DOMContentLoaded", () => {
// //   console.log("Portfolio Loaded Successfully!");

// //   const hamburger = document.getElementById("hamburger");
// //   const navLinks = document.getElementById("nav-links");

// //   hamburger.addEventListener("click", () => {
// //     navLinks.classList.toggle("active");

// //     // ☰ se ❌ toggle karo
// //     const icon = hamburger.querySelector("i");
// //     if (navLinks.classList.contains("active")) {
// //       icon.classList.remove("fa-bars");
// //       icon.classList.add("fa-times"); // ❌
// //     } else {
// //       icon.classList.remove("fa-times");
// //       icon.classList.add("fa-bars"); // ☰
// //     }
// //   });
// // });


// document.addEventListener("DOMContentLoaded", () => {
//   console.log("Portfolio Loaded Successfully!");

//   const hamburger = document.getElementById("hamburger");
//   const navLinks = document.getElementById("nav-links");
//   const overlay = document.getElementById("overlay");

//   hamburger.addEventListener("click", () => {
//     navLinks.classList.toggle("active");
//     overlay.classList.toggle("active");

//     // ☰ se ❌ toggle
//     const icon = hamburger.querySelector("i");
//     if (navLinks.classList.contains("active")) {
//       icon.classList.remove("fa-bars");
//       icon.classList.add("fa-times");
//     } else {
//       icon.classList.remove("fa-times");
//       icon.classList.add("fa-bars");
//     }
//   });

//   // Overlay click -> menu close
//   overlay.addEventListener("click", () => {
//     navLinks.classList.remove("active");
//     overlay.classList.remove("active");

//     const icon = hamburger.querySelector("i");
//     icon.classList.remove("fa-times");
//     icon.classList.add("fa-bars");
//   });
// });


// // Scroll animation for Quote Section
// const observer = new IntersectionObserver((entries) => {
//   entries.forEach(entry => {
//     if (entry.isIntersecting) {
//       entry.target.classList.add('show');
//     }
//   });
// }, { threshold: 0.3 }); // 30% visible hone par trigger

// const hiddenElements = document.querySelectorAll('.hidden');
// hiddenElements.forEach(el => observer.observe(el));




document.addEventListener("DOMContentLoaded", () => {
  console.log("Portfolio Loaded Successfully!");

  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  const overlay = document.getElementById("overlay");

  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    overlay.classList.toggle("active");

    // ☰ se ❌ toggle
    const icon = hamburger.querySelector("i");
    if (navLinks.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-times");
    } else {
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    }
  });

  // Overlay click -> menu close
  overlay.addEventListener("click", () => {
    navLinks.classList.remove("active");
    overlay.classList.remove("active");

    const icon = hamburger.querySelector("i");
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");
  });

  /* =========================
     Scroll Animation Code
     ========================= */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.3 }); // 30% visible hone par trigger

  const hiddenElements = document.querySelectorAll('.hidden');
  hiddenElements.forEach(el => observer.observe(el));
});
