const getRemainTime = deadline => {
    const remainTime = Math.floor((new Date(deadline) - new Date()) / 1000);
    const dos = n => String(n).padStart(2, '0');
    return {
        remainTime,
        remainSeconds: dos(remainTime % 60),
        remainMinutes: dos(Math.floor(remainTime / 60) % 60),
        remainHours: dos(Math.floor(remainTime / 3600) % 24),
        remainDays: Math.floor(remainTime / 86400)
    };
};

const countdown = (deadline, elem, finalMessage) => {
    const el = document.getElementById(elem);
    el.innerHTML = ['días', 'hs', 'min', 'seg']
        .map(t => `<div class="unidad"><b>0</b><small>${t}</small></div>`).join('');
    const numeros = el.querySelectorAll('b');
    let timer;

    const actualizar = () => {
        const t = getRemainTime(deadline);
        if (t.remainTime <= 0) {
            clearInterval(timer);
            el.previousElementSibling.style.display = 'none'; // oculta "Faltan"
            el.innerHTML = `<p class="llego">${finalMessage}</p>`;
            return;
        }
        [t.remainDays, t.remainHours, t.remainMinutes, t.remainSeconds]
            .forEach((n, i) => { numeros[i].textContent = n; });
    };

    timer = setInterval(actualizar, 1000);
    actualizar();
};

// La fecha y la hora salen de datos.js
countdown(FIESTA, 'clock', '¡Llegó el día!');
