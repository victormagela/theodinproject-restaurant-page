export default function loadMenu() {
    const content = document.getElementById("content");

    const h2 = document.createElement("h2");
    h2.textContent = "Our Menu";
    content.appendChild(h2);

    const menuContainer = document.createElement("div");
    menuContainer.classList.add("menu-container");
    content.appendChild(menuContainer);

    const menuItems = [
        { name: "Spaghetti Carbonara", description: "Classic Italian pasta with creamy sauce, pancetta, and Parmesan cheese.", price: "$12" },
        { name: "Margherita Pizza", description: "Traditional pizza with fresh tomatoes, mozzarella, basil, and olive oil.", price: "$10" },
        { name: "Caesar Salad", description: "Crisp romaine lettuce with Caesar dressing, croutons, and Parmesan cheese.", price: "$8" },
        { name: "Grilled Salmon", description: "Fresh salmon fillet grilled to perfection, served with lemon butter sauce.", price: "$15" },
        { name: "Chocolate Lava Cake", description: "Decadent chocolate cake with a molten chocolate center, served with vanilla ice cream.", price: "$7" }
    ];

    menuItems.forEach(item => {
        const menuItem = document.createElement("div");
        menuItem.classList.add("menu-item");

        const name = document.createElement("h3");
        name.textContent = item.name;
        menuItem.appendChild(name);

        const description = document.createElement("p");
        description.textContent = item.description;
        menuItem.appendChild(description);

        const price = document.createElement("p");
        price.textContent = item.price;
        menuItem.appendChild(price);

        menuContainer.appendChild(menuItem);
    });
}
