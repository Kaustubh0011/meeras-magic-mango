/* ================================================= */
/* MEERA'S MAGIC MANGO - FINAL EBOOK SCRIPT */
/* ================================================= */

const pages = [
    {
        image: "images/page1.jpg",
        text: "Welcome to Meera's Magic Mango."
    },
    {
        image: "images/page2.jpg",
        text: "Meera loves summer. Summer means eating sweet, juicy, golden mangoes. Yummy, says Meera."
    },
    {
        image: "images/page3.jpg",
        text: "Meera finishes her delicious treat. Only the big, hard seed is left."
    },
    {
        image: "images/page4.jpg",
        text: "Dada ji smiles gently. Don't throw it away, Meera. That is a magic seed."
    },
    {
        image: "images/page5.jpg",
        text: "Meera runs to the courtyard garden. Dada ji helps her dig a small hole."
    },
    {
        image: "images/page6.jpg",
        text: "Plop! Meera drops the magic seed into the hole."
    },
    {
        image: "images/page7.jpg",
        text: "Wake up, little seed! Meera whispers. She gives the seed some cool water."
    },
    {
        image: "images/page8.jpg",
        text: "Every day, the bright Indian sun warms the soil. Meera waits and waits."
    },
    {
        image: "images/page9.jpg",
        text: "Then the dark monsoon clouds arrive. Pitter-patter, pitter-patter."
    },
    {
        image: "images/page10.jpg",
        text: "One sunny morning, a tiny green shoot pops up!"
    },
    {
        image: "images/page11.jpg",
        text: "If we take care of nature, nature takes care of us."
    },
    {
        image: "images/page12.jpg",
        text: "Nature gives us so many wonderful gifts every single day. Meera's Magic Mango encourages children to plant trees, appreciate nature, and help grow a greener tomorrow."
    }
];


/* ================================================= */
/* CURRENT PAGE */
/* ================================================= */

let currentPage = 0;


/* ================================================= */
/* GET HTML ELEMENTS */
/* ================================================= */

const bookPage = document.getElementById("bookPage");
const pageNumber = document.getElementById("pageNumber");
const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");


/* ================================================= */
/* UPDATE PAGE */
/* ================================================= */

function updatePage() {

    const page = pages[currentPage];

    /*
     * Change the image
     */
    bookPage.src = page.image;

    /*
     * Change page number
     */
    pageNumber.textContent =
        `Page ${currentPage + 1} of ${pages.length}`;

    /*
     * Disable Previous on first page
     */
    previousBtn.disabled =
        currentPage === 0;

    /*
     * Disable Next on last page
     */
    nextBtn.disabled =
        currentPage === pages.length - 1;

}


/* ================================================= */
/* NEXT PAGE */
/* ================================================= */

function nextPage() {

    if (currentPage < pages.length - 1) {

        currentPage++;

        updatePage();

    }

}


/* ================================================= */
/* PREVIOUS PAGE */
/* ================================================= */

function previousPage() {

    if (currentPage > 0) {

        currentPage--;

        updatePage();

    }

}


/* ================================================= */
/* NARRATION */
/* ================================================= */

function readPage() {

    if (!("speechSynthesis" in window)) {

        alert(
            "Your browser does not support narration."
        );

        return;

    }

    speechSynthesis.cancel();

    const speech =
        new SpeechSynthesisUtterance(
            pages[currentPage].text
        );

    speech.rate = 0.85;

    speech.pitch = 1.05;

    speech.volume = 1;

    speech.lang = "en-IN";

    speechSynthesis.speak(speech);

}


/* ================================================= */
/* STOP NARRATION */
/* ================================================= */

function stopReading() {

    if ("speechSynthesis" in window) {

        speechSynthesis.cancel();

    }

}


/* ================================================= */
/* KEYBOARD CONTROLS */
/* ================================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "ArrowRight") {

            nextPage();

        }

        if (event.key === "ArrowLeft") {

            previousPage();

        }

    }
);


/* ================================================= */
/* INITIALIZE */
/* ================================================= */

updatePage();
