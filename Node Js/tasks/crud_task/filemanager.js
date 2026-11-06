const readline = require("readline")
const fs = require("fs")

const rl = readline.createInterface({
  input:process.stdin,
  output:process.stdout
})

function getInput(question){
  return new Promise((resolve)=>{
    rl.question(question,(answer)=>{
      resolve(answer)
    })
  })
}

async function fileManager(){
  const option =+ await getInput(`Enter the option of you operation to do /n
    1.Create the file /n
    2.Read the file /n
    3.Update the file /n
    4.Delete the file /n
    5.Rename the file name /n
    6.Create a copy of a file /n
    7.Show all files /n
    8.Exit /n
    `)


  switch (option) {
    case 1:
        fileCreation()
      break;

    case 2:
        readFileData()
      break;

    case 3:

      break;

    case 4:

      break;

    case 5:

      break;

    case 6:

      break;

    case 7:
        showAllfiles()
      break;

    case 8: {
      console.log(`Thanks for using file manager
Have a nice day Bye 👋`);
      rl.close();
      break;
    }

    default:
      console.log("Invalid option")
      break;
  }
}
fileManager()

async function fileCreation() {
  const filename = await getInput("Enter fileName : ");
  if (Number(filename[0])) {
    console.log("Invalid file Name");
    rl.close();
    return;
  }

  const filePath = `./uploads/${filename}.txt`;

  try {
    fs.writeFileSync(filePath, "");
    console.log("File created");

    const options = ["yes", "no"];
    let res;

    do {
      res = await getInput("Do you want to add any data. yes/no : ");

      if (res.toLowerCase() === "yes") {
        const data = await getInput("Enter the data: ");
        fs.writeFileSync(filePath, data);
        console.log("Data added successfully!");
        rl.close();
        return;
      } else if (res.toLowerCase() === "no") {
        console.log("Thank you");
        rl.close();
        return;
      }
    } while (!options.includes(res.toLowerCase()));
  } catch (error) {
    console.log("Something went wrong , please try again later");
    rl.close();
    return;
  }
}

async function readFileData() {
  while (true) {
    const filename = await getInput("Please enter the fileName: ");
    const filePath = `./uploads/${filename}.txt`;

    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, "utf-8");
      console.log("File Data:\n" + data);
      rl.close();
      return;
    } else {
      console.log("File Not Found");
    }
  }
}

function showAllfiles(){
  fs.readdir("./uploads",(err,files)=>{
    if(err){
      console.log("Failed to read files")
      return
    }
    if(!files){
      console.log("There is no files are there");
      return
    }

    files.map((file, index) => {
      console.log(`${index + 1}. ${file}`)
    })
    rl.close()
  })
}

// appendfilesync - update
// unlink - for delete


