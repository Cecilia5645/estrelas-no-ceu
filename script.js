const container = document.getElementById("conteiner");

for(let i = 0; i < 100; i++){
    const star = document.createElement("div");
    star.classList.add("star");
    star.style.backgroundColor= "white";
    star.style.position="absolute";
    star.style.left=`${Math.random()*window.innerWidth}px`;
    star.style.top= `${Math.random()*window.innerHeight}px`;
    container.appendChild(star);
}