// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// ===== Theme Toggle =====
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const currentTheme = localStorage.getItem('theme') || 'light';

// Set initial theme
if (currentTheme === 'dark') {
    body.setAttribute('data-theme', 'dark');
    if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentThemeAttr = body.getAttribute('data-theme');
        if (currentThemeAttr === 'dark') {
            body.setAttribute('data-theme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        } else {
            body.setAttribute('data-theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        }
    });
}

// ===== Mobile Menu Toggle =====
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });
}

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Active Navigation Link =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// ===== Scroll to Top Button =====
const scrollTopBtn = document.getElementById('scrollTop');

if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== Animate Skill Bars =====
const skillBars = document.querySelectorAll('.skill-progress');

function animateSkillBars() {
    skillBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    bar.style.width = progress + '%';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(bar);
    });
}

animateSkillBars();

// ===== Contact Form Submission =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nameEl = document.getElementById('name');
        const emailEl = document.getElementById('email');
        const messageEl = document.getElementById('message');

        const formData = {
            name: nameEl ? nameEl.value.trim() : '',
            email: emailEl ? emailEl.value.trim() : '',
            message: messageEl ? messageEl.value.trim() : ''
        };

        // Validation
        if (!formData.name || !formData.email || !formData.message) {
            alert('Please fill in all fields!');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert('Please enter a valid email address!');
            return;
        }

        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn ? submitBtn.innerHTML : '';
        if (submitBtn) {
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
        }

        try {
            const response = await fetch('/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (data.success) {
                alert('Message sent successfully!');
                contactForm.reset();
            } else {
                alert(data.message || 'Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Network error. Please check your connection and try again.');
        } finally {
            if (submitBtn) {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        }
    });
}

// ===== Download Resume Button =====
const downloadResume = document.getElementById('downloadResume');

if (downloadResume) {
    downloadResume.addEventListener('click', (e) => {
        e.preventDefault();
        // Replace with actual resume URL or file path
        alert('Resume download feature - Add your resume file path here');
        // Example: window.open('/resume.pdf', '_blank');
    });
}

// ===== Navbar Background on Scroll =====
const navbar = document.getElementById('navbar');

if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });
}

// ===== Profile Image Upload =====
const profileImageInput = document.getElementById('profileImageInput');
const profileImage = document.getElementById('profileImage');
const uploadStatus = document.getElementById('uploadStatus');

// Load existing profile image on page load
async function loadProfileImage() {
    try {
        const response = await fetch('/profile-image');
        const data = await response.json();
        if (data.success && data.imageUrl && profileImage) {
            profileImage.src = data.imageUrl + '?t=' + Date.now(); // Cache busting
        }
    } catch (error) {
        console.error('Error loading profile image:', error);
    }
}

// Handle file selection
if (profileImageInput) {
    profileImageInput.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            showUploadStatus('Please select an image file!', 'error');
            return;
        }

        // Validate file size (5MB)
        if (file.size > 5 * 1024 * 1024) {
            showUploadStatus('Image size should be less than 5MB!', 'error');
            return;
        }

        // Show preview
        if (profileImage) {
            const reader = new FileReader();
            reader.onload = (e) => {
                profileImage.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }

        // Upload to server
        await uploadProfileImage(file);
    });
}

// Upload image to server
async function uploadProfileImage(file) {
    const formData = new FormData();
    formData.append('profileImage', file);

    showUploadStatus('Uploading...', 'loading');

    try {
        const response = await fetch('/upload-profile', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            showUploadStatus('Profile image uploaded successfully!', 'success');
            // Update image with new URL (cache busting)
            if (profileImage) profileImage.src = data.imageUrl + '?t=' + Date.now();
            
            // Clear status after 3 seconds
            setTimeout(() => {
                if (uploadStatus) {
                    uploadStatus.textContent = '';
                    uploadStatus.className = 'upload-status';
                }
            }, 3000);
        } else {
            showUploadStatus(data.message || 'Upload failed. Please try again.', 'error');
        }
    } catch (error) {
        console.error('Error uploading image:', error);
        showUploadStatus('Network error. Please check your connection.', 'error');
    }
}

// Show upload status message
function showUploadStatus(message, type) {
    if (!uploadStatus) return;
    uploadStatus.textContent = message;
    uploadStatus.className = `upload-status ${type}`;
}

// Load profile image on page load (only if profileImage element exists)
if (profileImage) loadProfileImage();

// ===== Parallax Effect for Home Section =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const homeContent = document.querySelector('.home-content');
    if (homeContent && scrolled < window.innerHeight) {
        homeContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        homeContent.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// ===== Typing Effect for Home Title (Optional Enhancement) =====
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Uncomment to enable typing effect
// const homeTitle = document.querySelector('.home-title');
// if (homeTitle) {
//     const titleText = homeTitle.textContent;
//     typeWriter(homeTitle, titleText, 100);
// }

