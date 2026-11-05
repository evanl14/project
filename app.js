/* console.log("test");

let x = document.querySelector(".box")
x.style.backgroundcolor = "rgb(255,255,0)";
const header = document.getElementById("color");
/*header.style.backgroundColor = "rgb ( 0,255,0)";

header.textcontent - "Hello World";
*/
function getRGB(){
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    const box = document.querySelector(".box")
    box.style.backgroundColor = 'rbg(${r}, ${g}, ${b})';
    header.textContent = 'rbg(${r}, ${g}, ${b})';

}






const header = document.getElementById("color");
let x = 0
document.getElementById("btn").addEventListener("click", function(){
 getRGB();
});
