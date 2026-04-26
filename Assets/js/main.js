const navMenu = document.getElementById('nav-menu'),
navToggle = document.getElementById('nav-toggle'),
navClose = document.getElementById('nav-close');

if(navToggle) {
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu');
    })
}

if(navClose) {
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu');
    })
}

const navLink = document.querySelectorAll('.nav-link')

const linkAction = () => {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.remove('show-menu');
};

navLink.forEach((n) => n.addEventListener('click', linkAction));

const scrollHeader = () => {
    const header = document.getElementById('header');
    window.scrollY >= 20 
    ? header.classList.add('scroll-header') 
    : header.classList.remove('scroll-header');
}

window.addEventListener('scroll', scrollHeader);

const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
    const scrollY = window.pageYOffset;
    sections.forEach((current) => {
        const sectionHeight = current.offsetHeight,
        sectionTop = current.offsetTop - 58,
        sectionId = current.getAttribute('id'),
        sectionsClass = document.querySelector('.nav-menu a[href*=' + sectionId + ']');
        if(sectionsClass) { 
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                sectionsClass.classList.add('active-link');
            } else {
                sectionsClass.classList.remove('active-link');
            }
        }
    })
};

window.addEventListener('scroll', scrollActive);

window.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('theme-toggle');

    function applyTheme(theme) {
        if(theme === 'light') {
            document.body.classList.add('light-theme');
            toggleBtn.classList.remove('ri-sun-fill');
            toggleBtn.classList.add('ri-moon-fill');
        } else {
            document.body.classList.remove('light-theme');
            toggleBtn.classList.add('ri-sun-fill');
            toggleBtn.classList.remove('ri-moon-fill');
        }
        localStorage.setItem('theme', theme);
    }

    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);

    toggleBtn.addEventListener('click', () => {
        const isLight = document.body.classList.contains('light-theme');
        applyTheme(isLight ? 'dark' : 'light');
    })
})

if(document.querySelector('.blog-container')) {
    var mixer = mixitup('.blog-container', {
        selectors: { target: '.mix' },
        animation: { duration: 300, effects: 'fade scale' },
        load: { filter: 'all' }
    });

    const linkBlog = document.querySelectorAll('.blog-item');
    function activeBlog() {
        linkBlog.forEach((a) => a.classList.remove('active-blog'));
        this.classList.add('active-blog');
        mixer.filter(this.getAttribute('data-filter'));
    }
    linkBlog.forEach((a) => a.addEventListener('click', activeBlog));
}

if(typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.text-gradient').forEach((span) => {
        gsap.to(span, {
            backgroundSize: '100% 100%',
            ease: 'none',
            scrollTrigger: {
                trigger: span,
                start: 'top bottom',
                end: 'top center',
                scrub: true,
            },
        });
    });
}

const contactForm = document.getElementById('contact-form');

if(contactForm) {
    const contactName = document.getElementById('contact-name'),
        contactEmail = document.getElementById('contact-email'),
        contactSubject = document.getElementById('contact-subject'),
        contactMessage = document.getElementById('contact-message'),
        message = document.getElementById('message');

    const sendEmail = (e) => {
        e.preventDefault();
        if(contactName.value === '' || contactEmail.value === '' || contactSubject.value === '' || contactMessage.value === '') {
            message.textContent = 'Write all the input fields';
            setTimeout(() => { message.textContent = '' }, 3000);
        } else {
            emailjs.sendForm('service_fd8fn5n', 'template_oxde387', '#contact-form', 'tKwBAsa19OyxCCThA')
            .then(() => {
                message.textContent = 'Message Sent';
                setTimeout(() => { message.textContent = '' }, 5000);
            }, (error) => {
                alert('Failed to send the message, please try again later', error);
            });
            contactName.value = '';
            contactEmail.value = '';
            contactSubject.value = '';
            contactMessage.value = '';
        }
    };

    contactForm.addEventListener('submit', sendEmail);
}

if(typeof ScrollReveal !== 'undefined') {
    const sr = ScrollReveal({
        origin: 'top',
        distance: '60px',
        duration: 2500,
        delay: 400,
    });
    sr.reveal('.home-data');
    sr.reveal('.home-img-wrapper', {delay: 500});
    sr.reveal('.home-social', {delay: 600});
    sr.reveal('.services-card, .portfolio-card', {interval: 100});
    sr.reveal('.skills-editor, .resume-left, .contact-group', {origin: 'left'});
    sr.reveal('.skills-other, .resume-right, .contact-form', {origin: 'right'});
    sr.reveal('.blogs section, .article-card', {interval: 100});
sr.reveal('.contact-container', {origin: 'bottom'});
}