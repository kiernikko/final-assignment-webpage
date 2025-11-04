function startAnimation() {
let title = document.getElementById("title");
let colors = ["red", "blue", "green", "purple", "orange"];
let i = 0;

setInterval(() => {
title.style.color = colors[i];
i = (i + 1) % colors.length;
}, 1000);
}
