const quotes = [
    {
        quote: "Success is the sum of small efforts repeated every day.",
        author: "Robert Collier"
    },
    {
        quote: "Discipline beats motivation.",
        author: "Unknown"
    },
    {
        quote: "Dream big. Start small. Act now.",
        author: "Robin Sharma"
    },
    {
        quote: "Stay hungry, stay foolish.",
        author: "Steve Jobs"
    },
    {
        quote: "Your future is created by what you do today.",
        author: "Unknown"
    }
];

const quote = document.getElementById("quote");
const author = document.getElementById("author");

document.getElementById("newQuote").addEventListener("click", () => {

    const random = Math.floor(Math.random() * quotes.length);

    quote.textContent = `"${quotes[random].quote}"`;
    author.textContent = "- " + quotes[random].author;

});

document.getElementById("copyQuote").addEventListener("click", () => {

    navigator.clipboard.writeText(
        quote.textContent + " " + author.textContent
    );

    alert("Quote Copied!");

});

document.getElementById("theme").addEventListener("click", () => {

    document.body.classList.toggle("dark");

});