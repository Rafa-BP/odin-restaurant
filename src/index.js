import "./styles.css";
import { homePage } from "./homePage";
import { menuPage } from "./menuPage";
import { contactPage } from "./contactPage";

const content = document.getElementById("content");

document.addEventListener('click', e => {
    if (e.target.classList.contains("navBtn")) {
        content.innerHTML = "";
        switch (e.target.id) {
            case "btnHome" :
                content.appendChild(homePage());   
                break;
            case "btnMenu" :
                content.appendChild(menuPage());
                break;
            case "btnContact" :
                content.appendChild(contactPage());
                break;
        };
    };
});