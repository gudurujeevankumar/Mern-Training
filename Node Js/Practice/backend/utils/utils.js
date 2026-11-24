const fs = require("fs")

const getData = (path) =>{
  try {
    const data = JSON.parse(fs.readFileSync(path, "utf-8"))
    return data
  } catch (error) {

  }
}

module.exports = {getData}
