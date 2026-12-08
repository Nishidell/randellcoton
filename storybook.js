document.addEventListener('DOMContentLoaded', () => {
    const levelSteps = document.querySelectorAll('.level-step');

    levelSteps.forEach(step => {
        const nodeButton = step.querySelector('.level-node');
        const cardHeader = step.querySelector('.level-card-header');

        const toggleStep = () => {
            const isOpen = step.classList.toggle('is-open');
            nodeButton.setAttribute('aria-expanded', String(isOpen));
        };

        nodeButton.addEventListener('click', toggleStep);
        cardHeader.addEventListener('click', toggleStep);
    });
});