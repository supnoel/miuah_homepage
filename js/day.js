(() => {
    const copy = {
        ja: [
            ['風に髪がなびくたび、<br>私らしく。', '陽の光の中で、髪にそっと指を通す。'],
            ['一日の終わりに、<br>自分をいたわる時間を。', '髪をほどいて、ひと息。今日の忙しさを洗い流す。'],
            ['明日の私へ、<br>今夜のヘアケア。', 'やさしく泡立てて洗い、毛先まで丁寧に整える。'],
            ['明日の朝に、<br>やわらかな自信を。', '新しい一日を、いつもの私らしく。'],
        ],
        ko: [
            ['바람에 머리카락이<br>가볍게 흩날리는 오후', '햇살 아래 머리카락 사이로 손가락을 가만히 빗어 봅니다.'],
            ['하루 끝에,<br>나를 돌보는 시간', '묶었던 머리를 풀고 잠시 숨을 고릅니다.'],
            ['내일의 나를 위한<br>오늘 밤의 헤어 케어', '부드럽게 거품을 내어 씻고, 머리끝까지 차분히 정돈합니다.'],
            ['내일 아침에,<br>부드러운 자신감을.', '다시 찾아온 아침, 나답게 하루를 시작합니다.'],
        ],
        en: [
            ['An afternoon breeze<br>through your hair.', 'Sunlight catches a few strands as you run your fingers through them.'],
            ['As daylight fades,<br>take a moment.', 'Let your hair down and take a quiet breath.'],
            ['Tonight’s care,<br>for tomorrow.', 'Work up a gentle lather and care for your hair all the way to the ends.'],
            ['A little confidence<br>in the morning.', 'A new day begins, and you feel like yourself.'],
        ],
        zh: [
            ['午后的微风，<br>轻轻拂过发丝。', '在阳光下，让发丝从指间轻轻滑过。'],
            ['一天将尽，<br>留一点时间给自己。', '松开束起的头发，轻轻舒一口气。'],
            ['今晚的呵护，<br>献给明天的自己。', '轻揉起泡，细心清洗，从发丝中段呵护到发梢。'],
            ['迎接清晨，<br>带着柔软的自信。', '新的一天，从自在的自己开始。'],
        ],
    };
    const section = document.querySelector('.brand');
    const inner = section.querySelector('.brand-inner');
    const morning = section.querySelector('img');
    const stage = document.createElement('div');
    stage.className = 'day-stage';
    stage.innerHTML = `
        <div class="day-sky" aria-hidden="true">
            <svg viewBox="0 0 400 88" fill="none">
                <path d="M20 72 Q200 -24 380 72" stroke="currentColor" stroke-opacity=".28"/>
                <g class="day-stars" fill="#fff3ce">
                    <path d="M76 9l1.5 6L83 17l-5.5 1.5L76 25l-1.5-6.5L69 17l5.5-2zM317 12l1 4 4 1-4 1-1 4-1-4-4-1 4-1z"/>
                    <circle cx="119" cy="34" r="1.4"/><circle cx="245" cy="9" r="1.2"/><circle cx="286" cy="48" r="1.5"/>
                </g>
                <circle class="day-sun" r="13"/>
                <path class="day-moon" fill="#fff4d4" d="M5 -14 A15 15 0 1 0 14 6 A13 13 0 0 1 5 -14"/>
            </svg>
            <span class="day-clock"></span>
        </div>
        <div class="day-images"></div>`;
    const sky = stage.querySelector('.day-sky');
    const clock = sky.querySelector('.day-clock');
    const sun = sky.querySelector('.day-sun');
    const moon = sky.querySelector('.day-moon');
    const stars = sky.querySelector('.day-stars');
    const photos = stage.querySelector('.day-images');
    const intro = document.createElement('div');
    intro.className = 'day-scene';
    intro.append(inner.querySelector('h2'), inner.lastElementChild);
    const scenes = [intro, ...copy[document.documentElement.lang.split('-')[0]].map(([heading, body]) => {
        const scene = document.createElement('div');
        scene.className = 'day-scene';
        scene.innerHTML = `<p class="day-heading">${heading}</p><p>${body}</p>`;
        return scene;
    })];
    inner.append(sky, ...scenes);
    photos.append(morning);
    stage.prepend(inner);
    section.prepend(stage);
    const images = ['afternoon', 'sunset', 'night'].map(name => {
        const image = new Image();
        image.alt = '';
        image.loading = 'lazy';
        image.src = 'images/keralune_moist/' + name + '.jpg';
        photos.append(image);
        return image;
    });

    const nightLight = images[2].cloneNode();
    nightLight.className = 'night-light';
    images[2].before(nightLight);

    const clamp = x => Math.max(0, Math.min(1, x));
    const mix = (a, b, t) => a + (b - a) * t;
    function ramp(x, from, to) {
        const t = clamp((x - from) / (to - from));
        return t * t * (3 - 2 * t);
    }
    // Scene boundaries leave a reading interval on both sides of each dissolve.
    const cuts = [0.19, 0.42, 0.64, 0.87];
    const palette = [[248,246,240], [248,239,210], [235,190,162], [48,45,48], [248,246,240]];
    // Continue past midnight before the second sunrise.
    const timeline = [[0, 7], [.25, 14], [.5, 18], [.75, 22], [.8, 28], [.94, 30.5], [1, 31]];
    function place(body, t, opacity) {
        body.setAttribute('transform', `translate(${20 + 360*t} ${72 - 192*t*(1-t)})`);
        body.style.opacity = opacity;
    }
    function render(p) {
        const fades = cuts.map(cut => ramp(p, cut - 0.07, cut + 0.07));
        const weights = [1, ...fades].map((value, i) => value - (fades[i] || 0));
        const rgb = palette[0].map((_, j) => Math.round(weights.reduce((v, w, i) => v + w * palette[i][j], 0)));
        stage.style.backgroundColor = 'rgb(' + rgb.join(',') + ')';
        stage.style.color = rgb[1] < 137 ? '#fffaf0' : '#3e3a39';
        const active = weights.indexOf(Math.max(...weights));
        scenes.forEach((scene, i) => {
            scene.style.opacity = i === active ? 1 : 0;
            scene.setAttribute('aria-hidden', String(i !== active));
        });
        // Morning stays behind the other frames so the photos never fade to blank.
        images.forEach((image, i) => {
            // Clear previous layers once the night photo covers them.
            image.style.opacity = i < 2 && fades[2] === 1 ? 0 : fades[i] * (1 - fades[3]);
        });
        nightLight.style.opacity = images[2].style.opacity;
        const segment = timeline.findIndex(([position], i) => i > 0 && position >= p);
        const [start, from] = timeline[segment - 1];
        const [end, to] = timeline[segment];
        const time = Math.round(mix(from, to, (p - start) / (end - start)) * 12) * 5;
        const label = [Math.floor(time / 60) % 24, time % 60].map(n => String(n).padStart(2, '0')).join(':');
        if (clock.textContent !== label) clock.textContent = label;
        const night = ramp(p, .54, .69) - ramp(p, .79, .94);
        const dawn = ramp(p, .86, .97);
        place(sun, p < .8 ? clamp(p / .64) : .11 * dawn, 1 - ramp(p, .55, .65) + dawn);
        sun.style.fill = p > .8 ? '#f4c764' : `rgb(249,${206 - 69*p},${91 - 28*p})`;
        place(moon, clamp((p - .54) / .4), night);
        stars.style.opacity = night;
    }
    const motion = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 560px)');
    let frame = 0;
    let progress, velocity, lastTime;
    function update(now) {
        frame = 0;
        if (!section.classList.contains('day-scroll')) return;
        const bounds = section.getBoundingClientRect();
        const top = parseFloat(getComputedStyle(stage).top);
        const target = clamp((top - bounds.top) / (bounds.height - stage.offsetHeight));
        if (progress === target && velocity === 0) return;
        if (progress === undefined || bounds.bottom <= 0 || bounds.top >= innerHeight) {
            progress = target;
            velocity = 0;
        } else {
            // Critically damped spring, integrated in seconds across different refresh rates.
            const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
            const rate = 14;
            const decay = Math.exp(-rate * dt);
            const delta = progress - target;
            const change = (velocity + rate * delta) * dt;
            progress = clamp(target + (delta + change) * decay);
            velocity = (velocity - rate * change) * decay;
        }
        if (Math.abs(progress - target) < 0.0001 && Math.abs(velocity) < 0.002) {
            progress = target;
            velocity = 0;
            lastTime = 0;
        } else {
            lastTime = now;
            schedule();
        }
        render(progress);
    }
    function schedule() {
        if (!frame) frame = requestAnimationFrame(update);
    }
    function layout() {
        cancelAnimationFrame(frame);
        frame = 0;
        progress = undefined;
        lastTime = 0;
        section.classList.toggle('day-scroll', motion.matches);
        if (motion.matches && inner.offsetHeight > stage.offsetHeight * .79) {
            section.classList.remove('day-scroll');
        }
        if (section.classList.contains('day-scroll')) update(performance.now());
        else render(0);
    }
    motion.addEventListener('change', layout);
    window.addEventListener('resize', layout);
    window.addEventListener('scroll', schedule, { passive: true });
    layout();
    document.fonts.ready.then(layout);
})();
