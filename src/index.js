import  loadHome  from "./home.js";
import loadMenu from "./menu.js";
import "./styles.css";

loadHome();

const homeBtn = document.getElementById("home-btn");
homeBtn.addEventListener("click", () => {
    document.getElementById("content").innerHTML = "";
    loadHome();
});

const menuBtn = document.getElementById("menu-btn");
menuBtn.addEventListener("click", () => {
    document.getElementById("content").innerHTML = "";
    loadMenu();
});
