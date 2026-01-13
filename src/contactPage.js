function createCard(type, desc) {
    let newDiv = document.createElement("div");
    newDiv.classList.add("menuCard");

    let newP = document.createElement("p");
    newP.innerHTML= `<strong>${type}</strong> ${desc}`;

    newDiv.appendChild(newP);

    return newDiv;
};

export function contactPage() {
    let mainDiv = document.createElement("div");
    mainDiv.classList.add("container-col");
    
    let navDiv = document.createElement("div");
    navDiv.id = "navigation";
    navDiv.style = "text-align: center;";

    let title = document.createElement("h1");
    title.textContent = "Contact:";

    navDiv.appendChild(title);
    navDiv.appendChild(createCard(
        "Adress:",
        "(Random Adress)"
    ));

    navDiv.appendChild(createCard(
        "Phone:",
        "+55 00 1234-5678"
    ));

    navDiv.appendChild(createCard(
        "Hours:",
        "Open 24/7!"
    ));

    mainDiv.appendChild(navDiv);
    
    return mainDiv;
};