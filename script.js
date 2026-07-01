// =============================
// KRYZ SHOW Overlay
// Efeito Neon + Flicker
// =============================

const arcs = document.querySelectorAll(".arc");
const circle = document.querySelector(".circle");

const kryz = document.querySelector(".kryz");
const show = document.querySelector(".show");

// Intensidade padrão
const NORMAL = "brightness(1)";
const STRONG = "brightness(2.2)";

// ----------------------------
// Flicker aleatório
// ----------------------------

function flicker(){

    const chance = Math.random();

    // 15% de chance de piscar

    if(chance < 0.15){

        kryz.style.opacity = .25;
        show.style.opacity = .25;

        circle.style.filter = "brightness(.4)";

        arcs.forEach(a=>{

            a.style.opacity = .35;

        });

        setTimeout(()=>{

            kryz.style.opacity = 1;
            show.style.opacity = 1;

            circle.style.filter = STRONG;

            arcs.forEach(a=>{

                a.style.opacity = 1;

            });

        },80);

    }

}

setInterval(flicker,600);

// ----------------------------
// Glow pulsando
// ----------------------------

let glow = 1;
let direction = 0.02;

setInterval(()=>{

    glow += direction;

    if(glow > 1.45){

        direction = -0.02;

    }

    if(glow < .85){

        direction = .02;

    }

    const value = `brightness(${glow})`;

    circle.style.filter = value;

    arcs.forEach(a=>{

        a.style.filter = value;

    });

},40);

// ----------------------------
// Flash elétrico raro
// ----------------------------

setInterval(()=>{

    if(Math.random() < .03){

        kryz.style.textShadow = `
        0 0 5px #17d8ff,
        0 0 15px #17d8ff,
        0 0 50px white`;

        show.style.textShadow = `
        0 0 5px #ff4fd8,
        0 0 15px #ff4fd8,
        0 0 50px white`;

        setTimeout(()=>{

            kryz.style.textShadow = `
            0 0 8px #17d8ff,
            0 0 18px #17d8ff,
            0 0 40px #17d8ff,
            0 0 80px #17d8ff`;

            show.style.textShadow = `
            0 0 8px #ff4fd8,
            0 0 18px #ff4fd8,
            0 0 40px #ff4fd8,
            0 0 80px #ff4fd8`;

        },120);

    }

},2000);