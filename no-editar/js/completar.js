// Completa la invitación con lo que dice datos.js. No hace falta tocarlo.
const FIESTA = new Date(`${DATOS.fecha}T${DATOS.hora}:00-03:00`);
(() => {
    const [, mes, dia] = DATOS.fecha.split('-').map(Number);
    const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const nombre = DATOS.nombre.charAt(0).toUpperCase() + DATOS.nombre.slice(1).toLowerCase();
    const textos = {
        ...DATOS,
        nombrePila: nombre,
        dia,
        mes: meses[mes - 1],
        fraseEdad: Number(DATOS.edad) === 1 ? 'mi primer añito' : `mis ${DATOS.edad} añitos`
    };
    document.querySelectorAll('[data-dato]').forEach(e => { e.textContent = textos[e.dataset.dato]; });

    const c = encodeURIComponent;
    const links = {
        mapa: `https://www.google.com/maps/search/?api=1&query=${c(DATOS.direccion)}`
    };
    document.querySelectorAll('[data-link]').forEach(e => { e.href = links[e.dataset.link]; });

    // Formulario de asistencia: abre WhatsApp con la confirmación escrita
    const form = document.getElementById('asistencia');
    form.nombre.addEventListener('input', () => form.nombre.setCustomValidity(''));
    form.addEventListener('submit', ev => {
        ev.preventDefault();
        const quien = form.nombre.value.trim();
        if (!quien) {
            form.nombre.setCustomValidity('Escribí tu nombre y apellido');
            form.nombre.reportValidity();
            return;
        }
        const n = Number(form.personas.value);
        const mensaje = form.mensaje.value.trim();
        const texto = [
            `¡Hola! Confirmo mi asistencia al cumple de ${nombre} 🎉`,
            `Nombre y apellido: ${quien}`,
            `Asisto con: ${n === 0 ? 'nadie más' : n === 1 ? '1 persona' : `${n} personas`}`,
            ...(mensaje ? [`Mensaje para ${nombre}: ${mensaje}`] : [])
        ].join('\n');
        const a = document.createElement('a');
        a.href = `https://wa.me/${DATOS.whatsapp}?text=${c(texto)}`;
        a.target = '_blank';
        a.rel = 'noopener';
        document.body.append(a);
        a.click();
        a.remove();
        form.querySelector('.aviso').textContent = '¡Falta un pasito! Tocá enviar en WhatsApp.';
    });

    document.querySelector('.portada-nombre img').alt = `${nombre}, ${textos.fraseEdad}`;
    document.querySelector('.nombre-final img').alt = nombre;
    document.querySelectorAll('.foto').forEach(f => { f.alt = `Foto de ${nombre}`; });
    document.querySelector('.colores').innerHTML = DATOS.dressCode.map(x => `<li style="background-color:${x}"></li>`).join('');
    document.querySelector('.dresscode').hidden = !DATOS.dressCode.length;
    document.getElementById('myAudio').src = `./editable/${DATOS.musica}`;
})();
