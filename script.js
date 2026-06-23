const words = [
"Student",
"AI Enthusiast",
"Software Engineer",
"Entrepreneur"
];

let i = 0;

setInterval(() => {
document.getElementById("typing").innerHTML =
words[i];

i++;

if(i >= words.length){
i = 0;
}

},1500);

function toggleTheme(){
document.body.classList.toggle("light");
}