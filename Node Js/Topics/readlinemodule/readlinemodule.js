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

async function askme(params){
  const name = await getInput("What is your name : ");
  const age = await getInput("What is your age : ");

  console.log(name,age);
  rl.close()

}

askme()
