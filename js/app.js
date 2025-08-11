const navbar = document.querySelector("#nav");
const navBTn = document.querySelector("#nav-btn");
const closeBtn = document.querySelector("#close-btn");
const sideBar = document.querySelector("#sidebar");
const date = document.querySelector("#date");


// add fixed class to navbar
window.addEventListener("scroll", function () {
    if (window.scrollY > 80) {
        navbar.classList.add("navbar-fixed");
    } else {
        navbar.classList.remove("navbar-fixed");
    }
});

//show sidebar
navBTn.addEventListener("click" , function()
{
    sideBar.classList.add("show-sidebar");
});


//close sidebar
closeBtn.addEventListener("click" , function()
{
    sideBar.classList.remove("show-sidebar");
});

//set year
date.innerHTML= new Date().getFullYear();