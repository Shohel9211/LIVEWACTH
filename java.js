let mytime = document.getElementById("taime");
let dateset = document.getElementById("date");

let myinterval = setInterval(counter, 1000);
function counter() {
  let date = new Date();
  mytime.textContent = date.toLocaleTimeString();
  dateset.textContent = date.toDateString();
}
counter();
