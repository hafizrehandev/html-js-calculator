let display = document.querySelector(".box2");
let btns = document.querySelectorAll(".box3");
let clear = document.querySelector(".box8");
let equal = document.querySelector(".box9");
let cross = document.querySelector(".cross");

display.value = 0;
// btns.forEach(b => {
//     b.onclick = () => display.value += b.innerText;
// });
btns.forEach(b => {
    b.onclick = () => {
        if (display.value === "0") {
            display.value = b.innerText; 
        } else {
            display.value += b.innerText;
        }
    };
});


clear.onclick = () => display.value = "0";

equal.onclick = () => display.value = eval(display.value)??0;


cross.onclick = () =>
  display.value = display.value.slice(0, -1) || "0";


