// GSAP animations
gsap.from(".hero h1", { duration: 1, y: -50, opacity: 0 });
gsap.from(".hero p", { duration: 1, y: -30, opacity: 0, delay: 0.3 });
gsap.from(".hero img", { duration: 1.2, y: 50, opacity: 0, delay: 0.6 });

// Parallax effect
window.addEventListener('scroll', function() {
    document.querySelectorAll('.parallax').forEach(img => {
        let speed = 0.3;
        let offset = window.scrollY * speed;
        img.style.transform = `translateY(${offset}px)`;
    });
});

// Dark mode toggle
document.querySelector('.toggle-dark').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Scroll reveal effect
function revealElements() {
    let reveals = document.querySelectorAll('.reveal');
    for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = reveals[i].getBoundingClientRect().top;
        let elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
}
window.addEventListener('scroll', revealElements);
revealElements();