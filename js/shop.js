(() => {
    const copy = {
        ja: '購入先を見る',
        ko: '구매처 보기',
        en: 'Where to buy',
        zh: '查看购买渠道',
    };
    const label = copy[document.documentElement.lang.split('-')[0]];

    const menus = Array.from(document.querySelectorAll('.product-stores'), (stores, index) => {
        const menu = document.createElement('div');
        const button = document.createElement('button');
        menu.className = 'buy';
        stores.id = 'stores-' + index;
        button.type = 'button';
        button.className = 'buy-toggle';
        button.textContent = label;
        button.setAttribute('aria-label', label + ' · ' + stores.closest('.product').querySelector('h3').textContent.trim());
        button.setAttribute('aria-controls', stores.id);
        stores.replaceWith(menu);
        menu.append(button, stores);
        return { menu, button, stores };
    });

    function show(current) {
        for (const { menu, button } of menus) {
            menu.classList.toggle('is-open', menu === current);
            button.setAttribute('aria-expanded', String(menu === current));
        }
    }

    for (const { menu, button, stores } of menus) {
        const isOpen = () => menu.classList.contains('is-open');
        menu.addEventListener('pointerenter', event => {
            if (event.pointerType === 'mouse') show(menu);
        });
        menu.addEventListener('pointerleave', event => {
            if (event.pointerType === 'mouse' && isOpen() && !menu.querySelector(':focus-visible')) show(null);
        });
        button.addEventListener('click', event => {
            show(menu);
            // Keyboard activation: the button is about to hide, so move on to the stores.
            if (event.detail === 0) stores.querySelector('a').focus();
        });
        menu.addEventListener('focusout', event => {
            if (isOpen() && event.relatedTarget && !menu.contains(event.relatedTarget)) show(null);
        });
        menu.addEventListener('keydown', event => {
            if (event.key !== 'Escape' || !isOpen()) return;
            show(null);
            button.focus();
        });
    }
    document.addEventListener('pointerdown', event => {
        if (!event.target.closest('.buy')) show(null);
    });
    show(null);
})();
