// Banderines, confeti, textos que aparecen al bajar y animalitos que saltan al tocarlos.
(() => {
    document.documentElement.classList.add('con-js');

    // Banderines: siempre los suficientes para cubrir el ancho de la pantalla
    document.querySelectorAll('.banderines').forEach(b => {
        const cuantos = innerWidth > 535 ? Math.ceil(innerWidth / 275) + 1 : 2;
        b.innerHTML = '<img src="./figuras/banderin.webp" alt="">'.repeat(cuantos);
    });

    // Confeti: más en los costados y poquito en el centro, para no tapar los textos
    const colores = ['#AE785D', '#ADCAB1', '#E9B862', '#8FBFA5'];
    let semilla = 7;
    const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
    document.querySelectorAll('.confeti').forEach(zona => {
        const portada = zona.classList.contains('portada');
        for (let i = 0; i < 46; i++) {
            const p = document.createElement('i');
            const arriba = portada && i < 14;
            const x = arriba ? azar() * 96 : (i % 2 ? azar() * 17 : 81 + azar() * 17);
            const y = arriba ? 13 + azar() * 10 : (portada ? 24 : 1) + azar() * (portada ? 73 : 90);
            p.className = 'papelito';
            p.style.cssText = `left:${x}%;top:${y}%;color:${colores[i % 4]};--g:${Math.round(azar() * 180 - 90)}deg;animation-duration:${2.4 + azar() * 2.4}s;animation-delay:${-azar() * 4}s`;
            zona.prepend(p);
        }
    });

    // Aparecer al bajar
    const obs = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visto'); obs.unobserve(e.target); }
    }), { threshold: .18 });
    document.querySelectorAll('.aparece, .elefante-asoma').forEach(e => obs.observe(e));

    // Tocar un animalito lo hace saltar; tocar el auto lo hace arrancar
    const toque = (el, clase, fin) => {
        el.addEventListener('click', () => el.classList.add(clase));
        el.addEventListener('animationend', e => { if (e.animationName === fin) el.classList.remove(clase); });
    };
    document.querySelectorAll('.salta').forEach(a => toque(a, 'toque', 'salto'));
    const auto = document.querySelector('.auto');
    auto.addEventListener('animationend', e => { if (e.animationName === 'llega') auto.classList.add('listo'); });
    toque(auto, 'arranca', 'arranca');
})();
