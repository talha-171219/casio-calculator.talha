let input = document.getElementById("input");
let output = document.getElementById("output");
let expr = "";
let ans = "";
let memory = 0; // memory storage

function factorial(n) {
  if (n < 0) return NaN;
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

function nCr(n, r) {
  return factorial(n) / (factorial(r) * factorial(n - r));
}

function nPr(n, r) {
  return factorial(n) / factorial(n - r);
}

function updateDisplay() {
  input.textContent = expr;
}

document.querySelectorAll("button").forEach(btn=>{
  btn.addEventListener("click",()=>{
    let val = btn.textContent;

    if(val==="AC"){ expr=""; output.textContent="0"; }
    else if(val==="DEL"){ expr = expr.slice(0,-1); }
    else if(val==="="){
      try{
        let toEval = expr
          .replace(/÷/g,"/").replace(/×/g,"*")
          .replace(/x²/g,"**2").replace(/x\^y/g,"**")
          .replace(/√/g,"Math.sqrt")
          .replace(/log/g,"Math.log10")
          .replace(/ln/g,"Math.log")
          .replace(/sin/g,"Math.sin")
          .replace(/cos/g,"Math.cos")
          .replace(/tan/g,"Math.tan")
          .replace(/\|(.+?)\|/g,"Math.abs($1)")
          .replace(/π/g,"Math.PI")
          .replace(/e/g,"Math.E")
          .replace(/Ans/g,ans);

        // Handle factorial
        if(toEval.includes("!")){
          toEval = toEval.replace(/(\d+)!/g,(m,p1)=>factorial(parseInt(p1)));
        }

        // Handle nCr & nPr
        if(toEval.includes("nCr")){
          let parts = toEval.split("nCr");
          toEval = "nCr(" + parts[0] + "," + parts[1] + ")";
        }
        if(toEval.includes("nPr")){
          let parts = toEval.split("nPr");
          toEval = "nPr(" + parts[0] + "," + parts[1] + ")";
        }

        // Handle EXP (scientific notation)
        if(toEval.includes("EXP")){
          let parts = toEval.split("EXP");
          toEval = parts[0] + "e" + parts[1];
        }

        let result = eval(toEval);
        ans = result;
        output.textContent = result;
      }catch{ output.textContent="Error"; }
    }
    else if(val==="Ans"){ expr += ans; }
    else if(val==="(-)"){ expr += "-"; }

    // Memory functions
    else if(val==="M+"){ memory += parseFloat(output.textContent)||0; }
    else if(val==="M-"){ memory -= parseFloat(output.textContent)||0; }
    else if(val==="STO"){ memory = parseFloat(output.textContent)||0; }
    else if(val==="RCL"){ expr += memory; }

    else expr += val;

    updateDisplay();
  });
});