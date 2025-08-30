//index.js
import "./styles.css";
import aboutPage from "./about.js";
import homePage from "./home.js";
import menuPage from "./menu.js"

function changeContent(){
    let newContent;
    if(this.classList.contains('home-button')){
        newContent = homePage;
    } else if(this.classList.contains('menu-button')){
        newContent = menuPage;
    } else if(this.classList.contains('about-button')){
        newContent = aboutPage;
    }

    if(!newContent) return;

    content.innerHTML = '';
    newContent();
}

const content = document.querySelector('#content');
const buttons = document.querySelectorAll('header nav button');

buttons.forEach(button => button.addEventListener('click', changeContent))

homePage();