
document.addEventListener('DOMContentLoaded', () => {
    
    const copyButtons = document.querySelectorAll('.btn-copy');

    copyButtons.forEach(button => {
        button.addEventListener('click', () => {
            const headerSection = button.closest('.section-header');
            if (!headerSection) return;

            let codeWrapper = headerSection.nextElementSibling;
            while (codeWrapper && !codeWrapper.classList.contains('code-block-wrapper')) {
                codeWrapper = codeWrapper.nextElementSibling;
            }

            if (codeWrapper) {
                const codeElement = codeWrapper.querySelector('code');

                const textToCopy = codeElement.innerText;

                navigator.clipboard.writeText(textToCopy).then(() => {

                    const originalContent = button.innerHTML;
                    button.innerHTML = '<span class="copy-icon">✅</span> Copied!';
                    button.style.borderColor = 'var(--accent)';
                    button.style.color = 'var(--accent)';

                    setTimeout(() => {
                        button.innerHTML = originalContent;
                        button.style.borderColor = '';
                        button.style.color = '';
                    }, 2000);
                }).catch(err => {
                    console.error('Errore durante la copia: ', err);
                });
            }
        });
    });

    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        window.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                searchInput.focus();
            }
        });
    }

    const sidebarLinks = document.querySelectorAll('.sidebar-menu li');
    if (searchInput && sidebarLinks.length > 0) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();

            sidebarLinks.forEach(item => {
                const linkText = item.textContent.toLowerCase();
                if (linkText.includes(query)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
});