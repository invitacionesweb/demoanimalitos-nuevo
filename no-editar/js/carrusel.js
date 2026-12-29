// Carrusel de polaroids: gira solo, se arrastra con el dedo y no termina nunca.
// Usa editable/foto-1.jpg, foto-2.jpg... La cantidad está en datos.js.
(() => {
    const caja = document.getElementById('carrusel');
    const fotos = Array.from({ length: DATOS.fotosCarrusel }, (_, i) => {
        const f = new Image();
        f.src = `./editable/foto-${i + 1}.jpg`;
        f.alt = `Foto ${i + 1}`;
        return f;
    });
    if (!fotos.length) return;

    // Con pocas fotos se repiten, para que siempre haya una a cada lado
    let lista = fotos.slice();
    while (lista.length < 5) lista = lista.concat(fotos.map(f => f.cloneNode()));

    const cartas = lista.map(foto => {
        const p = document.createElement('div');
        p.className = 'polaroid';
        foto.className = 'foto';
        foto.draggable = false;
        p.append(foto);
        caja.append(p);
        return p;
    });

    const n = cartas.length;
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pos = 0, destino = 0, arrastra = false, x0 = 0, pos0 = 0, ultimo = 0, vel = 0, espera = 0, visible = false, cuadro = 0;

    const dibujar = () => {
        const ancho = cartas[0].offsetWidth * 1.16;
        cartas.forEach((c, i) => {
            let d = (((i - pos) % n) + n) % n;
            if (d > n / 2) d -= n;
            const lejos = Math.min(Math.abs(d), 1);
            // la del centro queda inclinada como en el diseño, las de los costados para el otro lado
            const giro = 5 - lejos * 13;
            c.style.transform = `translateX(${d * ancho}px) translateY(${lejos * 10}px) rotate(${giro}deg) scale(${1 - lejos * .06})`;
            c.style.zIndex = 10 - Math.round(Math.abs(d));
            c.style.visibility = Math.abs(d) > n / 2 - .5 && n < 7 && innerWidth < 900 ? 'hidden' : 'visible';
        });
    };

    const paso = () => {
        if (!arrastra) pos += (destino - pos) * .09;
        dibujar();
        cuadro = arrastra || Math.abs(destino - pos) > .001 ? requestAnimationFrame(paso) : 0;
    };
    const mover = () => { if (!cuadro) cuadro = requestAnimationFrame(paso); };
    const ir = d => { destino = Math.round(destino) + d; espera = Date.now() + 3200; mover(); };

    caja.addEventListener('pointerdown', e => {
        arrastra = true; x0 = ultimo = e.clientX; pos0 = pos; vel = 0;
        caja.setPointerCapture(e.pointerId);
    });
    caja.addEventListener('pointermove', e => {
        if (!arrastra) return;
        vel = e.clientX - ultimo; ultimo = e.clientX;
        pos = pos0 - (e.clientX - x0) / (cartas[0].offsetWidth * 1.16);
        mover();
    });
    const soltar = e => {
        if (!arrastra) return;
        arrastra = false;
        const movido = e.clientX - x0;
        if (Math.abs(movido) < 6) { // fue un toque: avanza o retrocede según el lado
            const r = caja.getBoundingClientRect();
            destino = Math.round(pos0);
            ir(e.clientX < r.left + r.width / 2 ? -1 : 1);
            return;
        }
        destino = Math.round(pos - Math.sign(vel) * Math.min(Math.abs(vel) / 14, .5));
        espera = Date.now() + 3200;
        mover();
    };
    caja.addEventListener('pointerup', soltar);
    caja.addEventListener('pointercancel', e => { if (arrastra) { arrastra = false; destino = Math.round(pos); mover(); } });
    caja.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') ir(1);
        if (e.key === 'ArrowLeft') ir(-1);
    });
    addEventListener('resize', dibujar);

    new IntersectionObserver(e => { visible = e[0].isIntersecting; }, { threshold: .3 }).observe(caja);
    if (!quieto) setInterval(() => {
        if (visible && !arrastra && !document.hidden && Date.now() > espera) { destino = Math.round(destino) + 1; mover(); }
    }, 2600);

    dibujar();
})();
