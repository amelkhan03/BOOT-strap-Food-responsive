// counter section
// ==========================
// Active Navbar
letnav = document.querySelector(".navgation.wrap")
window.scroll = function (){
    if(document.documentElement.scrollTo > 20){
        nav.classList.add("scroll.on");
    }else{
         nav.classList.remove("scroll.on");
    }
}



// nav side
let Navbar = document.querySelector("nav-link")
let navcCollaps = document .querySelector (".navbar-collaps.collaps")
Navbar.forEach(function(a){
    
}
) 
    







// ==========================
let nav = document.querySelector(".navigation-wrap");


// ==========================
// Counter Design
// ==========================
document.addEventListener("DOMContentLoaded", () => {

    function counter(id, start, end, duration) {
        let obj = document.getElementById(id);
        let current = start;
        let range = end - start;
        let increment = end > start ? 1 : -1;
        let step = Math.abs(Math.floor(duration / range));

        let timer = setInterval(() => {
            current += increment;
            obj.textContent = current;

            if (current === end) {
                clearInterval(timer);
            }

        }, step);
    }

    // Counter Calls
    counter("count1", 2, 1287, 3000);
    counter("count2", 100, 5786, 2500);
    counter("count3", 3, 1440, 3000);
    counter("count4", 0, 7110, 3000);

});