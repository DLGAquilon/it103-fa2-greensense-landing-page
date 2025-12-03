const scrollLinks = document.querySelectorAll('.nav-link[href^="#"]') //regex for scroll

scrollLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if(targetElement){
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

const infoBlocks = document.querySelectorAll('.info-visual-section .info-block');
    infoBlocks.forEach(block => {
        observer.observe(block);
});