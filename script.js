
document.addEventListener("DOMContentLoaded", function () {

    /* CURRENT YEAR */

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    /* NAVBAR SCROLL EFFECT */

    const header = document.getElementById("header");

    window.addEventListener("scroll", function () {

        if (header) {
            if (window.scrollY > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }

    });


    /* SCROLL PROGRESS */

    const progress = document.getElementById("scrollProgress");

    window.addEventListener("scroll", function () {

        const scrollTop = window.scrollY;

        const pageHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage = pageHeight > 0
            ? (scrollTop / pageHeight) * 100
            : 0;

        if (progress) {
            progress.style.width = percentage + "%";
        }

    });


    /* CURSOR SPOTLIGHT */

    const spotlight = document.getElementById("spotlight");

    document.addEventListener("mousemove", function (event) {

        if (spotlight) {
            spotlight.style.left = event.clientX + "px";
            spotlight.style.top = event.clientY + "px";
        }

    });


    /* SCROLL REVEAL */

    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });


    /* CYBER WARDEN CURSOR MOVEMENT */

    const warden = document.getElementById("cyberWarden");

    if (warden) {

        let targetX = 0;
        let targetY = 0;

        let currentX = 0;
        let currentY = 0;

        document.addEventListener("mousemove", function (event) {

            targetX =
                (event.clientX / window.innerWidth - 0.5) * 20;

            targetY =
                (event.clientY / window.innerHeight - 0.5) * 12;

        });

        function animateWarden() {

            currentX += (targetX - currentX) * 0.04;
            currentY += (targetY - currentY) * 0.04;

            warden.style.setProperty(
                "--look-x",
                currentX + "deg"
            );

            warden.style.setProperty(
                "--look-y",
                currentY + "deg"
            );

            requestAnimationFrame(animateWarden);

        }

        animateWarden();

    }


    /* PARTICLE BACKGROUND */

    const canvas = document.getElementById("particles");
    const context = canvas.getContext("2d");

    let particles = [];

    let mouse = {
        x: null,
        y: null
    };

    function resizeCanvas() {

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        createParticles();

    }

    function createParticles() {

        particles = [];

        const particleCount = Math.min(
            Math.floor(window.innerWidth / 15),
            90
        );

        for (let i = 0; i < particleCount; i++) {

            particles.push({

                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,

                size: Math.random() * 2 + 0.5,

                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5

            });

        }

    }

    function drawParticles() {

        context.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        particles.forEach(function (particle) {

            particle.x += particle.speedX;
            particle.y += particle.speedY;

            if (particle.x < 0 || particle.x > canvas.width) {
                particle.speedX *= -1;
            }

            if (particle.y < 0 || particle.y > canvas.height) {
                particle.speedY *= -1;
            }

            context.beginPath();

            context.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            context.fillStyle = "rgba(124, 92, 255, 0.7)";
            context.fill();

        });


        /* CONNECT PARTICLES */

        for (let i = 0; i < particles.length; i++) {

            for (let j = i + 1; j < particles.length; j++) {

                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {

                    context.beginPath();

                    context.moveTo(
                        particles[i].x,
                        particles[i].y
                    );

                    context.lineTo(
                        particles[j].x,
                        particles[j].y
                    );

                    context.strokeStyle =
                        "rgba(0, 229, 255, " +
                        (1 - distance / 120) * 0.2 +
                        ")";

                    context.lineWidth = 1;
                    context.stroke();

                }

            }

        }


        /* CONNECT PARTICLES TO CURSOR */

        if (mouse.x !== null && mouse.y !== null) {

            particles.forEach(function (particle) {

                const dx = particle.x - mouse.x;
                const dy = particle.y - mouse.y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {

                    context.beginPath();

                    context.moveTo(particle.x, particle.y);
                    context.lineTo(mouse.x, mouse.y);

                    context.strokeStyle =
                        "rgba(124, 92, 255, " +
                        (1 - distance / 150) * 0.4 +
                        ")";

                    context.stroke();

                }

            });

        }

        requestAnimationFrame(drawParticles);

    }

    window.addEventListener("resize", resizeCanvas);

    document.addEventListener("mousemove", function (event) {

        mouse.x = event.clientX;
        mouse.y = event.clientY;

    });

    document.addEventListener("mouseleave", function () {

        mouse.x = null;
        mouse.y = null;

    });

    resizeCanvas();
    drawParticles();

});
