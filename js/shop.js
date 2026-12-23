(() => {
    const products = Array.from(document.querySelectorAll('.product'), card => ({
        name: card.querySelector('h3').textContent.trim(),
        stores: card.querySelector('.product-stores'),
        image: card.querySelector('img'),
        label: card.querySelector('.label').textContent.trim(),
    }));
    const shop = document.querySelector('.shop');
    const header = document.querySelector('.header-buy');
    const title = shop.querySelector('#shop-title').textContent;
    const dialog = document.createElement('dialog');
    if (!dialog.showModal) return;

    const copy = {
        ja: ['商品を選ぶ', '購入先を見る', '閉じる'],
        ko: ['상품 선택', '구매처 보기', '닫기'],
        en: ['Choose a product', 'Where to buy', 'Close'],
        zh: ['选择商品', '查看购买渠道', '关闭'],
    };
    const [choose, buy, close] = copy[document.documentElement.lang.split('-')[0]];
    dialog.className = 'shop-dialog';
    dialog.setAttribute('aria-labelledby', 'purchase-title');
    dialog.innerHTML = '<button type="button" class="close-shop">×</button><h2 id="purchase-title"></h2>';
    dialog.querySelector('h2').textContent = title;
    const dismiss = dialog.querySelector('button');
    dismiss.setAttribute('aria-label', close);
    dismiss.onclick = () => dialog.close();
    dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });

    // Both views use the same product links as the no-script cards.
    function picker(withPreview) {
        const view = document.createElement('div');
        view.className = 'shop-picker';
        view.innerHTML = '<label><span></span><select></select></label><div class="selection"><img alt=""><strong></strong></div><div class="retailers"></div>';
        if (!withPreview) view.querySelector('.selection').remove();
        view.querySelector('span').textContent = choose;
        const select = view.querySelector('select');
        products.forEach(({name}, index) => select.add(new Option(name, index)));
        select.onchange = () => selectProduct(select.selectedIndex);
        return view;
    }

    const inline = picker(false);
    const popup = picker(true);
    function selectProduct(index) {
        const { stores, label, image } = products[index];
        popup.querySelector('img').src = image.src;
        popup.querySelector('strong').textContent = label;
        for (const view of [inline, popup]) {
            view.querySelector('select').selectedIndex = index;
            const links = Array.from(stores.querySelectorAll('a'), link => link.cloneNode(true));
            view.querySelector('.retailers').replaceChildren(...links);
        }
    }
    selectProduct(0);
    dialog.append(popup, shop.querySelector('.section-heading p').cloneNode(true),
        shop.querySelector('.shop-notes').cloneNode(true));
    document.body.append(dialog);
    shop.querySelector('.section-heading').after(inline);

    function openShop() {
        dialog.showModal();
        dialog.scrollTop = 0;
        popup.querySelector('select').focus({ preventScroll: true });
    }
    header.setAttribute('aria-haspopup', 'dialog');
    header.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        openShop();
    });
    products.forEach(({stores, name}, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'button button-primary product-buy';
        button.textContent = buy;
        button.setAttribute('aria-label', buy + ' · ' + name);
        button.setAttribute('aria-haspopup', 'dialog');
        button.onclick = () => {
            selectProduct(index);
            openShop();
        };
        stores.replaceWith(button);
    });
})();
