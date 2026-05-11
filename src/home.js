export default function loadHome() {
    const content = document.getElementById("content");
   
    const h2 = document.createElement("h2");
    h2.textContent = "Welcome to the Odin Project Restaurant!";
    content.appendChild(h2);

    const p1 = document.createElement("p");
    p1.textContent = "We serve the best food in town. Our menu includes a variety of dishes to satisfy every palate.";
    content.appendChild(p1);

    const p2 = document.createElement("p");
    p2.textContent = "Visit us today and experience our delicious meals and excellent service!";
    content.appendChild(p2);
}