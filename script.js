const screen = document.querySelector(".welcome-screen");

const stars = document.createElement("div");
stars.className = "star-container";
document.body.appendChild(stars);

for (let i = 0; i < 70; i++) {
    let s = document.createElement("span");
    s.className = "star";
    s.innerHTML = "✦";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.animationDelay = Math.random() * 3 + "s";
    stars.appendChild(s);
}

function show(content) {
    screen.innerHTML = content;
}

document.getElementById("enterBtn").onclick = () => {
    show(`
        <p class="top-label">✦ OUR UNIVERSE ✦</p>
        <h1>Choose Your <span>Surprise</span></h1>
        <div class="menu">
            <button onclick="quiz()">🎮 Friendship Quiz</button>
            <button onclick="gift()">🎁 Mystery Gift</button>
            <button onclick="lucky()">⭐ Lucky Star</button>
            <button onclick="letter()">💌 Secret Letter</button>
            <button onclick="finale()">🎆 Grand Finale</button>
        </div>
        <p class="footer">A little magic, made just for you ♡</p>
    `);
};

function quiz() {
    show(`
        <p class="top-label">FRIENDSHIP TEST</p>
        <h1>How well do you <span>know me?</span></h1>
        <p class="subtitle">Who is more dramatic between us? 😂</p>
        <div class="menu">
            <button onclick="answer()">Definitely you!</button>
            <button onclick="answer()">Obviously me!</button>
        </div>
        <button onclick="home()">Back</button>
    `);
}

function answer() {
    show(`
        <h1><span>Haha! 😂</span></h1>
        <p class="subtitle">Wrong or right, our friendship is always dramatic!</p>
        <button onclick="home()">Continue</button>
    `);
}

function gift() {
    show(`
        <h1>Your Mystery <span>Gift 🎁</span></h1>
        <p class="subtitle">Tap below to unwrap your surprise!</p>
        <button onclick="revealGift()">OPEN GIFT ✨</button>
        <button onclick="home()">Back</button>
    `);
}

function revealGift() {
    show(`
        <h1><span>Surprise! ❤️</span></h1>
        <p class="subtitle">Your gift is another year of friendship, laughter, silly fights and countless memories with me!</p>
        <button onclick="home()">Back</button>
    `);
}

function lucky() {
    const wishes = [
        "A year full of unexpected happiness! ✨",
        "May all your silent wishes come true! ❤️",
        "More adventures and crazy memories! 😂",
        "Never lose that beautiful smile! 🌙",
        "You're going to shine this year! ⭐"
    ];

    const wish = wishes[Math.floor(Math.random() * wishes.length)];

    show(`
        <h1>Your Lucky <span>Star ⭐</span></h1>
        <p class="subtitle">${wish}</p>
        <button onclick="lucky()">Try Again</button>
        <button onclick="home()">Back</button>
    `);
}

function letter() {
    show(`
        <p class="top-label">A LITTLE NOTE FOR YOU</p>
        <h1>Dear <span>Favourite Soul ♡</span></h1>
        <p class="subtitle">
        Thank you for being a beautiful part of my life.
        No matter what this new year brings,
        I hope we continue making memories,
        laughing at silly things and staying close.
        Here's to another beautiful chapter of us.
        Happy New Year 2027! ❤️
        </p>
        <button onclick="home()">Back</button>
    `);
}

function finale() {
    show(`
        <h1>HELLO <span>2027! ✨</span></h1>
        <div class="firework">🎆 🎇 🎆</div>
        <p class="subtitle">
        New year. New memories. Same favourite person.
        <br><br>
        You're one of my forever blessings. ♡
        </p>
        <button onclick="home()">Explore Again</button>
    `);
}

function home() {
    show(`
        <p class="top-label">✦ YOUR UNIVERSE ✦</p>
        <h1>Choose Your <span>Surprise</span></h1>
        <div class="menu">
            <button onclick="quiz()">🎮 Friendship Quiz</button>
            <button onclick="gift()">🎁 Mystery Gift</button>
            <button onclick="lucky()">⭐ Lucky Star</button>
            <button onclick="letter()">💌 Secret Letter</button>
            <button onclick="finale()">🎆 Grand Finale</button>
        </div>
        <p class="footer">Made with a little love ♡</p>
    `);
}
document.addEventListener("click", function(e) {

    for (let i = 0; i < 10; i++) {
        const spark = document.createElement("span");

        spark.innerHTML = "✦";
        spark.style.position = "fixed";
        spark.style.left = e.clientX + "px";
        spark.style.top = e.clientY + "px";
        spark.style.color = "#e8c778";
        spark.style.fontSize = "18px";
        spark.style.pointerEvents = "none";
        spark.style.zIndex = "99999";

        document.body.appendChild(spark);

        const angle = Math.random() * Math.PI * 2;
        const distance = 50 + Math.random() * 60;

        spark.animate([
            { transform: "translate(0,0)", opacity: 1 },
            {
                transform: `translate(${Math.cos(angle)*distance}px, ${Math.sin(angle)*distance}px)`,
                opacity: 0
            }
        ], {
            duration: 900,
            easing: "ease-out"
        });

        setTimeout(() => spark.remove(), 900);
    }
});