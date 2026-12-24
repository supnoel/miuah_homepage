(() => {
    const list = document.querySelector('.care-steps');
    const steps = [...list.querySelectorAll(':scope > li')];
    const buttons = steps.map(step => step.querySelector('.care-toggle'));
    const overlay = window.matchMedia('(min-width: 761px)');

    function show(index) {
        steps.forEach((step, i) => {
            step.classList.toggle('is-open', i === index);
            buttons[i].setAttribute('aria-expanded', String(i === index));
        });
    }

    steps.forEach((step, index) => {
        const button = buttons[index];
        const isOpen = () => step.classList.contains('is-open');
        const hovers = event => event.pointerType === 'mouse' && overlay.matches;
        step.addEventListener('pointerenter', event => {
            if (hovers(event)) show(index);
        });
        step.addEventListener('pointerleave', event => {
            if (hovers(event) && isOpen()) show(-1);
        });
        button.addEventListener('click', event => {
            // The pointer is already over the step, so a mouse click keeps it open.
            show(isOpen() && !hovers(event) ? -1 : index);
        });
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') show(-1);
    });
    list.classList.add('enhanced');
    show(-1);
})();
