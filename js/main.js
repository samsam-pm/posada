
const envelopeButton = document.getElementById('envelope-button');

const welcomeScreen = document.getElementById('welcome-screen');

let isOpening = false;

envelopeButton.addEventListener('click', openInvitation);

async function openInvitation() {

    if (isOpening) return;

    isOpening = true;
    envelopeButton.disabled = true;

    // Respetar las preferencias de accesibilidad
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.location.href = '../posada/web/invitacion.html';
        return;
    }

    // Animación del sobre
    await envelopeButton.animate([

        {
            transform: 'scale(1)',
            opacity: 1
        },

        {
            transform: 'scale(0.96)',
            offset: 0.2
        },

        {
            transform: 'scale(1.07)',
            offset: 0.45
        },

        {
            transform: 'translateY(-60px) scale(1.03)',
            opacity: 0
        }

    ], {
        duration: 700,
        easing: 'ease-in-out',
        fill: 'forwards'
    }).finished;

    // Desvanecimiento de la pantalla
    await welcomeScreen.animate([

        { opacity: 1 },
        { opacity: 0 }

    ], {
        duration: 350,
        easing: 'ease-out',
        fill: 'forwards'
    }).finished;

    // Redirección
    window.location.href = '../posada/web/invitacion.html';

}

// Restaurar la pantalla al regresar
window.addEventListener('pageshow', () => {

    isOpening = false;
    envelopeButton.disabled = false;

    envelopeButton.getAnimations().forEach(
        animation => animation.cancel()
    );

    welcomeScreen.getAnimations().forEach(
        animation => animation.cancel()
    );

});


