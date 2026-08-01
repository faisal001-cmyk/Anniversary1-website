// ==============================
// ELEMENTS
// ==============================

const container = document.querySelector(".container");

const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");

const loveMeter = document.getElementById("loveMeter");

const heartBtn = document.getElementById("heartBtn");
const jar = document.getElementById("jar");
const jarFill = document.getElementById("jarFill");
const percent = document.getElementById("percent");

const memoryQuote = document.getElementById("memoryQuote");
const continueBtn = document.getElementById("continueBtn");

const introScene = document.getElementById("introScene");

const bouquetPage = document.getElementById("bouquetPage");
const ribbonBtn = document.getElementById("ribbonBtn");

const envelopePage = document.getElementById("envelopePage");
const letterOverlay = document.getElementById("letterOverlay");

// ==============================
// NO BUTTON GAME
// ==============================

const texts = [
    "Are you sure? 🥺",
    "Think again 😏",
    "Please? ❤️",
    "Never 😤",
    "Press YES 😭",
    "Okay... You Win ❤️"
];

let noIndex = 0;

noBtn.style.position = "static";

function animateNoButtonJump() {
    noBtn.animate(
        [
            { transform: "translate(0, 0) rotate(0)" },
            { transform: "translateX(-5px) rotate(-7deg)", offset: 0.25 },
            { transform: "translateX(5px) rotate(7deg)", offset: 0.5 },
            { transform: "translateX(-3px) rotate(-4deg)", offset: 0.75 },
            { transform: "translate(0, 0) rotate(0)" }
        ],
        { duration: 360, easing: "ease-in-out" }
    );
}

noBtn.addEventListener("click", () => {

    if (noIndex >= texts.length) {
        yesBtn.click();
        return;
    }

    noBtn.innerHTML = texts[noIndex];
    const isFirstMove = noIndex === 0;
    const initialRect = isFirstMove ? noBtn.getBoundingClientRect() : null;

    const maxX = container.clientWidth - noBtn.offsetWidth - 20;
    const maxY = container.clientHeight - noBtn.offsetHeight - 20;

    if (isFirstMove) {
        const cardRect = container.getBoundingClientRect();

        // Change positioning without moving visually, then animate to the new spot.
        noBtn.style.transition = "none";
        noBtn.style.position = "absolute";
        noBtn.style.left = initialRect.left - cardRect.left + "px";
        noBtn.style.top = initialRect.top - cardRect.top + "px";
        void noBtn.offsetWidth;
        noBtn.style.transition = "";
    }

    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random() * maxX + "px";
    noBtn.style.top = Math.random() * maxY + "px";
    requestAnimationFrame(animateNoButtonJump);

    noIndex++;
});

// ==============================
// YES BUTTON
// ==============================

yesBtn.addEventListener("click", () => {

    container.classList.add("hidden");

    loveMeter.classList.remove("hidden");

    loveMeter.style.display = "flex";

});

// ==============================
// LOVE JAR
// ==============================

let progress = 0;

heartBtn.addEventListener("click", () => {

    if (progress >= 100) return;

    progress += 20;

    jarFill.style.height = progress + "%";
    percent.innerHTML = progress + "%";

    if (progress === 100) {

    heartBtn.disabled = true;

    // Fade out the button
    heartBtn.style.opacity = "0";
    heartBtn.style.transform = "translateY(20px)";
    heartBtn.style.pointerEvents = "none";

    // Remove it after the animation
    setTimeout(() => {
        heartBtn.style.display = "none";
    }, 500);

    jar.style.boxShadow = "0 0 35px rgba(255,79,135,.8)";

    setTimeout(() => {
        memoryQuote.classList.add("show");
    }, 800);

    setTimeout(() => {
        continueBtn.classList.add("show");
    }, 2000);

}
});

// ==============================
// CONTINUE
// ==============================

continueBtn.addEventListener("click", () => {

    loveMeter.style.display = "none";

    introScene.classList.add("show");

    setTimeout(() => {

        introScene.classList.remove("show");

        introScene.classList.remove("show");
        introScene.style.display = "none";

        bouquetPage.classList.remove("hidden");
        bouquetPage.classList.add("show");
    }, 6500);

});

// ==============================
// BOUQUET
// ==============================

ribbonBtn.addEventListener("click", () => {

    bouquetPage.classList.remove("show");

    envelopePage.classList.add("show");

});

const envelope = document.getElementById("envelope");
const seal = document.querySelector(".seal");
const letterPreview = document.querySelector(".letter-preview");
const loveLetterCard = document.querySelector(".love-letter-card");
const letterPages = Array.from(document.querySelectorAll(".letter-page"));
const reliveMemories = document.getElementById("reliveMemories");

let currentLetterPage = 0;
let isTurningPage = false;
let pointerStartX = null;
let lastPointerSwipeAt = 0;
let typingTimer;

function typePage(page) {
    clearInterval(typingTimer);

    const fields = Array.from(page.querySelectorAll(".typewriter"));

    if (page.dataset.typed === "true") {
        fields.forEach((field) => {
            field.textContent = field.dataset.text.replaceAll("|", "\n");
        });

        if (page.classList.contains("finale-page")) {
            reliveMemories.classList.add("show");
        }
        return;
    }

    fields.forEach((field) => {
        field.textContent = "";
    });

    if (reliveMemories) {
        reliveMemories.classList.remove("show");
    }

    let fieldIndex = 0;

    function typeNextField() {
        if (fieldIndex >= fields.length) {
            page.dataset.typed = "true";
            if (page.classList.contains("finale-page")) {
                reliveMemories.classList.add("show");
            }
            return;
        }

        const field = fields[fieldIndex];
        const text = field.dataset.text.replaceAll("|", "\n");
        let characterIndex = 0;

        const typingSpeed = text.length > 320 ? 8 : 26;

        typingTimer = setInterval(() => {
            field.textContent += text.charAt(characterIndex);
            characterIndex++;

            if (characterIndex >= text.length) {
                clearInterval(typingTimer);
                fieldIndex++;
                setTimeout(typeNextField, 220);
            }
        }, typingSpeed);
    }

    typeNextField();
}

function turnToNextPage() {
    if (isTurningPage || currentLetterPage >= letterPages.length - 1) return;

    isTurningPage = true;
    const currentPage = letterPages[currentLetterPage];
    const nextPage = letterPages[currentLetterPage + 1];

    currentPage.classList.add("turning");
    nextPage.classList.add("active", "incoming");

    setTimeout(() => {
        currentPage.classList.remove("active", "turning");
        nextPage.classList.remove("incoming");
        nextPage.scrollTop = 0;
        currentLetterPage++;
        isTurningPage = false;
        typePage(nextPage);
    }, 1050);
}

function turnToPreviousPage() {
    if (isTurningPage || currentLetterPage === 0) return;

    isTurningPage = true;
    const currentPage = letterPages[currentLetterPage];
    const previousPage = letterPages[currentLetterPage - 1];

    currentPage.classList.add("turning-back");
    previousPage.classList.add("active", "incoming-back");

    setTimeout(() => {
        currentPage.classList.remove("active", "turning-back");
        previousPage.classList.remove("incoming-back");
        previousPage.scrollTop = 0;
        currentLetterPage--;
        isTurningPage = false;
        typePage(previousPage);
    }, 1050);
}

function openLetter() {
    if (!envelope.classList.contains("letter-ready") || letterOverlay.classList.contains("show")) return;

    envelope.classList.add("letter-unfolding");
    letterOverlay.classList.add("show");
    letterOverlay.setAttribute("aria-hidden", "false");

    setTimeout(() => typePage(letterPages[0]), 640);
}

seal.addEventListener("click", () => {

    if (envelope.classList.contains("is-opening")) return;

    envelope.classList.add("is-opening", "seal-released");

    setTimeout(() => {
        envelope.classList.add("flap-open");
    }, 520);

    setTimeout(() => {
        envelope.classList.add("letter-rising");
    }, 1420);

    setTimeout(() => {
        envelope.classList.add("letter-ready");
    }, 2420);

});

letterPreview.addEventListener("click", openLetter);

letterPreview.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLetter();
    }
});

function handleLetterSwipe(startX, endX) {
    const swipeDistance = endX - startX;

    if (swipeDistance < -55) {
        turnToNextPage();
    } else if (swipeDistance > 55) {
        turnToPreviousPage();
    }
}

loveLetterCard.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) return;

    pointerStartX = event.clientX;
    loveLetterCard.setPointerCapture(event.pointerId);
});

loveLetterCard.addEventListener("pointerup", (event) => {
    if (event.target.closest("button") || pointerStartX === null) return;

    handleLetterSwipe(pointerStartX, event.clientX);

    if (loveLetterCard.hasPointerCapture(event.pointerId)) {
        loveLetterCard.releasePointerCapture(event.pointerId);
    }
    pointerStartX = null;
    lastPointerSwipeAt = Date.now();
});

loveLetterCard.addEventListener("pointercancel", () => {
    pointerStartX = null;
});

loveLetterCard.addEventListener("touchstart", (event) => {
    if (event.target.closest("button")) return;
    pointerStartX = event.changedTouches[0].clientX;
}, { passive: true });

loveLetterCard.addEventListener("touchend", (event) => {
    if (pointerStartX === null || Date.now() - lastPointerSwipeAt < 500) return;

    handleLetterSwipe(pointerStartX, event.changedTouches[0].clientX);
    pointerStartX = null;
}, { passive: true });

const memoryExperience = document.getElementById("memoryExperience");
const memoryStage = document.getElementById("memoryStage");
const memoryCaption = document.getElementById("memoryCaption");
const memoryFinale = document.getElementById("memoryFinale");
const memoryMusic = document.getElementById("memoryMusic");
const memoryIntro = document.getElementById("memoryIntro");
const memoryIntroText = document.getElementById("memoryIntroText");
const memoryFlash = document.getElementById("memoryFlash");

const memoryCaptions = [
    "The day everything changed. ❤️",
    "Every smile with ap became another beautiful memory.",
    "Some memories never grow old.",
    "My favourite place has always been beside ap.",
    "Every photo reminds me how lucky I am.",
    "I'd choose this life with ap all over again."
];

let memoryImages = [];
let memoryTimer;

function findMemoryImage(index, extensions = ["jpg", "jpeg", "png", "webp"]) {
    return new Promise((resolve) => {
        let extensionIndex = 0;

        function tryNextExtension() {
            if (extensionIndex >= extensions.length) {
                resolve(null);
                return;
            }

            const source = `memories/${index}.${extensions[extensionIndex++]}`;
            const image = new Image();
            image.onload = () => resolve(source);
            image.onerror = tryNextExtension;
            image.src = source;
        }

        tryNextExtension();
    });
}

async function discoverMemoryImages(index = 1, found = []) {
    const source = await findMemoryImage(index);

    if (!source) return found;

    found.push(source);
    return discoverMemoryImages(index + 1, found);
}

function fadeMusicIn() {
    const targetVolume = 0.3;
    const steps = 80;
    const volumeStep = targetVolume / steps;
    let step = 0;

    const fadeTimer = setInterval(() => {
        step++;
        memoryMusic.volume = Math.min(targetVolume, volumeStep * step);

        if (step >= steps) {
            clearInterval(fadeTimer);
        }
    }, 50);
}

function showMemoryCaption(index) {
    memoryCaption.classList.remove("show");
    const caption = memoryCaptions[index % memoryCaptions.length];

    setTimeout(() => {
        memoryCaption.querySelector("span").textContent = caption.replaceAll("|", "\n");
        memoryCaption.classList.add("show");
    }, 260);
}

function showMemory(index) {
    const previousPhoto = memoryStage.querySelector(".memory-photo.show");
    const photo = document.createElement("img");

    photo.className = `memory-photo ${index % 2 === 0 ? "pan-left" : "pan-right"}`;
    photo.alt = `Memory ${index + 1}`;
    photo.onload = () => {
        memoryStage.appendChild(photo);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => photo.classList.add("show"));
        });

        if (previousPhoto) {
            previousPhoto.classList.remove("show");
            setTimeout(() => previousPhoto.remove(), 1500);
        }

        showMemoryCaption(index);

        const displayTime = index === memoryImages.length - 1 ? 8000 : 6000;
        memoryTimer = setTimeout(() => {
            if (index === memoryImages.length - 1) {
                showMemoryFinale();
            } else {
                showMemory(index + 1);
            }
        }, displayTime);
    };

    photo.onerror = () => {
        if (index === memoryImages.length - 1) {
            showMemoryFinale();
        } else {
            showMemory(index + 1);
        }
    };

    photo.src = memoryImages[index];
}

function showMemoryFinale() {
    clearTimeout(memoryTimer);
    memoryCaption.classList.remove("show");
    memoryExperience.classList.add("finale");

    setTimeout(() => {
        memoryFinale.classList.add("show");
        typeMemoryFinale();
    }, 1500);
}

function wait(milliseconds) {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function typeMemoryText(element, text, speed = 30) {
    return new Promise((resolve) => {
        element.textContent = "";
        let characterIndex = 0;

        const timer = setInterval(() => {
            element.textContent += text.charAt(characterIndex++);

            if (characterIndex >= text.length) {
                clearInterval(timer);
                resolve();
            }
        }, speed);
    });
}

async function typeMemoryFinale() {
    const lines = Array.from(memoryFinale.querySelectorAll(".finale-line"));

    for (const line of lines) {
        await typeMemoryText(line, line.dataset.text, 34);
        await wait(1100);
    }
}

async function playMemoryIntro() {
    await typeMemoryText(memoryIntroText, "Every picture has a story...", 36);
    await wait(1000);
    await typeMemoryText(memoryIntroText, "...and every story has ap. ❤️", 36);
    await wait(1000);

    memoryExperience.classList.remove("intro");
    memoryExperience.classList.add("slideshow");

    if (memoryImages.length) {
        showMemory(0);
    } else {
        showMemoryFinale();
    }
}

async function startMemoryExperience() {
    if (memoryExperience.classList.contains("show") || memoryExperience.classList.contains("preparing")) return;

    memoryExperience.classList.add("preparing");
    memoryExperience.setAttribute("aria-hidden", "false");
    memoryMusic.volume = 0;
    memoryMusic.play().catch(() => {});
    fadeMusicIn();
    memoryImages = await discoverMemoryImages();

    setTimeout(() => {
        letterOverlay.classList.remove("show");
        letterOverlay.setAttribute("aria-hidden", "true");
        memoryExperience.classList.remove("preparing");
        memoryExperience.classList.add("show", "intro");
        playMemoryIntro();
    }, 800);
}

reliveMemories.addEventListener("click", startMemoryExperience);
