let canvas = document.querySelector('#canvas');
let ctx = canvas.getContext('2d');

let width = canvas.width;
let height = canvas.height;

let opacity=1;
let red=0;
let green=0;
let blue=0;

function drawCircle(x,y){
    ctx.fillStyle=`rgba(0,255,0,${opacity})`;
    ctx.beginPath();
    ctx.arc(x,y,10,0,Math.PI*2,false);
    ctx.fill();
}
canvas.addEventListener("click", e=>{
    drawCircle(e.offsetX, e.offsetY)
})

document.querySelector("#clear").addEventListener("click",e=>{
    ctx.clearReact(0,0,width,height);
})

document.querySelector("#opacity").addEventListener("change", e=>{
    opacity=e.target.value
});



// ctx.fillStyle = "blue";
// ctx.fillRect(10,10,200,100);
// ctx.fillStyle = "red"
// ctx.fillRect(10, 120, 200, 100);
// ctx.fillStyle="red";
// ctx.fillRect (0,0,10,10);

// ctx.lineWidth=2;
// ctx.strokeStyle = "red";
// ctx.strokeRect(10,10,200,100);
//Try writing a for loop to draw
//5 rectangles->red, orange, yellow, 
// green, blue
//each one is nested in the previous
//start at 10,10 at 200,100
//move 10px in and over each time
//shrink by 20px in height and width
// let colors  = ["red", "orange", "yellow",
//      "green","blue"];
// let pos=10;
// let width = 200;
// let height = 100;
// ctx.lineWidth = 2;
// for(let color of colors){
//     // ctx.strokeStyle=color;
//     // ctx.strokeRect(pos, pos, width, height);
//     ctx.fillStyle=color;
//     ctx.fillRect(pos, pos, width, height);
//     pos+=10;
//     width-=20;
//     height-=20;
// }

// ctx.fillStyle="red";
// // ctx.beginPath();
// // ctx.moveTo(100,100);
// // ctx.lineTo(150,15);
// // ctx.lineTo(200,100);
// // ctx.lineTo(100,100);
// // ctx.fillStyle();

// ctx.beginPath();
// ctx.arc(150,100,50,0,Math.PI*2,false);
// ctx.fill();