document.addEventListener('DOMContentLoaded', () => {
    
    // --- Typing Animation Logic ---
    const textToType = "Welcome to my magical corner of the internet.";
    const typingElement = document.getElementById('typing-text');
    let charIndex = 0;

    function typeWriter() {
        // If there are still letters left to type...
        if (charIndex < textToType.length) {
            typingElement.innerHTML += textToType.charAt(charIndex);
            charIndex++;
            // Wait 50 milliseconds, then type the next letter!
            setTimeout(typeWriter, 50); 
        }
    }

    // Start
    typeWriter();

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');

    // logic for naviagation bar background change on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
           
            navbar.classList.add('scrolled');
        } else {
          
            navbar.classList.remove('scrolled');
        }
    });

    // --- Certificate Preview Modal ---
    const certModal = document.getElementById('cert-modal');
    const certModalClose = document.getElementById('cert-modal-close');
    const certModalImg = document.getElementById('cert-modal-img');
    const certModalPdf = document.getElementById('cert-modal-pdf');
    const certModalEmpty = document.getElementById('cert-modal-empty');
    const certModalTitle = document.getElementById('cert-modal-title');
    const certModalMeta = document.getElementById('cert-modal-meta');
    const certModalOpen = document.getElementById('cert-modal-open');
    const certTriggers = document.querySelectorAll('.cert-preview-thumb, .cert-preview-btn');

    const openCertModal = (card) => {
        if (!certModal || !card) return;
        const title = card.getAttribute('data-cert-title') || 'Certificate';
        const issuer = card.getAttribute('data-cert-issuer') || '';
        const date = card.getAttribute('data-cert-date') || '';
        const fileSrc = card.getAttribute('data-cert-img') || '';

        certModalTitle.textContent = title;
        certModalMeta.textContent = [issuer, date].filter(Boolean).join(' • ');

        certModalImg.hidden = true;
        certModalImg.removeAttribute('src');
        if (certModalPdf) {
            certModalPdf.hidden = true;
            certModalPdf.removeAttribute('src');
        }
        if (certModalOpen) {
            certModalOpen.hidden = true;
            certModalOpen.removeAttribute('href');
        }
        certModalEmpty.hidden = true;

        if (fileSrc.toLowerCase().endsWith('.pdf')) {
            if (certModalPdf) {
                certModalPdf.src = `${fileSrc}#toolbar=0&navpanes=0`;
                certModalPdf.hidden = false;
            }
            if (certModalOpen) {
                certModalOpen.href = fileSrc;
                certModalOpen.hidden = false;
            }
        } else if (fileSrc) {
            certModalImg.src = fileSrc;
            certModalImg.alt = `${title} preview`;
            certModalImg.hidden = false;
            if (certModalOpen) {
                certModalOpen.href = fileSrc;
                certModalOpen.hidden = false;
            }
        } else {
            certModalEmpty.hidden = false;
        }

        certModal.hidden = false;
        document.body.style.overflow = 'hidden';
    };

    const closeCertModal = () => {
        if (!certModal) return;
        certModal.hidden = true;
        if (certModalPdf) {
            certModalPdf.removeAttribute('src');
        }
        document.body.style.overflow = '';
    };

    certTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            openCertModal(trigger.closest('.cert-card'));
        });
    });

    if (certModalClose) {
        certModalClose.addEventListener('click', closeCertModal);
    }

    if (certModal) {
        certModal.addEventListener('click', (event) => {
            if (event.target === certModal) {
                closeCertModal();
            }
        });
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && certModal && !certModal.hidden) {
            closeCertModal();
        }
    });

    // --- Copy Email Button ---
    const copyEmailBtn = document.getElementById('copy-email-btn');
    if (copyEmailBtn) {
        const defaultLabel = copyEmailBtn.innerHTML;
        let resetTimer;

        copyEmailBtn.addEventListener('click', async () => {
            const email = copyEmailBtn.getAttribute('data-email');
            if (!email) return;

            try {
                await navigator.clipboard.writeText(email);
            } catch {
                const tempInput = document.createElement('input');
                tempInput.value = email;
                document.body.appendChild(tempInput);
                tempInput.select();
                document.execCommand('copy');
                document.body.removeChild(tempInput);
            }

            copyEmailBtn.classList.add('copied');
            copyEmailBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';

            clearTimeout(resetTimer);
            resetTimer = setTimeout(() => {
                copyEmailBtn.classList.remove('copied');
                copyEmailBtn.innerHTML = defaultLabel;
            }, 2000);
        });
    }

});