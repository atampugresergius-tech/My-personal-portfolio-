
// 1. Welcome message
function welcomeUser() {
    alert("Welcome to my portfolio! Thanks for visiting.");
}


// 2. Explore button functionality
function exploreProjects() {
    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });
}


// 3. Display current year in the console
const currentYear = new Date().getFullYear();

console.log("Portfolio year:", currentYear);
