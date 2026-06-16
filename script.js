let screen = document.getElementById("screen");

function append(val){
  screen.value += val;
}

function clearScreen(){
  screen.value = "";
}

function del(){
  screen.value = screen.value.slice(0,-1);
}


function toRad(x){
  return x * Math.PI / 180;
}

function calc(){
  try{
    let exp = screen.value;

    
    exp = exp.replace(/sin\(/g, "Math.sin(toRad(");
    exp = exp.replace(/cos\(/g, "Math.cos(toRad(");
    exp = exp.replace(/sqrt\(/g, "Math.sqrt(");

    let result = Function("toRad", "return " + exp)(toRad);

    screen.value = result;

  }catch(e){
    screen.value = "Error";
  }
}

function updateTime(){
  let now = new Date();

  let time = now.toLocaleTimeString();
  let date = now.toLocaleDateString();

  document.getElementById("time").innerText = time;
  document.getElementById("date").innerText = date;
}

setInterval(updateTime, 1000);
updateTime();