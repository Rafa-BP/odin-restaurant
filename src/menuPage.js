function menuCard(name, description, price) {
    let newDiv = document.createElement("div");
    newDiv.classList.add("menuCard");

    let newName = document.createElement("h3");
    newName.textContent = name;

    let newDesc = document.createElement("p");
    newDesc.textContent = description;

    let newPrice = document.createElement("h4");
    newPrice.textContent = price;

    newDiv.appendChild(newName);
    newDiv.appendChild(newDesc);
    newDiv.appendChild(newPrice);

    return newDiv;
}

export function menuPage() {
    let mainDiv = document.createElement("div");
    mainDiv.classList.add("container-col");

    let navDiv = document.createElement("div");
    navDiv.id = "navigation";
    navDiv.style = "text-align: center;";

    let newTitle = document.createElement("h1");
    newTitle.textContent = "Menu:";

    navDiv.append(newTitle);

    navDiv.appendChild(menuCard(
        "Thyne-Smoked Short Ribs",
        "Slow-braised beef short ribs finished over ember fire, glazed with a thyme-infused demi-reduction and served with charred root vegetables.",
        "Price: $34"
    ));

    navDiv.appendChild(menuCard(
        "Ember-Roasted Salmon",
        "Gently roasted over embers for a smoky finish, served tender and flaky with subtle char and balanced seasoning.",
        "Price: $29"
    ));

    navDiv.appendChild(menuCard(
        "Charred Wild Mushroom Risotto",
        "Creamy Arborio rice folded with charred wild mushrooms, delivering deep, earthy flavors and a rich, velvety texture.",
        "Price: $26"
    ));

    mainDiv.appendChild(navDiv);

    return mainDiv;
};