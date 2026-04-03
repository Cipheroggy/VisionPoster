// -------- PARTICLES --------
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;


let particles = [];

for (let i = 0; i < 100; i++) {
    particles.push({
        x: Math.random()*canvas.width,
        y: Math.random()*canvas.height,
        size: Math.random()*2,
        speedX: (Math.random()-0.5),
        speedY: (Math.random()-0.5)
    });
}

function animate() {
    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p=>{
        p.x+=p.speedX;
        p.y+=p.speedY;

        ctx.fillStyle="#38bdf8";
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fill();

        if(p.x<0||p.x>canvas.width) p.speedX*=-1;
        if(p.y<0||p.y>canvas.height) p.speedY*=-1;
    });

    requestAnimationFrame(animate);
}

animate();

// -------- API CALL --------
function generatePoster() {
    const topic = document.getElementById("topic").value;
    const audience = document.getElementById("audience").value;
    const tone = document.getElementById("tone").value;

    fetch("/generate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ topic, audience, tone })
    })
    .then(res => res.json())
    .then(data => {

        let bgColor = "#111827";

        const colorMap = {
            "black": "#000000",
            "grey": "#555555",
            "dark green": "#013220",
            "yellow": "#FFD700",
            "blue": "#1E90FF",
            "pink": "#FF69B4",
            "orange": "#FF8C00",
            "sky blue": "#87CEEB",
            "white": "#FFFFFF"
        };

        const mainColor = data.colors.split(",")[0].trim().toLowerCase();

        if (colorMap[mainColor]) {
            bgColor = colorMap[mainColor];
        }

        const textColor = (bgColor === "#FFFFFF") ? "black" : "white";

        document.getElementById("output").innerHTML = `
            <div class="poster">
                <h2>${data.title}</h2>
                <h4>${data.tagline}</h4>
                <p>${data.visual}</p>
            </div>
        `;

        const poster = document.querySelector(".poster");
        poster.style.background = bgColor;
        poster.style.color = textColor;
    });
}

