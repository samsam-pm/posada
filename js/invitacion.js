
'use strict';

/* ========================================
   CONFIGURACIÓN DEL EVENTO
======================================== */

const EVENT = {

    dateTime: '2026-12-19T18:30:00-06:00',

    dateLabel: 'Sábado 19 de diciembre de 2026',

    timeLabel: 'A partir de las 6:30 PM',

    address: 'Calle Ignacio Zaragoza no. 55 int. 1',

    neighborhood: 'Col. 10 de mayo',

    // Pega aquí tu enlace de Google Maps
    mapsUrl: 'https://maps.app.goo.gl/BvydXzYvMFmmGBvE8'

};


/* ========================================
   MOSTRAR INFORMACIÓN DEL EVENTO
======================================== */

const byId = id => document.getElementById(id);

byId('event-date').textContent = EVENT.dateLabel;

byId('event-time').textContent = EVENT.timeLabel;

byId('event-address').textContent = EVENT.address;

byId('event-neighborhood').textContent =
    EVENT.neighborhood;


/* ========================================
   UBICACIÓN
======================================== */

if (EVENT.mapsUrl) {

    try {

        const url = new URL(EVENT.mapsUrl);

        if (url.protocol === 'https:') {

            const locationLink = byId('location-link');

            locationLink.href = url.href;

            locationLink.target = '_blank';

            locationLink.rel = 'noopener noreferrer';

            locationLink.hidden = false;

        }

    } catch (error) {

        console.warn('La ubicación no es válida.');

    }

}


/* ========================================
   CUENTA REGRESIVA
======================================== */

const target = Date.parse(EVENT.dateTime);

let countdownInterval;

function updateCountdown() {

    if (!Number.isFinite(target)) return;

    const distance = Math.max(
        0,
        target - Date.now()
    );

    const totalSeconds = Math.ceil(
        distance / 1000
    );

    const days = Math.floor(
        totalSeconds / 86400
    );

    const hours = Math.floor(
        totalSeconds / 3600
    ) % 24;

    const minutes = Math.floor(
        totalSeconds / 60
    ) % 60;

    const seconds = totalSeconds % 60;

    byId('days').textContent =
        String(days).padStart(2, '0');

    byId('hours').textContent =
        String(hours).padStart(2, '0');

    byId('minutes').textContent =
        String(minutes).padStart(2, '0');

    byId('seconds').textContent =
        String(seconds).padStart(2, '0');

    if (totalSeconds === 0) {

        byId('countdown-title').textContent =
            '¡Llegó el gran día!';

        clearInterval(countdownInterval);

    }

}

countdownInterval = setInterval(
    updateCountdown,
    1000
);

updateCountdown();


/* ========================================
   REPRODUCTOR MUSICAL
======================================== */


/* ========================================
   REPRODUCTOR MUSICAL AUTOMÁTICO
======================================== */

const audio = document.getElementById('christmas-audio');

const musicButton = document.getElementById('musicBtn');

const musicStatus = document.getElementById('music-status');

// Volumen inicial
audio.volume = 0.5;


/* Actualizar estado del reproductor */

function updateMusicButton() {

    const isPlaying = !audio.paused && !audio.ended;

    musicButton.setAttribute(
        'aria-pressed',
        String(isPlaying)
    );

    musicButton.setAttribute(
        'aria-label',
        isPlaying
            ? 'Pausar música'
            : 'Reproducir música'
    );

    musicButton.querySelector('span').textContent =
        isPlaying ? 'Ⅱ' : '♫';

}


/* Reproducción automática */

async function autoplayMusic() {

    const audio = document.getElementById("christmas-audio");

    try {
        await audio.play();

        console.log("Música reproduciéndose");

    } catch (error) {

        console.log("Reproducción automática bloqueada");

        // Reproducir al primer toque en la pantalla
        document.addEventListener("click", function (event) {

            // El botón de música conserva su función original
            if (event.target.closest("#musicBtn")) return;

            audio.play().catch(console.warn);

        }, { once: true });
    }
}


/* Reproducir o pausar manualmente */

musicButton.addEventListener('click', async () => {

    musicStatus.textContent = '';

    try {

        if (audio.paused) {

            await audio.play();

        } else {

            audio.pause();

        }

    } catch (error) {

        musicStatus.textContent =
            'No se pudo reproducir la música.';

    }

    updateMusicButton();

});


/* Escuchar cambios de estado */

audio.addEventListener('play', updateMusicButton);

audio.addEventListener('pause', updateMusicButton);


/* Iniciar automáticamente */

autoplayMusic();



/* ========================================
   ANIMACIONES AL HACER SCROLL
======================================== */

const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
);

if (
    !reducedMotion.matches &&
    'IntersectionObserver' in window
) {

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.remove(
                        'pending'
                    );

                    entry.target.classList.add(
                        'visible'
                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }

    );

    document.querySelectorAll('.reveal').forEach(element => {

        if (
            element.getBoundingClientRect().top >
            window.innerHeight
        ) {

            element.classList.add('pending');

            observer.observe(element);

        }

    });

}


/* ========================================
   EFECTO DE NIEVE
======================================== */


/* ========================================
   EFECTO DE NIEVE PERMANENTE
======================================== */

if (!reducedMotion.matches) {

    const canvas = document.getElementById('snowCanvas');

    const ctx = canvas.getContext('2d');

    if (ctx) {

        let width;
        let height;

        let snowflakes = [];

        let animationId = null;

        let lastTime = 0;


        /* Ajustar dimensiones */

        function resizeCanvas() {

            const dpr = Math.min(
                window.devicePixelRatio || 1,
                2
            );

            width = canvas.clientWidth;
            height = canvas.clientHeight;

            canvas.width = width * dpr;
            canvas.height = height * dpr;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            createSnowflakes();

        }


        /* Crear partículas */

        function createSnowflakes() {

            snowflakes = [];

            const particleCount = 80;

            for (let i = 0; i < particleCount; i++) {

                snowflakes.push({

                    x: Math.random() * width,

                    y: Math.random() * height,

                    radius: Math.random() * 4.5 + 1.5,

                    speed: Math.random() * 35 + 15,

                    wind: Math.random() * 15 - 7.5,

                    opacity: Math.random() * 0.5 + 0.4

                });

            }

        }


        /* Animar partículas */

        function animateSnow(time) {

            const delta = lastTime
                ? Math.min((time - lastTime) / 1000, 0.05)
                : 0;

            lastTime = time;

            ctx.clearRect(0, 0, width, height);

            snowflakes.forEach(flake => {

                flake.y += flake.speed * delta;

                flake.x += (
                    flake.wind +
                    Math.sin(flake.y * 0.025) * 8
                ) * delta;

                /* Reiniciar cuando salga de la pantalla */

                if (flake.y > height + 5) {

                    flake.y = -5;

                    flake.x = Math.random() * width;

                }

                if (flake.x > width + 5) {

                    flake.x = -5;

                }

                if (flake.x < -5) {

                    flake.x = width + 5;

                }

                /* Dibujar copo */

                ctx.beginPath();

                ctx.arc(
                    flake.x,
                    flake.y,
                    flake.radius,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle =
                    `rgba(255, 255, 255, ${flake.opacity})`;

                ctx.shadowColor = 'rgba(130, 130, 110, 0.5)';

                ctx.shadowBlur = 2;

                ctx.fill();

            });

            animationId = requestAnimationFrame(
                animateSnow
            );

        }


        /* Iniciar nieve */

        function startSnow() {

            if (
                animationId !== null ||
                reducedMotion.matches ||
                document.hidden
            ) return;

            lastTime = 0;

            animationId = requestAnimationFrame(
                animateSnow
            );

        }


        /* Pausar nieve */

        function stopSnow() {

            if (animationId !== null) {

                cancelAnimationFrame(animationId);

            }

            animationId = null;

            lastTime = 0;

            ctx.clearRect(0, 0, width, height);

        }


        /* Ahorrar recursos en segundo plano */

        document.addEventListener(
            'visibilitychange',
            () => {

                if (document.hidden) {

                    stopSnow();

                } else {

                    startSnow();

                }

            }
        );

        reducedMotion.addEventListener('change', () => {

            if (reducedMotion.matches) {

                stopSnow();

            } else {

                startSnow();

            }

        });


        /* Adaptar al tamaño del dispositivo */

        window.addEventListener(
            'resize',
            resizeCanvas
        );

        window.addEventListener('pagehide', stopSnow);

        window.addEventListener("pageshow", () => {
            autoplayMusic();
        });


        /* Inicialización */

        resizeCanvas();

        startSnow();

    }

}

/* =========================================
   INDICADOR DE DESPLAZAMIENTO
========================================= */

const scrollIndicator = document.getElementById("scrollIndicator");

function updateScrollIndicator() {

    if (!scrollIndicator) return;

    const scrollPosition = window.scrollY;

    if (scrollPosition > 30) {

        scrollIndicator.classList.add("is-hidden");

    } else {

        scrollIndicator.classList.remove("is-hidden");

    }

}

window.addEventListener("scroll", updateScrollIndicator, {
    passive: true
});

window.addEventListener("pageshow", updateScrollIndicator);

// Verificar posición inicial

updateScrollIndicator();


