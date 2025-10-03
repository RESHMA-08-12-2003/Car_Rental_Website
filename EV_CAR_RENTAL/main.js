const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const scrollRevealOption = {
  origin: "bottom",
  distance: "50px",
  duration: 1000,
};

ScrollReveal().reveal(".header__container h1", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".header__container form", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".header__container img", {
  ...scrollRevealOption,
  delay: 1000,
});

ScrollReveal().reveal(".range__card", {
  duration: 1000,
  interval: 500,
});

ScrollReveal().reveal(".location__image img", {
  ...scrollRevealOption,
  origin: "right",
});
ScrollReveal().reveal(".location__content .section__header", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".location__content p", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".location__content .location__btn", {
  ...scrollRevealOption,
  delay: 1500,
});

const selectCards = document.querySelectorAll(".select__card");
selectCards[0].classList.add("show__info");

const price = ["225", "455", "275", "625", "395"];

const priceEl = document.getElementById("select-price");

function updateSwiperImage(eventName, args) {
  if (eventName === "slideChangeTransitionStart") {
    const index = args && args[0].realIndex;
    priceEl.innerText = price[index];
    selectCards.forEach((item) => {
      item.classList.remove("show__info");
    });
    selectCards[index].classList.add("show__info");
  }
}

const swiper = new Swiper(".swiper", {
  loop: true,
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  coverflowEffect: {
    rotate: 0,
    depth: 500,
    modifier: 1,
    scale: 0.75,
    slideShadows: false,
    stretch: -100,
  },

  onAny(event, ...args) {
    updateSwiperImage(event, args);
  },
});

ScrollReveal().reveal(".story__card", {
  ...scrollRevealOption,
  interval: 500,
});

const banner = document.querySelector(".banner__wrapper");

const bannerContent = Array.from(banner.children);

bannerContent.forEach((item) => {
  const duplicateNode = item.cloneNode(true);
  duplicateNode.setAttribute("aria-hidden", true);
  banner.appendChild(duplicateNode);
});

ScrollReveal().reveal(".download__image img", {
  ...scrollRevealOption,
  origin: "right",
});
ScrollReveal().reveal(".download__content .section__header", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".download__links", {
  ...scrollRevealOption,
  delay: 1000,
});

/*features*/
// main.js

document.addEventListener("DOMContentLoaded", () => {
  // Navigation Menu Toggle
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");
  const menuBtnIcon = menuBtn.querySelector("i");

  menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
      menuBtn.setAttribute("aria-expanded", isOpen);
  });

  menuBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          menuBtn.click();
      }
  });

  navLinks.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
          navLinks.classList.remove("open");
          menuBtnIcon.setAttribute("class", "ri-menu-line");
          menuBtn.setAttribute("aria-expanded", "false");
      }
  });

  // Dropdown Menu Toggle for Mobile
  const resourcesDropdown = document.querySelector(".nav__links .dropdown");
  const dropbtn = resourcesDropdown.querySelector(".dropbtn");

  dropbtn.addEventListener("click", (e) => {
      // Prevent default link behavior
      e.preventDefault();
      resourcesDropdown.classList.toggle("open");
  });

  dropbtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          resourcesDropdown.classList.toggle("open");
      }
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
      if (!resourcesDropdown.contains(e.target) && !dropbtn.contains(e.target)) {
          resourcesDropdown.classList.remove("open");
      }
  });

  // Features Toggle Functionality
  const featureCards = document.querySelectorAll(".feature__card");

  featureCards.forEach((card) => {
      const details = card.querySelector(".feature__details");
      const icon = card.querySelector(".feature__icon");

      const toggleDetails = () => {
          const isActive = card.classList.contains("active");

          // Close all feature details
          featureCards.forEach((c) => {
              c.classList.remove("active");
              c.querySelector(".feature__details").hidden = true;
              c.querySelector(".feature__icon").style.transform = "none";
          });

          // If not active, activate the clicked card
          if (!isActive) {
              card.classList.add("active");
              details.hidden = false;
              icon.style.transform = "rotate(20deg)";
          }
      };

      // Click Event
      card.addEventListener("click", toggleDetails);

      // Keyboard Accessibility
      card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggleDetails();
          }
      });
  });

  // ScrollReveal Animations
  if (typeof ScrollReveal === "function") {
      const scrollRevealOption = {
          origin: "bottom",
          distance: "50px",
          duration: 1000,
          reset: false, // Elements reveal only once
      };

      const animations = [
          { selector: ".header__container h1", options: { ...scrollRevealOption } },
          { selector: ".header__container p", options: { ...scrollRevealOption, delay: 200 } },
          { selector: ".features__container", options: { ...scrollRevealOption, delay: 300 } },
          { selector: ".feature__card", options: { ...scrollRevealOption, interval: 200 } },
          { selector: ".footer__container", options: { ...scrollRevealOption, origin: "top" } },
      ];

      animations.forEach(({ selector, options }) => {
          ScrollReveal().reveal(selector, options);
      });
  } else {
      console.error("ScrollReveal library is not loaded.");
  }

  // Swiper Slider Initialization (if needed)
  if (typeof Swiper === "function") {
      const swiper = new Swiper(".swiper", {
          loop: true,
          effect: "coverflow",
          grabCursor: true,
          centeredSlides: true,
          slidesPerView: "auto",
          coverflowEffect: {
              rotate: 0,
              depth: 500,
              modifier: 1,
              scale: 0.75,
              slideShadows: false,
              stretch: -100,
          },
          on: {
              slideChangeTransitionStart: () => {
                  // Add any specific functionality on slide change
              },
          },
      });
  } else {
      console.error("Swiper library is not loaded.");
  }

  // Banner Image Duplication for Infinite Scrolling (if applicable)
  const banner = document.querySelector(".banner__wrapper");
  if (banner && !banner.classList.contains("cloned")) {
      const bannerContent = Array.from(banner.children);
      bannerContent.forEach((item) => {
          const duplicateNode = item.cloneNode(true);
          duplicateNode.setAttribute("aria-hidden", "true");
          banner.appendChild(duplicateNode);
      });
      banner.classList.add("cloned");
  }

  // Additional Event Listeners or Functionalities can be added here
});

/*supp*/
// main.js

document.addEventListener("DOMContentLoaded", () => {
  // Navigation Menu Toggle
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");
  const menuBtnIcon = menuBtn.querySelector("i");

  menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
      menuBtn.setAttribute("aria-expanded", isOpen);
  });

  menuBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          menuBtn.click();
      }
  });

  navLinks.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
          navLinks.classList.remove("open");
          menuBtnIcon.setAttribute("class", "ri-menu-line");
          menuBtn.setAttribute("aria-expanded", "false");
      }
  });

  // Dropdown Menu Toggle for Mobile
  const resourcesDropdown = document.querySelector(".nav__links .dropdown");
  const dropbtn = resourcesDropdown.querySelector(".dropbtn");

  dropbtn.addEventListener("click", (e) => {
      // Prevent default link behavior
      e.preventDefault();
      resourcesDropdown.classList.toggle("open");
  });

  dropbtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          resourcesDropdown.classList.toggle("open");
      }
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
      if (!resourcesDropdown.contains(e.target) && !dropbtn.contains(e.target)) {
          resourcesDropdown.classList.remove("open");
      }
  });

  // FAQ Toggle Functionality
  const faqItems = document.querySelectorAll(".faq__item");

  faqItems.forEach((item) => {
      const question = item.querySelector(".faq__question");

      question.addEventListener("click", () => {
          const isActive = item.classList.contains("active");

          // Close all FAQ items
          faqItems.forEach((faq) => {
              faq.classList.remove("active");
          });

          // If the clicked item was not active, activate it
          if (!isActive) {
              item.classList.add("active");
          }
      });

      // Allow toggling via keyboard
      question.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              question.click();
          }
      });
  });

  // Contact Form Validation
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
          e.preventDefault();

          // Clear previous error messages
          document.querySelectorAll(".error-message").forEach((span) => {
              span.textContent = "";
          });

          let isValid = true;

          // Full Name Validation
          const name = document.getElementById("name");
          if (name.value.trim() === "") {
              isValid = false;
              document.getElementById("error-name").textContent = "Full Name is required.";
          }

          // Email Validation
          const email = document.getElementById("email");
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (email.value.trim() === "") {
              isValid = false;
              document.getElementById("error-email").textContent = "Email Address is required.";
          } else if (!emailPattern.test(email.value.trim())) {
              isValid = false;
              document.getElementById("error-email").textContent = "Please enter a valid email address.";
          }

          // Subject Validation
          const subject = document.getElementById("subject");
          if (subject.value === "") {
              isValid = false;
              document.getElementById("error-subject").textContent = "Please select a subject.";
          }

          // Message Validation
          const message = document.getElementById("message");
          if (message.value.trim() === "") {
              isValid = false;
              document.getElementById("error-message").textContent = "Message is required.";
          }

          if (isValid) {
              // Form is valid, proceed with submission (e.g., send data to server)
              // For demonstration, we'll just reset the form and show a success message
              contactForm.reset();
              alert("Thank you for contacting us! We will get back to you shortly.");
          }
      });
  }

  // ScrollReveal Animations
  if (typeof ScrollReveal === "function") {
      const scrollRevealOption = {
          origin: "bottom",
          distance: "50px",
          duration: 1000,
          reset: false, // Elements reveal only once
      };

      const animations = [
          { selector: ".header__container h1", options: { ...scrollRevealOption } },
          { selector: ".header__container p", options: { ...scrollRevealOption, delay: 200 } },
          { selector: ".contact__container", options: { ...scrollRevealOption, delay: 300 } },
          { selector: ".contact__form", options: { ...scrollRevealOption, delay: 400 } },
          { selector: ".support__faq", options: { ...scrollRevealOption, delay: 300 } },
          { selector: ".faq__item", options: { ...scrollRevealOption, interval: 200 } },
          { selector: ".footer__container", options: { ...scrollRevealOption, origin: "top" } },
      ];

      animations.forEach(({ selector, options }) => {
          ScrollReveal().reveal(selector, options);
      });
  } else {
      console.error("ScrollReveal library is not loaded.");
  }

  // Swiper Slider Initialization (if needed)
  if (typeof Swiper === "function") {
      const swiper = new Swiper(".swiper", {
          loop: true,
          effect: "coverflow",
          grabCursor: true,
          centeredSlides: true,
          slidesPerView: "auto",
          coverflowEffect: {
              rotate: 0,
              depth: 500,
              modifier: 1,
              scale: 0.75,
              slideShadows: false,
              stretch: -100,
          },
          on: {
              slideChangeTransitionStart: () => {
                  // Add any specific functionality on slide change
              },
          },
      });
  } else {
      console.error("Swiper library is not loaded.");
  }

  // Banner Image Duplication for Infinite Scrolling (if applicable)
  const banner = document.querySelector(".banner__wrapper");
  if (banner && !banner.classList.contains("cloned")) {
      const bannerContent = Array.from(banner.children);
      bannerContent.forEach((item) => {
          const duplicateNode = item.cloneNode(true);
          duplicateNode.setAttribute("aria-hidden", "true");
          banner.appendChild(duplicateNode);
      });
      banner.classList.add("cloned");
  }

  // Additional Event Listeners or Functionalities can be added here
});

/*faq*/
// main.js

document.addEventListener("DOMContentLoaded", () => {
    // Navigation Menu Toggle
    const menuBtn = document.getElementById("menu-btn");
    const navLinks = document.getElementById("nav-links");
    const menuBtnIcon = menuBtn.querySelector("i");

    menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
        menuBtn.setAttribute("aria-expanded", isOpen);
    });

    menuBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            menuBtn.click();
        }
    });

    navLinks.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
            navLinks.classList.remove("open");
            menuBtnIcon.setAttribute("class", "ri-menu-line");
            menuBtn.setAttribute("aria-expanded", "false");
        }
    });

    // FAQ Toggle Functionality
    const faqItems = document.querySelectorAll(".faq__item");

    faqItems.forEach((item) => {
        const question = item.querySelector(".faq__question");

        question.addEventListener("click", () => {
            // Toggle the 'active' class on the clicked FAQ item
            const isActive = item.classList.contains("active");

            // Close all FAQ items
            faqItems.forEach((faq) => {
                faq.classList.remove("active");
            });

            // If the clicked item was not active, activate it
            if (!isActive) {
                item.classList.add("active");
            }
        });

        // Allow toggling via keyboard
        question.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                question.click();
            }
        });
    });

    // Additional existing JS functionalities can go here
});


/*secu*/
document.addEventListener("DOMContentLoaded", () => {
    // Navigation Menu Toggle
    const menuBtn = document.getElementById("menu-btn");
    const navLinks = document.getElementById("nav-links");
    const menuBtnIcon = menuBtn.querySelector("i");

    menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
        menuBtn.setAttribute("aria-expanded", isOpen);
    });

    menuBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            menuBtn.click();
        }
    });

    navLinks.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
            navLinks.classList.remove("open");
            menuBtnIcon.setAttribute("class", "ri-menu-line");
            menuBtn.setAttribute("aria-expanded", "false");
        }
    });

    // Resources Dropdown Toggle for Mobile
    const resourcesDropdown = document.querySelector(".nav__links .dropdown");
    const dropbtn = resourcesDropdown.querySelector(".dropbtn");

    dropbtn.addEventListener("click", (e) => {
        // Prevent default link behavior
        e.preventDefault();
        resourcesDropdown.classList.toggle("open");
    });

    dropbtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            resourcesDropdown.classList.toggle("open");
        }
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", (e) => {
        if (!resourcesDropdown.contains(e.target) && !dropbtn.contains(e.target)) {
            resourcesDropdown.classList.remove("open");
        }
    });

    // Security Feature Toggle Function
    window.toggleFeature = function(element) {
        const header = element;
        const content = header.nextElementSibling;
        const isExpanded = header.getAttribute("aria-expanded") === "true";

        // Collapse all features
        document.querySelectorAll(".feature__header").forEach((header) => {
            header.setAttribute("aria-expanded", "false");
            header.nextElementSibling.hidden = true;
        });

        // Toggle current feature
        if (!isExpanded) {
            header.setAttribute("aria-expanded", "true");
            content.hidden = false;
        } else {
            header.setAttribute("aria-expanded", "false");
            content.hidden = true;
        }
    };

    // Accessibility: Allow toggling feature with keyboard
    document.querySelectorAll(".feature__header").forEach((header) => {
        header.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleFeature(header);
            }
        });
    });

    // ScrollReveal Animations
    if (typeof ScrollReveal === "function") {
        const scrollRevealOption = {
            origin: "bottom",
            distance: "50px",
            duration: 1000,
            reset: false, // Elements reveal only once
        };

        const animations = [
            { selector: ".header__container h1", options: { ...scrollRevealOption } },
            { selector: ".header__container p", options: { ...scrollRevealOption, delay: 200 } },
            { selector: ".security__container", options: { ...scrollRevealOption, delay: 300 } },
            { selector: ".feature__card", options: { ...scrollRevealOption, interval: 200 } },
            { selector: ".footer__container", options: { ...scrollRevealOption, origin: "top" } },
        ];

        animations.forEach(({ selector, options }) => {
            ScrollReveal().reveal(selector, options);
        });
    } else {
        console.error("ScrollReveal library is not loaded.");
    }

    // Swiper Slider Initialization (if needed)
    if (typeof Swiper === "function") {
        const swiper = new Swiper(".swiper", {
            loop: true,
            effect: "coverflow",
            grabCursor: true,
            centeredSlides: true,
            slidesPerView: "auto",
            coverflowEffect: {
                rotate: 0,
                depth: 500,
                modifier: 1,
                scale: 0.75,
                slideShadows: false,
                stretch: -100,
            },
            on: {
                slideChangeTransitionStart: () => {
                    // Add any specific functionality on slide change
                },
            },
        });
    } else {
        console.error("Swiper library is not loaded.");
    }

    // Banner Image Duplication for Infinite Scrolling (if applicable)
    const banner = document.querySelector(".banner__wrapper");
    if (banner && !banner.classList.contains("cloned")) {
        const bannerContent = Array.from(banner.children);
        bannerContent.forEach((item) => {
            const duplicateNode = item.cloneNode(true);
            duplicateNode.setAttribute("aria-hidden", "true");
            banner.appendChild(duplicateNode);
        });
        banner.classList.add("cloned");
    }

    // Additional Event Listeners or Functionalities can be added here
});

/*demo*/

document.getElementById('demoButton').addEventListener('click', function() {
    alert('Thank you for your interest! We will contact you shortly to schedule a live demo.');
});

/*carrer*/

document.addEventListener("DOMContentLoaded", () => {
    // Navigation Menu Toggle
    const menuBtn = document.getElementById("menu-btn");
    const navLinks = document.getElementById("nav-links");
    const menuBtnIcon = menuBtn.querySelector("i");

    menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
        menuBtn.setAttribute("aria-expanded", isOpen);
    });

    menuBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            menuBtn.click();
        }
    });

    navLinks.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
            navLinks.classList.remove("open");
            menuBtnIcon.setAttribute("class", "ri-menu-line");
            menuBtn.setAttribute("aria-expanded", "false");
        }
    });

    // Resources Dropdown Toggle for Mobile
    const resourcesDropdown = document.querySelector(".nav__links .dropdown");
    const dropbtn = resourcesDropdown.querySelector(".dropbtn");

    dropbtn.addEventListener("click", (e) => {
        // Prevent default link behavior
        e.preventDefault();
        resourcesDropdown.classList.toggle("open");
    });

    dropbtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            resourcesDropdown.classList.toggle("open");
        }
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", (e) => {
        if (!resourcesDropdown.contains(e.target) && !dropbtn.contains(e.target)) {
            resourcesDropdown.classList.remove("open");
        }
    });

    // Job Details Accordion Functionality
    const applyButtons = document.querySelectorAll(".apply-btn");

    applyButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const details = button.nextElementSibling;
            const isHidden = details.hidden;

            // Close all open job details
            document.querySelectorAll(".job__details").forEach((detail) => {
                detail.hidden = true;
            });

            // Toggle current job details
            details.hidden = !isHidden;
        });

        button.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                button.click();
            }
        });
    });

    // Form Validation
    const applicationForm = document.getElementById("application-form");

    applicationForm.addEventListener("submit", (e) => {
        e.preventDefault();

        // Clear previous error messages
        document.querySelectorAll(".error-message").forEach((span) => {
            span.textContent = "";
        });

        let isValid = true;

        // Full Name Validation
        const fullName = document.getElementById("full-name");
        if (fullName.value.trim() === "") {
            isValid = false;
            document.getElementById("error-full-name").textContent = "Full Name is required.";
        }

        // Email Validation
        const email = document.getElementById("email");
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === "") {
            isValid = false;
            document.getElementById("error-email").textContent = "Email Address is required.";
        } else if (!emailPattern.test(email.value.trim())) {
            isValid = false;
            document.getElementById("error-email").textContent = "Please enter a valid email address.";
        }

        // Position Validation
        const position = document.getElementById("position");
        if (position.value === "") {
            isValid = false;
            document.getElementById("error-position").textContent = "Please select a position.";
        }

        // Resume Validation
        const resume = document.getElementById("resume");
        if (resume.files.length === 0) {
            isValid = false;
            document.getElementById("error-resume").textContent = "Please upload your resume.";
        } else {
            const file = resume.files[0];
            const allowedTypes = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
            if (!allowedTypes.includes(file.type)) {
                isValid = false;
                document.getElementById("error-resume").textContent = "Only PDF, DOC, and DOCX files are allowed.";
            }
        }

        if (isValid) {
            // Form is valid, proceed with submission (e.g., send data to server)
            // For demonstration, we'll just reset the form and show a success message
            applicationForm.reset();
            alert("Your application has been submitted successfully!");
        }
    });

    // ScrollReveal Animations
    if (typeof ScrollReveal === "function") {
        const scrollRevealOption = {
            origin: "bottom",
            distance: "50px",
            duration: 1000,
            reset: false, // Elements reveal only once
        };

        const animations = [
            { selector: ".header__container h1", options: { ...scrollRevealOption } },
            { selector: ".career__intro", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".openings__container", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".opening__card", options: { ...scrollRevealOption, interval: 200 } },
            { selector: ".application__container", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".application__form", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".footer__container", options: { ...scrollRevealOption, origin: "top" } },
        ];

        animations.forEach(({ selector, options }) => {
            ScrollReveal().reveal(selector, options);
        });
    } else {
        console.error("ScrollReveal library is not loaded.");
    }

    // Swiper Slider Initialization (if needed)
    if (typeof Swiper === "function") {
        const swiper = new Swiper(".swiper", {
            loop: true,
            effect: "coverflow",
            grabCursor: true,
            centeredSlides: true,
            slidesPerView: "auto",
            coverflowEffect: {
                rotate: 0,
                depth: 500,
                modifier: 1,
                scale: 0.75,
                slideShadows: false,
                stretch: -100,
            },
            on: {
                slideChangeTransitionStart: () => {
                    // Add any specific functionality on slide change
                },
            },
        });
    } else {
        console.error("Swiper library is not loaded.");
    }

    // Banner Image Duplication for Infinite Scrolling (if applicable)
    const banner = document.querySelector(".banner__wrapper");
    if (banner && !banner.classList.contains("cloned")) {
        const bannerContent = Array.from(banner.children);
        bannerContent.forEach((item) => {
            const duplicateNode = item.cloneNode(true);
            duplicateNode.setAttribute("aria-hidden", "true");
            banner.appendChild(duplicateNode);
        });
        banner.classList.add("cloned");
    }

    // Additional Event Listeners or Functionalities can be added here
});


/*about us*/
document.addEventListener("DOMContentLoaded", () => {
    // Navigation Menu Toggle
    const menuBtn = document.getElementById("menu-btn");
    const navLinks = document.getElementById("nav-links");
    const menuBtnIcon = menuBtn.querySelector("i");

    menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
        menuBtn.setAttribute("aria-expanded", isOpen);
    });

    menuBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            menuBtn.click();
        }
    });

    navLinks.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
            navLinks.classList.remove("open");
            menuBtnIcon.setAttribute("class", "ri-menu-line");
            menuBtn.setAttribute("aria-expanded", "false");
        }
    });

    // Resources Dropdown Toggle for Mobile
    const resourcesDropdown = document.querySelector(".nav__links .dropdown");
    const dropbtn = resourcesDropdown.querySelector(".dropbtn");

    dropbtn.addEventListener("click", (e) => {
        // Prevent default link behavior
        e.preventDefault();
        resourcesDropdown.classList.toggle("open");
    });

    dropbtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            resourcesDropdown.classList.toggle("open");
        }
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", (e) => {
        if (!resourcesDropdown.contains(e.target) && !dropbtn.contains(e.target)) {
            resourcesDropdown.classList.remove("open");
        }
    });

    // ScrollReveal Animations
    if (typeof ScrollReveal === "function") {
        const scrollRevealOption = {
            origin: "bottom",
            distance: "50px",
            duration: 1000,
            reset: false, // Elements reveal only once
        };

        const animations = [
            { selector: ".header__container h1", options: { ...scrollRevealOption } },
            { selector: ".mission__container", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".values__container", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".value__card", options: { ...scrollRevealOption, interval: 200 } },
            { selector: ".team__container", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".team__member", options: { ...scrollRevealOption, interval: 200 } },
            { selector: ".story__container", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".footer__container", options: { ...scrollRevealOption, origin: "top" } },
        ];

        animations.forEach(({ selector, options }) => {
            ScrollReveal().reveal(selector, options);
        });
    } else {
        console.error("ScrollReveal library is not loaded.");
    }

    // Swiper Slider Initialization (if needed)
    if (typeof Swiper === "function") {
        const swiper = new Swiper(".swiper", {
            loop: true,
            effect: "coverflow",
            grabCursor: true,
            centeredSlides: true,
            slidesPerView: "auto",
            coverflowEffect: {
                rotate: 0,
                depth: 500,
                modifier: 1,
                scale: 0.75,
                slideShadows: false,
                stretch: -100,
            },
            on: {
                slideChangeTransitionStart: () => {
                    // Add any specific functionality on slide change
                },
            },
        });
    } else {
        console.error("Swiper library is not loaded.");
    }

    // Banner Image Duplication for Infinite Scrolling (if applicable)
    const banner = document.querySelector(".banner__wrapper");
    if (banner && !banner.classList.contains("cloned")) {
        const bannerContent = Array.from(banner.children);
        bannerContent.forEach((item) => {
            const duplicateNode = item.cloneNode(true);
            duplicateNode.setAttribute("aria-hidden", "true");
            banner.appendChild(duplicateNode);
        });
        banner.classList.add("cloned");
    }

    // Additional Event Listeners or Functionalities can be added here
});

/*comm*/
document.addEventListener("DOMContentLoaded", () => {
    // Navigation Menu Toggle
    const menuBtn = document.getElementById("menu-btn");
    const navLinks = document.getElementById("nav-links");
    const menuBtnIcon = menuBtn.querySelector("i");

    menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
        menuBtn.setAttribute("aria-expanded", isOpen);
    });

    menuBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            menuBtn.click();
        }
    });

    navLinks.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
            navLinks.classList.remove("open");
            menuBtnIcon.setAttribute("class", "ri-menu-line");
            menuBtn.setAttribute("aria-expanded", "false");
        }
    });

    // Resources Dropdown Toggle for Mobile
    const resourcesDropdown = document.querySelector(".nav__links .dropdown");
    const dropbtn = resourcesDropdown.querySelector(".dropbtn");

    dropbtn.addEventListener("click", (e) => {
        // Prevent default link behavior
        e.preventDefault();
        resourcesDropdown.classList.toggle("open");
    });

    dropbtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            resourcesDropdown.classList.toggle("open");
        }
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", (e) => {
        if (!resourcesDropdown.contains(e.target) && !dropbtn.contains(e.target)) {
            resourcesDropdown.classList.remove("open");
        }
    });

    // FAQ Accordion Functionality
    const faqQuestions = document.querySelectorAll(".faq__question");

    faqQuestions.forEach((question) => {
        question.addEventListener("click", () => {
            const isExpanded = question.getAttribute("aria-expanded") === "true";
            // Collapse all FAQs
            faqQuestions.forEach((q) => {
                q.setAttribute("aria-expanded", "false");
                q.nextElementSibling.hidden = true;
            });
            // Toggle current FAQ
            if (!isExpanded) {
                question.setAttribute("aria-expanded", "true");
                question.nextElementSibling.hidden = false;
            }
        });

        question.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                question.click();
            }
        });
    });

    // ScrollReveal Animations
    if (typeof ScrollReveal === "function") {
        const scrollRevealOption = {
            origin: "bottom",
            distance: "50px",
            duration: 1000,
            reset: false, // Elements reveal only once
        };

        const animations = [
            { selector: ".header__container h1", options: { ...scrollRevealOption } },
            { selector: ".header__container form", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".header__container img", options: { ...scrollRevealOption, delay: 1000 } },
            { selector: ".nav__links .dropdown", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".community__intro", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".faq__container", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".faq__item", options: { ...scrollRevealOption, interval: 200 } },
            { selector: ".support__container", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".support__option", options: { ...scrollRevealOption, interval: 200 } },
            { selector: ".community__forum", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".footer__container", options: { ...scrollRevealOption, origin: "top" } },
        ];

        animations.forEach(({ selector, options }) => {
            ScrollReveal().reveal(selector, options);
        });
    } else {
        console.error("ScrollReveal library is not loaded.");
    }

    // Swiper Slider Initialization (if needed)
    if (typeof Swiper === "function") {
        const swiper = new Swiper(".swiper", {
            loop: true,
            effect: "coverflow",
            grabCursor: true,
            centeredSlides: true,
            slidesPerView: "auto",
            coverflowEffect: {
                rotate: 0,
                depth: 500,
                modifier: 1,
                scale: 0.75,
                slideShadows: false,
                stretch: -100,
            },
            on: {
                slideChangeTransitionStart: () => {
                    // Add any specific functionality on slide change
                },
            },
        });
    } else {
        console.error("Swiper library is not loaded.");
    }

    // Banner Image Duplication for Infinite Scrolling (if applicable)
    const banner = document.querySelector(".banner__wrapper");
    if (banner && !banner.classList.contains("cloned")) {
        const bannerContent = Array.from(banner.children);
        bannerContent.forEach((item) => {
            const duplicateNode = item.cloneNode(true);
            duplicateNode.setAttribute("aria-hidden", "true");
            banner.appendChild(duplicateNode);
        });
        banner.classList.add("cloned");
    }

    // Additional Event Listeners or Functionalities can be added here
});

/*release*/
document.addEventListener("DOMContentLoaded", () => {
    // Navigation Menu Toggle
    const menuBtn = document.getElementById("menu-btn");
    const navLinks = document.getElementById("nav-links");
    const menuBtnIcon = menuBtn.querySelector("i");

    menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
        menuBtn.setAttribute("aria-expanded", isOpen);
    });

    menuBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            menuBtn.click();
        }
    });

    navLinks.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
            navLinks.classList.remove("open");
            menuBtnIcon.setAttribute("class", "ri-menu-line");
            menuBtn.setAttribute("aria-expanded", "false");
        }
    });

    // Resources Dropdown Toggle for Mobile
    const resourcesDropdown = document.querySelector(".nav__links .dropdown");
    const dropbtn = resourcesDropdown.querySelector(".dropbtn");

    dropbtn.addEventListener("click", (e) => {
        // Prevent default link behavior
        e.preventDefault();
        resourcesDropdown.classList.toggle("open");
    });

    dropbtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            resourcesDropdown.classList.toggle("open");
        }
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", (e) => {
        if (!resourcesDropdown.contains(e.target) && !dropbtn.contains(e.target)) {
            resourcesDropdown.classList.remove("open");
        }
    });

    // ScrollReveal Animations
    if (typeof ScrollReveal === "function") {
        const scrollRevealOption = {
            origin: "bottom",
            distance: "50px",
            duration: 1000,
            reset: false, // Elements reveal only once
        };

        const animations = [
            { selector: ".header__container h1", options: { ...scrollRevealOption } },
            { selector: ".header__container form", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".header__container img", options: { ...scrollRevealOption, delay: 1000 } },
            { selector: ".range__card", options: { duration: 1000, interval: 500 } },
            { selector: ".location__image img", options: { ...scrollRevealOption, origin: "right" } },
            { selector: ".location__content .section__header", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".location__content p", options: { ...scrollRevealOption, delay: 1000 } },
            { selector: ".location__content .location__btn", options: { ...scrollRevealOption, delay: 1500 } },
            { selector: ".installation__container", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".installation__step", options: { ...scrollRevealOption, interval: 300 } },
            { selector: ".release__note", options: { ...scrollRevealOption, interval: 300 } },
            { selector: ".footer__container", options: { ...scrollRevealOption, origin: "top" } },
        ];

        animations.forEach(({ selector, options }) => {
            ScrollReveal().reveal(selector, options);
        });
    } else {
        console.error("ScrollReveal library is not loaded.");
    }

    // Swiper Slider Initialization (if needed)
    if (typeof Swiper === "function") {
        const swiper = new Swiper(".swiper", {
            loop: true,
            effect: "coverflow",
            grabCursor: true,
            centeredSlides: true,
            slidesPerView: "auto",
            coverflowEffect: {
                rotate: 0,
                depth: 500,
                modifier: 1,
                scale: 0.75,
                slideShadows: false,
                stretch: -100,
            },
            on: {
                slideChangeTransitionStart: () => {
                    // Add any specific functionality on slide change
                },
            },
        });
    } else {
        console.error("Swiper library is not loaded.");
    }

    // Banner Image Duplication for Infinite Scrolling (if applicable)
    const banner = document.querySelector(".banner__wrapper");
    if (banner && !banner.classList.contains("cloned")) {
        const bannerContent = Array.from(banner.children);
        bannerContent.forEach((item) => {
            const duplicateNode = item.cloneNode(true);
            duplicateNode.setAttribute("aria-hidden", "true");
            banner.appendChild(duplicateNode);
        });
        banner.classList.add("cloned");
    }

    // Additional Event Listeners or Functionalities can be added here
});

/*install*/
document.addEventListener("DOMContentLoaded", () => {
    // Navigation Menu Toggle
    const menuBtn = document.getElementById("menu-btn");
    const navLinks = document.getElementById("nav-links");
    const menuBtnIcon = menuBtn.querySelector("i");

    menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
        menuBtn.setAttribute("aria-expanded", isOpen);
    });

    menuBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            menuBtn.click();
        }
    });

    navLinks.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
            navLinks.classList.remove("open");
            menuBtnIcon.setAttribute("class", "ri-menu-line");
            menuBtn.setAttribute("aria-expanded", "false");
        }
    });

    // Resources Dropdown Toggle for Mobile
    const resourcesDropdown = document.querySelector(".nav__links .dropdown");
    const dropbtn = resourcesDropdown.querySelector(".dropbtn");

    dropbtn.addEventListener("click", (e) => {
        // Prevent default link behavior
        e.preventDefault();
        resourcesDropdown.classList.toggle("open");
    });

    dropbtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            resourcesDropdown.classList.toggle("open");
        }
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", (e) => {
        if (!resourcesDropdown.contains(e.target) && !dropbtn.contains(e.target)) {
            resourcesDropdown.classList.remove("open");
        }
    });

    // ScrollReveal Animations
    if (typeof ScrollReveal === "function") {
        const scrollRevealOption = {
            origin: "bottom",
            distance: "50px",
            duration: 1000,
            reset: false, // Elements reveal only once
        };

        const animations = [
            { selector: ".header__container h1", options: { ...scrollRevealOption } },
            { selector: ".header__container form", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".header__container img", options: { ...scrollRevealOption, delay: 1000 } },
            { selector: ".range__card", options: { duration: 1000, interval: 500 } },
            { selector: ".location__image img", options: { ...scrollRevealOption, origin: "right" } },
            { selector: ".location__content .section__header", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".location__content p", options: { ...scrollRevealOption, delay: 1000 } },
            { selector: ".location__content .location__btn", options: { ...scrollRevealOption, delay: 1500 } },
            { selector: ".installation__container", options: { ...scrollRevealOption, delay: 500 } },
            { selector: ".installation__step", options: { ...scrollRevealOption, interval: 300 } },
            { selector: ".footer__container", options: { ...scrollRevealOption, origin: "top" } },
        ];

        animations.forEach(({ selector, options }) => {
            ScrollReveal().reveal(selector, options);
        });
    } else {
        console.error("ScrollReveal library is not loaded.");
    }

    // Swiper Slider Initialization (if needed)
    if (typeof Swiper === "function") {
        const swiper = new Swiper(".swiper", {
            loop: true,
            effect: "coverflow",
            grabCursor: true,
            centeredSlides: true,
            slidesPerView: "auto",
            coverflowEffect: {
                rotate: 0,
                depth: 500,
                modifier: 1,
                scale: 0.75,
                slideShadows: false,
                stretch: -100,
            },
            on: {
                slideChangeTransitionStart: () => {
                    // Add any specific functionality on slide change
                },
            },
        });
    } else {
        console.error("Swiper library is not loaded.");
    }

    // Banner Image Duplication for Infinite Scrolling (if applicable)
    const banner = document.querySelector(".banner__wrapper");
    if (banner && !banner.classList.contains("cloned")) {
        const bannerContent = Array.from(banner.children);
        bannerContent.forEach((item) => {
            const duplicateNode = item.cloneNode(true);
            duplicateNode.setAttribute("aria-hidden", "true");
            banner.appendChild(duplicateNode);
        });
        banner.classList.add("cloned");
    }
});

/*press*/
// press.js

document.addEventListener("DOMContentLoaded", () => {
    // Optional: Accordion Functionality for Press Releases
    const pressReleaseCards = document.querySelectorAll(".press__release__card .btn");

    pressReleaseCards.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const url = btn.getAttribute("href");
            window.open(url, '_blank');
        });

        // Enable keyboard accessibility
        btn.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                btn.click();
            }
        });
    });

    // ScrollReveal Animations for Press Page
    if (typeof ScrollReveal === "function") {
        ScrollReveal().reveal(".press__releases", {
            origin: "left",
            distance: "50px",
            duration: 1000,
            reset: false,
            delay: 200
        });

        ScrollReveal().reveal(".media__coverage", {
            origin: "right",
            distance: "50px",
            duration: 1000,
            reset: false,
            delay: 400
        });

        ScrollReveal().reveal(".media__kit", {
            origin: "bottom",
            distance: "50px",
            duration: 1000,
            reset: false,
            delay: 600
        });

        ScrollReveal().reveal(".press__contact", {
            origin: "top",
            distance: "50px",
            duration: 1000,
            reset: false,
            delay: 800
        });
    }
});
