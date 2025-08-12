// header
let nav = document.querySelector(".navigation-Wrap")
window.onscroll = function(){
    if(document.documentElement.scrollTop > 20){
        nav.classList.add("scroll-on");
    }
    else{
        nav.classList.remove("scroll-on");
    }
}

// nav hide


let navbar = document.querySelectorAll(".nav-link");
let newCollapse = document.querySelector(".navbar-collapse.collapse");
navbar.forEach((a)=>{
a.addEventListener('click',()=>{
    newCollapse.classList.remove("show")
})
})