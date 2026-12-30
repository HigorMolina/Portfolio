const cards = document.querySelectorAll('.project-card, .stack-box, .about-card, .contact-box');

cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);       
    });
});

const copyBtn = document.getElementById('copy-email-btn');
const feedback = document.getElementById('copy-feedback');

if (copyBtn && feedback) {
    copyBtn.addEventListener('click', () => {
        const email = copyBtn.getAttribute("data-email");
        navigator.clipboard.writeText(email).then(() => {
            feedback.classList.add("show");
            setTimeout(() => {
                feedback.classList.remove("show");
            }, 2500);
        });
    });
}
