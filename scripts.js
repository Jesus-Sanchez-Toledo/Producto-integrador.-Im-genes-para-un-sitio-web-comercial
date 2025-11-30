const btn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

btn.addEventListener("click", ()=>{
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
});