
let fs = require("fs");
// let fsp = require("fs/promises");
//
// fs.rename("./fsmodules/cv.txt","./fsmodules/updated.txt" , (err) => {
//   if(err){
//     console.log("failed")
//   }
//   console.log("success");

// })



// Asyncronus readFile
// fs.copyFile("fsmodules/updated.txt","fsmodules/copy.txt",(err)=>{
//   if(err){
//     console.log(err);
//   }
//   console.log("success");
// })


// Syncronus readFileSync
// const data = fs.readFileSync("fsmodules/copy.txt","utf8");
// console.log(data)



// Promise way of file system methods

// async function ReadFile(params){
//   try {
//     const data = await fsp.readFile("fsmodules/updated.txt","utf8");
//     console.log(data);
//   } catch (error) {
//     console.log(error);
//   }
// }

// ReadFile()


fs.mkdir("fsmodules/uploads",(err)=>{
  if(err){
    console.log(err);
    return
  }
  console.log("folder created");
})
