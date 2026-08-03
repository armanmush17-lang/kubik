const cube = document.getElementById("cube");
  const button = document.getElementById("rollButton");
const result = document.getElementById("result");

let currentX = 0;
let currentY = 0;


const faces = {
    1: { x: 0, y: 0 },
    2: { x: 90, y: 0 },
    3: { x: 0, y: -90 },
    4: { x: 0, y: 90 },
    5: { x: -90, y: 0 },
    6: { x: 0, y: 180 }
};

function nextAngle(currentAngle, faceAngle) {   return faceAngle + 360 * Math.ceil((currentAngle + 720 - faceAngle) / 360);
}

button.addEventListener("click", function () {
    const number = Math.floor(Math.random() * 6) + 1;
     const face = faces[number];

      currentX = nextAngle(currentX, face.x);
    currentY = nextAngle(currentY, face.y);

     button.disabled = true;
     result.textContent = "Кубик крутиться...";

    cube.style.transform = `rotateX(${currentX}deg) rotateY(${currentY}deg)`;
 
    setTimeout(function () {
         result.textContent = "Результат: " + number;
        button.disabled = false;
    }, 1700);
});