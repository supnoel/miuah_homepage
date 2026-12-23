(() => {
    const header = document.querySelector('.header');
    const toggle = header.querySelector('.menu-toggle');
    const menu = header.querySelector('.header-menu');
    const buy = header.querySelector('.header-buy');
    const languages = header.querySelector('.languages');
    const mobile = matchMedia('(max-width: 960px)');

    function closeMenu() {
        languages.open = false;
        toggle.setAttribute('aria-expanded', 'false');
    }

    function syncLayout() {
        closeMenu();
        // Keep keyboard navigation in the same order as the visible controls.
        if (mobile.matches) toggle.before(buy);
        else menu.after(buy);
    }

    toggle.addEventListener('click', () => {
        if (toggle.getAttribute('aria-expanded') === 'true') closeMenu();
        else toggle.setAttribute('aria-expanded', 'true');
    });
    document.addEventListener('click', event => {
        if (!header.contains(event.target) || event.target.closest('a')) closeMenu();
    });
    document.addEventListener('focusin', event => {
        if (!header.contains(event.target)) closeMenu();
        else if (!languages.contains(event.target)) languages.open = false;
    });
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        if (languages.open) {
            languages.open = false;
            languages.querySelector('summary').focus();
        } else if (toggle.getAttribute('aria-expanded') === 'true') {
            closeMenu();
            toggle.focus();
        }
    });

    function updateHeight() {
        header.classList.toggle('is-compact', window.scrollY > 80);
    }
    window.addEventListener('scroll', updateHeight, { passive: true });
    mobile.addEventListener('change', syncLayout);
    syncLayout();
    updateHeight();
    header.classList.add('enhanced');
})();
