
document.addEventListener('DOMContentLoaded', function() {
    
    const links = document.querySelectorAll('a[href^="#"]');
    
    for (const link of links) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    
    const signupButtons = document.querySelectorAll('.btn-primary');
    const loginButtons = document.querySelectorAll('.btn-secondary');
    
    signupButtons.forEach(button => {
        if (button.textContent.includes('Sign Up') || button.textContent.includes('Join')) {
            button.addEventListener('click', function() {
                alert('Welcome to SkillHub! Sign up functionality coming soon.');
            });
        }
    });
    
    loginButtons.forEach(button => {
        if (button.textContent.includes('Login')) {
            button.addEventListener('click', function() {
                alert('Login functionality coming soon. For now, explore our marketplace!');
            });
        }
    });

    
    const serviceButtons = document.querySelectorAll('.service-card .btn');
    serviceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const serviceTitle = this.closest('.service-card').querySelector('h3').textContent;
            alert(`You selected: ${serviceTitle}\n\nThis service would open in a full marketplace view.`);
        });
    });

    console.log('SkillHub website loaded successfully!');
});