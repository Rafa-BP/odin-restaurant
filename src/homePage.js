import image from "./static/photo.png";

export function homePage() {
    let mainDiv = document.createElement("div");
    mainDiv.classList.add("container-col");

    let navDiv = document.createElement("div");
    navDiv.id = "navigation";

    mainDiv.appendChild(navDiv);

    let title = document.createElement("h1");
    title.textContent = "Ember & Thyne";

    let img = document.createElement("img");
    img.src = image;
    img.alt = "Restaurant Interior";
    img.id = "image";
    
    let para = document.createElement("p");
    para.textContent = "Ember & Thyme is a modern neighborhood bistro that blends wood-fired cooking with seasonal, locally sourced ingredients. The menu focuses on bold, comforting flavors with a refined touch, offering artisanal plates, fresh herbs, and a warm, inviting atmosphere perfect for casual dinners or special evenings.";

    navDiv.appendChild(title);
    navDiv.appendChild(img);
    navDiv.appendChild(para);

    return mainDiv;
};