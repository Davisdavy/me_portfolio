/* ==========================================================================
   DEVELOPER PORTFOLIO - LOGIC & INTERACTIONS
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // Initialize functions
    initNavbarScroll();
    initMobileMenu();
    initHeroTyping();
    initSkillsTabs();
    initProjectsGrid();
    initContactForm();
    initScrollspy();
});

/* ==========================================================================
   SCROLL NAVBAR SCROLLED STATE
   ========================================================================== */
function initNavbarScroll() {
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scroll-scrolled");
        } else {
            navbar.classList.remove("scroll-scrolled");
        }
    });
}

/* ==========================================================================
   MOBILE MENU TOGGLE
   ========================================================================== */
function initMobileMenu() {
    const mobileToggle = document.getElementById("mobile-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    mobileToggle.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        const isOpen = navMenu.classList.contains("open");
        mobileToggle.querySelector("i").className = isOpen ? "fas fa-times" : "fas fa-bars";
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            mobileToggle.querySelector("i").className = "fas fa-bars";
        });
    });
}

/* ==========================================================================
   HERO TYPING EFFECT
   ========================================================================== */
function initHeroTyping() {
    const typedTextElement = document.getElementById("typed-text");
    if (!typedTextElement) return;

    const phrases = [
        "Digital Experiences.",
        "Mobile Applications.",
        "Modern Websites.",
        "Scalable Web Apps."
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typedTextElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Faster deleting
        } else {
            typedTextElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end of phrase
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // Short pause before next phrase
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

/* ==========================================================================
   SKILLS TABS RENDERER
   ========================================================================== */
function initSkillsTabs() {
    const tabBtns = document.querySelectorAll(".tab-btn");
    const paneContent = document.getElementById("skills-pane-content");
    
    if (!paneContent || !skills) return;

    // Render helper
    function renderSkills(category) {
        paneContent.innerHTML = "";
        
        const selectedSkills = skills[category] || [];
        selectedSkills.forEach(skill => {
            const badge = document.createElement("div");
            badge.className = "skill-badge";
            badge.innerHTML = `
                <i class="${skill.icon}"></i>
                <span>${skill.name}</span>
            `;
            paneContent.appendChild(badge);
        });
    }

    // Initial render
    renderSkills("mobile");

    // Event listener
    tabBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            tabBtns.forEach(b => {
                b.classList.remove("active");
                b.setAttribute("aria-selected", "false");
            });
            
            btn.classList.add("active");
            btn.setAttribute("aria-selected", "true");
            
            const category = btn.getAttribute("data-tab");
            
            // Pane fade animation
            paneContent.style.opacity = 0;
            paneContent.style.transform = "translateY(5px)";
            
            setTimeout(() => {
                renderSkills(category);
                paneContent.style.opacity = 1;
                paneContent.style.transform = "translateY(0)";
            }, 150);
        });
    });
}

/* ==========================================================================
   PORTFOLIO PROJECTS FILTER AND RENDER
   ========================================================================== */
function initProjectsGrid() {
    const grid = document.getElementById("portfolio-grid");
    const filterBtns = document.querySelectorAll(".filter-btn");

    if (!grid || !projects) return;

    // Render helper
    function renderProjects(categoryFilter = "all") {
        grid.innerHTML = "";
        
        const filteredProjects = categoryFilter === "all" 
            ? projects 
            : projects.filter(p => p.category === categoryFilter);

        if (filteredProjects.length === 0) {
            grid.innerHTML = `<div class="no-projects">No projects found in this category.</div>`;
            return;
        }

        filteredProjects.forEach(project => {
            const card = document.createElement("div");
            card.className = "project-card";
            
            // Format labels for presentation
            const catLabelMap = {
                mobile: "Mobile App",
                web: "Website",
                webapp: "Web App"
            };
            const label = catLabelMap[project.category] || project.category;

            const techBadges = project.technologies
                .map(tech => `<span class="tech-tag">${tech}</span>`)
                .join("");

            card.innerHTML = `
                <div class="project-img-wrapper">
                    <img src="${project.image}" alt="${project.title}">
                    <span class="project-category-tag">${label}</span>
                </div>
                <div class="project-info">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="project-tech-tags">
                        ${techBadges}
                    </div>
                    <div class="project-links">
                        <a href="${project.github}" class="project-link"><i class="fab fa-github"></i> Code</a>
                        <a href="${project.live}" class="project-link"><i class="fas fa-external-link-alt"></i> Live Demo</a>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // Initial render
    renderProjects("all");

    // Filter listeners
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const filterValue = btn.getAttribute("data-filter");
            
            // Grid animation
            grid.style.opacity = 0;
            grid.style.transform = "translateY(10px)";
            
            setTimeout(() => {
                renderProjects(filterValue);
                grid.style.opacity = 1;
                grid.style.transform = "translateY(0)";
            }, 200);
        });
    });
}

/* ==========================================================================
   CONTACT FORM SUBMISSION (SIMULATED)
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    
    if (!form || !feedback) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const submitBtn = form.querySelector(".btn-submit");
        const btnText = submitBtn.querySelector("span");
        const btnIcon = submitBtn.querySelector("i");
        
        // Disable and show loader state
        submitBtn.disabled = true;
        btnText.textContent = "Sending...";
        btnIcon.className = "fas fa-spinner fa-spin";
        feedback.style.display = "none";

        // Simulate API call
        setTimeout(() => {
            // Reset button
            submitBtn.disabled = false;
            btnText.textContent = "Send Message";
            btnIcon.className = "fas fa-paper-plane";
            
            // Show success message
            feedback.className = "form-feedback success";
            feedback.textContent = "Thank you! Your message has been sent successfully. I will get back to you shortly.";
            
            // Clear inputs
            form.reset();
        }, 1500);
    });
}

/* ==========================================================================
   SCROLLSPY ACTIVE NAV LINK
   ========================================================================== */
function initScrollspy() {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        let current = "";
        const scrollPosition = window.pageYOffset + 150; // Offset for navbar header

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            const href = link.getAttribute("href").substring(1);
            if (href === current) {
                link.classList.add("active");
            }
        });
    });
}
