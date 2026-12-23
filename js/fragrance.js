(() => {
    const gallery = document.querySelector('.notes');
    const cards = [...gallery.querySelectorAll('.note')];
    const buttons = cards.map(card => card.querySelector('button'));
    let current = -1;

    function show(index) {
        current = index;
        gallery.dataset.active = String(index);
        buttons.forEach((button, i) => {
            button.setAttribute('aria-expanded', String(i === index));
            cards[i].querySelector('.note-story').setAttribute('aria-hidden', String(i !== index));
        });
    }

    cards.forEach((card, index) => {
        const button = buttons[index];
        card.addEventListener('pointerenter', event => {
            if (event.pointerType === 'mouse') show(index);
        });
        button.addEventListener('focus', () => {
            if (button.matches(':focus-visible')) show(index);
        });
        button.addEventListener('click', event => {
            if (event.pointerType === 'mouse') show(index);
            else show(current === index ? -1 : index);
        });
    });
    gallery.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse' && !gallery.querySelector(':focus-visible')) show(-1);
    });
    gallery.addEventListener('focusout', event => {
        if (!gallery.contains(event.relatedTarget)) show(-1);
    });
    document.addEventListener('pointerdown', event => {
        if (current !== -1 && !gallery.contains(event.target)) show(-1);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && current !== -1) show(-1);
    });
    show(-1);
})();
