document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach((element) => observer.observe(element));

    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach((link) => {
        link.addEventListener('mouseenter', () => {
            link.style.transform = 'translateY(-2px)';
        });
        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateY(0)';
        });
    });

    const filterButtons = document.querySelectorAll('.filter-button');
    const orgCards = document.querySelectorAll('.org-card');

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const selected = button.dataset.filter;

            filterButtons.forEach((btn) => btn.classList.remove('active'));
            button.classList.add('active');

            orgCards.forEach((card) => {
                const category = card.dataset.category;
                const shouldShow = selected === 'all' || selected === category;
                card.classList.toggle('hidden', !shouldShow);
            });
        });
    });
});
