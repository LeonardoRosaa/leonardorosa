// Animação ao rolar para seções
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Navbar toggle para dispositivos móveis
const nav = document.querySelector('nav');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (nav && navToggle && navMenu) {
    const closeMenu = () => {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) closeMenu();
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) closeMenu();
    });
}

// Destacar link ativo na navbar ao rolar
window.addEventListener('scroll', () => {
    let current = "";
    const sections = document.querySelectorAll("section");
    
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute("id");
        }
    });

    document.querySelectorAll(".nav-center a").forEach((a) => {
        a.style.color = "var(--text-dim)";
        if (a.getAttribute("href").includes(current)) {
            a.style.color = "var(--text)";
        }
    });
});

// Formulário de contato
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Obter valores do formulário
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;

        const btn = document.querySelector('.submit-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = "<span>Enviando...</span>";
        btn.style.opacity = "0.7";
        btn.disabled = true;

        // Simular envio de mensagem
        setTimeout(() => {
            alert(`Obrigado! \n\nMensagem enviada com sucesso sobre: "${subject}"`);
            
            // Reiniciar formulário e botão
            contactForm.reset();
            btn.innerHTML = originalText;
            btn.style.opacity = "1";
            btn.disabled = false;
        }, 1500);
    });
}
