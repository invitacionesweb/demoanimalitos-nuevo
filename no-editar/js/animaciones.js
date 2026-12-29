// Textos que aparecen al bajar y animalitos que saltan al tocarlos.
(() => {
    // Aparecer al bajar
    document.querySelectorAll('.aclaracion > *').forEach(e => e.classList.add('aparece'));
    const obs = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visto'); obs.unobserve(e.target); }
    }), { threshold: .18, rootMargin: '0px 0px -10% 0px' });
    // Espera a que carguen las letras (como mucho 1,5 s) para que la portada también se vea subir
    const espera = new Promise(ok => setTimeout(ok, 1500));
    Promise.race([document.fonts ? document.fonts.ready : null, espera]).then(() => {
        // Títulos largos de las aclaraciones: se achican hasta entrar
        document.querySelectorAll('.aclaracion h2').forEach(t => {
            if (t.scrollWidth > t.clientWidth) t.style.fontSize = `calc(var(--u) * ${Math.floor(74 * t.clientWidth / t.scrollWidth)} * var(--texto))`;
        });
        setTimeout(() => document.querySelectorAll('.aparece, .asoma').forEach(e => obs.observe(e)), 300);
    });

    // Tocar un animalito lo hace saltar
    const toque = (el, clase, fin) => {
        el.addEventListener('click', () => el.classList.add(clase));
        el.addEventListener('animationend', e => { if (e.animationName === fin) el.classList.remove(clase); });
    };
    document.querySelectorAll('.salta').forEach(a => toque(a, 'toque', 'salto'));
})();
