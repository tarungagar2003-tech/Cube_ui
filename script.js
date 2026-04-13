const cube = (n) => n * n * n;

function findCube() {
  let n = Number(document.getElementById("num").value);
  document.getElementById("result").innerText = cube(n);
}
