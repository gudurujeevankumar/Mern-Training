const readline = require("readline");

const rl = readline.createInterface({
  input:process.stdin,
  output:process.stdout
})

function getInput(question){
  return new Promise((resolve) => {
    rl.question(question,(answer)=>{
      resolve(answer)
    })
  } )
}

async function askme(params) {
  const operation = await getInput("What is the operation you have to do : ");
  const firstNum =+ await getInput("Enter the first number :");
  const secondNum =+ await getInput("Enter the second number :");

  // console.log(`your output is {${firstNum} ${operation} ${secondNum}}`);
  if (secondNum == 0){
    console.log("0 Division error");
    return rl.close();
  }
  switch (operation){
    case "+": console.log(`${firstNum} ${operation} ${secondNum} ==> ${firstNum + secondNum}`); break;
    case "-": console.log(`${firstNum} ${operation} ${secondNum} ==> ${firstNum - secondNum}`); break;
    case "*": console.log(`${firstNum} ${operation} ${secondNum} ==> ${firstNum * secondNum}`); break;
    case "/": console.log(`${firstNum} ${operation} ${secondNum} ==> ${firstNum / secondNum}`); break;
    case "%": console.log(`${firstNum} ${operation} ${secondNum} ==> ${firstNum % secondNum}`); break;
    default :console.log("Invali Operation")
  }

  rl.close()
}

askme()
