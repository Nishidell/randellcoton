document.addEventListener('DOMContentLoaded', () => {
    const floatingClockToggle = document.getElementById('floating-clock-toggle');
    const floatingClockLabel = document.getElementById('floating-clock-label');
    const projectsHeading = document.getElementById('projects-heading');
    const projectsSubtitle = document.getElementById('projects-subtitle');
    const modeCards = document.querySelectorAll('[data-mode]');

    let currentMode = 'web';

    const applyMode = (mode) => {
        currentMode = mode;
        const isDark = mode === 'cybersec';

        document.body.classList.toggle('theme-black', isDark);

        if (floatingClockLabel) {
            floatingClockLabel.textContent = isDark ? 'Cybersec' : 'Web Dev';
        }

        if (projectsHeading) {
            projectsHeading.textContent = isDark
                ? 'Cybersecurity & Data Case Studies'
                : 'Academic Projects that I Develop';
        }

        if (projectsSubtitle) {
            projectsSubtitle.textContent = isDark
                ? 'Example blue-team investigations, log analysis, and security labs.'
                : 'A collection of projects that I provide contribution as a developer.';
        }

        modeCards.forEach(card => {
            const matches = card.getAttribute('data-mode') === mode;
            card.classList.toggle('hidden-magic', !matches);
        });
    };

    const toggleMode = () => {
        applyMode(currentMode === 'web' ? 'cybersec' : 'web');
    };

    if (floatingClockToggle) {
        floatingClockToggle.addEventListener('click', toggleMode);
    }

    applyMode('web');
});