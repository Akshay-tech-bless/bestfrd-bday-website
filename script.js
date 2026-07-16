/*=========================
      WEBSITE SETTINGS
=========================*/

const WEBSITE = {

    friendName: "Sarah",

    senderName: "Your Best Friend",

    websiteTitle: "Best Friends Forever",

    primaryColor: "#8a5cff",

    secondaryColor: "#ff66b3",

    endingMessage:
    "Thank you for always being by my side. 💜",

    loadingText:
    "Creating Beautiful Memories..."

};



const currentSlideText = document.getElementById("current-slide");
const totalSlidesText = document.getElementById("total-slides");

totalSlidesText.innerHTML = slides.length;


/* Floating Effects */

const hearts=document.querySelector(".hearts");
const stars=document.querySelector(".stars");
const petals=document.querySelector(".petals");

function create(symbol,container,className,min,max){

    const item=document.createElement("div");

    item.className=className;

    item.innerHTML=symbol;

    item.style.left=Math.random()*100+"vw";

    item.style.animationDuration=(min+Math.random()*max)+"s";

    item.style.fontSize=(18+Math.random()*18)+"px";

    container.appendChild(item);

    setTimeout(()=>item.remove(),12000);

}

setInterval(()=>create("💖",hearts,"heart",6,4),700);
setInterval(()=>create("✨",stars,"star",8,5),900);
setInterval(()=>create("🌸",petals,"petal",7,4),800);


function showSlide(index){

    slides.forEach(slide=>slide.classList.remove("active"));

    slides[index].classList.add("active");

    document.querySelector(".progress").style.width=((index+1)/slides.length)*100+"%";

    currentSlideText.innerHTML = String(index + 1).padStart(2,"0");

    if(index===1){

        startTyping();

    }

}

/* =====================
     SLIDER
====================== */

const slides=document.querySelectorAll(".slide");

let current=0;



document.querySelectorAll(".next-btn").forEach(btn=>{

    btn.onclick=()=>{

        if(current<slides.length-1){

            current++;

            showSlide(current);

        }

    }

});

document.querySelectorAll(".prev-btn").forEach(btn=>{

    btn.onclick=()=>{

        if(current>0){

            current--;

            showSlide(current);

        }

    }

});

showSlide(current);

/*=========================
      GIFT BOX
==========================*/

const giftBox=document.getElementById("giftBox");

giftBox.addEventListener("click",()=>{

    giftBox.classList.add("open");

    burstGift();

    setTimeout(()=>{

        if(current<slides.length-1){

            current++;

            showSlide(current);

        }

    },2200);

});

/* ===========================
     GIFT BURST EFFECT
=========================== */

const effects=document.querySelector(".gift-effects");

function burstGift(){

    const emojis=[
        "💖",
        "✨",
        "🌸",
        "💜",
        "🎊"
    ];

    for(let i=0;i<40;i++){

        const item=document.createElement("div");

        item.className="effect";

        item.innerHTML=
        emojis[Math.floor(Math.random()*emojis.length)];

        item.style.setProperty(
        "--x",
        Math.random()*400-200
        );

        item.style.setProperty(
        "--y",
        Math.random()*400-200
        );

        item.style.fontSize=
        (18+Math.random()*20)+"px";

        effects.appendChild(item);

        setTimeout(()=>{

            item.remove();

        },2000);

    }

}

/* ==========================
      TYPEWRITER
========================== */

const message =
"Thank you for always being by my side. 💜 Every laugh, every memory, and every moment with you makes life brighter. This little surprise is just a reminder that you'll always have a special place in my heart. 🌸";

const typewriter=document.getElementById("typewriter");

let typingDone=false;

function startTyping(){

    if(typingDone) return;

    typingDone=true;

    let i=0;

    function type(){

        if(i<message.length){

            typewriter.innerHTML+=message.charAt(i);

            i++;

            setTimeout(type,35);

        }

    }

    type();

}
/*=========================
      MEMORY CARDS
=========================*/

const memoryCards=document.querySelectorAll(".memory-card");

memoryCards.forEach(card=>{

    card.addEventListener("click",()=>{

        card.classList.toggle("flip");

    });

});

/*=========================
      FLOWER CARD CLICK
=========================*/

const flowerCards = document.querySelectorAll(".flower-card");

flowerCards.forEach(card => {

    card.addEventListener("click", () => {

        card.animate(

            [
                { transform: "scale(1)" },
                { transform: "scale(1.08)" },
                { transform: "scale(1)" }
            ],

            {
                duration: 400
            }

        );

    });

});

/*=========================
       QUIZ
=========================*/

const quizOptions = document.querySelectorAll(".quiz-option");
const quizResult = document.getElementById("quiz-result");

quizOptions.forEach(option => {

    option.addEventListener("click", () => {

        quizOptions.forEach(btn => {

            btn.disabled = true;

            if(btn.dataset.correct){

                btn.classList.add("correct");

            }

        });

        if(option.dataset.correct){

            quizResult.innerHTML = "🎉 Correct! You know our friendship so well! 💜";

        }else{

            option.classList.add("wrong");

            quizResult.innerHTML = "😊 Nice try! The answer was '😂 Laugh Together'.";
        }

    });

});


/*=========================
      WISHING SKY
=========================*/

const wishStars=document.querySelectorAll(".wish-star");
const wishMessage=document.querySelector(".wish-message");

wishStars.forEach(star=>{

    star.addEventListener("click",()=>{

        wishMessage.innerHTML=star.dataset.message;

        star.animate(

            [

                {transform:"scale(1)"},

                {transform:"scale(1.5) rotate(180deg)"},

                {transform:"scale(1)"}

            ],

            {

                duration:600

            }

        );

    });

});

/*=========================
     SECRET LETTER
=========================*/

const envelope=document.getElementById("envelope");

envelope.addEventListener("click",()=>{

    envelope.classList.toggle("open");

});

/*=========================
      PROMISE BOOK
=========================*/

const pages = document.querySelectorAll(".page");

pages.forEach(page => {

    page.addEventListener("click", () => {

        page.classList.toggle("flip");

    });

});

/*=========================
      SURPRISE BOX
=========================*/

const surpriseBox = document.getElementById("surpriseBox");
const surpriseContent = document.getElementById("surpriseContent");

surpriseBox.addEventListener("click", () => {

    surpriseBox.classList.add("open");

    setTimeout(() => {

        surpriseContent.classList.add("show");

    }, 700);

});

/*=========================
    FRIENDSHIP GARDEN
=========================*/

const flowers = document.querySelectorAll(".flower");
const gardenMessage = document.querySelector(".garden-message");

flowers.forEach(flower => {

    flower.addEventListener("click", () => {

        gardenMessage.innerHTML = flower.dataset.message;

        flower.animate(

            [
                { transform: "scale(1)" },
                { transform: "scale(1.35) rotate(15deg)" },
                { transform: "scale(1)" }
            ],

            {
                duration: 600
            }

        );

    });

});


/*=========================
     GLOW BUBBLES
=========================*/

function createBubble(){

    const bubble=document.createElement("div");

    bubble.className="bubble";

    bubble.style.left=Math.random()*100+"vw";

    bubble.style.bottom="-30px";

    bubble.style.width=(10+Math.random()*20)+"px";
    bubble.style.height=bubble.style.width;

    document.body.appendChild(bubble);

    setTimeout(()=>{

        bubble.remove();

    },10000);

}

setInterval(createBubble,700);


/*=========================
     CURSOR SPARKLES
=========================*/

document.addEventListener("mousemove",(e)=>{

    const sparkle=document.createElement("div");

    sparkle.className="sparkle";

    sparkle.innerHTML="✨";

    sparkle.style.left=e.clientX+"px";

    sparkle.style.top=e.clientY+"px";

    document.body.appendChild(sparkle);

    setTimeout(()=>{

        sparkle.remove();

    },800);

});

/*=========================
   KEYBOARD NAVIGATION
=========================*/

document.addEventListener("keydown",(e)=>{

    if(e.key==="ArrowRight"){

        if(current<slides.length-1){

            current++;

            showSlide(current);

        }

    }

    if(e.key==="ArrowLeft"){

        if(current>0){

            current--;

            showSlide(current);

        }

    }

});
/*=========================
     SWIPE NAVIGATION
=========================*/

let startX=0;

document.addEventListener("touchstart",(e)=>{

    startX=e.touches[0].clientX;

});

document.addEventListener("touchend",(e)=>{

    let endX=e.changedTouches[0].clientX;

    if(startX-endX>60){

        if(current<slides.length-1){

            current++;

            showSlide(current);

        }

    }

    if(endX-startX>60){

        if(current>0){

            current--;

            showSlide(current);

        }

    }

});

/*=========================
 FRIENDSHIP CONSTELLATION
=========================*/

const starsConstellation =
document.querySelectorAll(".constellation-star");

const constellationMessage =
document.getElementById("constellation-message");

let litStars = 0;

starsConstellation.forEach(star=>{

    star.addEventListener("click",()=>{

        if(star.classList.contains("active")) return;

        star.classList.add("active");

        litStars++;

        if(litStars===starsConstellation.length){

            constellationMessage.innerHTML=

            "💜 Every star shines brighter because of our friendship. Thank you for being the best friend anyone could ask for! 🌸✨";

        }

    });

});


/*=========================
      GRAND FINALE
=========================*/

const celebrateBtn=document.getElementById("celebrateBtn");
const replayBtn=document.getElementById("replayBtn");
const celebrationArea=document.getElementById("celebrationArea");

const partyItems=[
"💜","🎉","✨","🌸","💖","⭐","🎊","🦋"
];

celebrateBtn.addEventListener("click",()=>{

    for(let i=0;i<80;i++){

        const item=document.createElement("div");

        item.className="celebration";

        item.innerHTML=
        partyItems[
        Math.floor(Math.random()*partyItems.length)
        ];

        item.style.left=
        Math.random()*100+"%";

        item.style.bottom="0px";

        item.style.fontSize=
        (20+Math.random()*30)+"px";

        celebrationArea.appendChild(item);

        setTimeout(()=>{

            item.remove();

        },3000);

    }

});

replayBtn.addEventListener("click",()=>{

    current=0;

    showSlide(current);

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/*=========================
     PREMIUM LOADER
=========================*/

window.addEventListener("load",()=>{

    setTimeout(()=>{

        const loader=document.getElementById("loader");

        loader.style.opacity="0";

        setTimeout(()=>{

            loader.style.display="none";

        },800);

    },3000);

});

/*=========================
      PERSONALIZATION
=========================*/

document.getElementById("friend-name").innerHTML =
`Hey ${WEBSITE.friendName} 🌸`;

document.getElementById("website-title").innerHTML =
`💜 ${WEBSITE.websiteTitle} 💜`;

document.getElementById("ending-message").innerHTML =
WEBSITE.endingMessage;

document.getElementById("loading-text").innerHTML =
WEBSITE.loadingText;

document.documentElement.style.setProperty(
"--primary",
WEBSITE.primaryColor
);

document.documentElement.style.setProperty(
"--secondary",
WEBSITE.secondaryColor
);


/*=========================
      THEME SWITCHER
=========================*/

const themes={

    pink:{

        primary:"#ff66b3",

        secondary:"#ff99cc"

    },

    purple:{

        primary:"#8a5cff",

        secondary:"#b388ff"

    },

    blue:{

        primary:"#59c8ff",

        secondary:"#7fdfff"

    }

};

document.querySelectorAll(".theme-btn").forEach(btn=>{

    btn.addEventListener("click",()=>{

        const theme=themes[btn.dataset.theme];

        document.documentElement.style.setProperty(
            "--primary",
            theme.primary
        );

        document.documentElement.style.setProperty(
            "--secondary",
            theme.secondary
        );

    });

});

/*=========================
      FLOATING PETALS
=========================*/

function createPetal(){

    const petal=document.createElement("div");

    petal.className="petal";

    petal.innerHTML="🌸";

    petal.style.left=Math.random()*100+"vw";

    petal.style.animationDuration=
    (6+Math.random()*5)+"s";

    petal.style.fontSize=
    (16+Math.random()*18)+"px";

    document.body.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },11000);

}

setInterval(createPetal,900);

/*=========================
      CREATOR NAME
=========================*/

document.getElementById("creator-name").innerHTML=
WEBSITE.senderName;
