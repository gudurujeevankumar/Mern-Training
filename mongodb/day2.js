// creating the studentDB
//  use studentDB

// creating collection name called students
db.createCollection("students")


// Create
  // insert
    // 1.insertOne({key:value})

  db.students.insertOne({
    name: "Jeevan",
    age: 23,
    email: "jeevan@gmail.com",
    address: {
      dno: "2-90",
      street: "ckb layout",
      city: "Bangalore",
      state: "Karnataka"
    },
    skills: {
      frontend: ["html", "css", "js", "react.js"],
      backend: ["node.js", "Django"],
      programing: ["python"],
      database: ["mongodb", "sql"]
    }
  })

// 2.insertmany([{key:value},{key:value},{key:value}])

db.students.insertMany([
  {
    name: "Mounika",
    age: 22,
    email: "mounika@gmail.com",
    address: {
      dno: "30",
      street: "ckb layout",
      city: "Bangalore",
      state: "Karnataka"
    },
    skills: {
      frontend: ["html", "css", "js", "react.js"],
      backend: ["node.js", "Django"],
      programing: ["python"],
      database: ["mongodb", "sql"]
    }
  },

  {
    name: "Rama Rao",
    age: 40,
    email: "ramrao@gmail.com",
    address: {
      dno: "20-9",
      street: "church street",
      city: "Bangalore",
      state: "Karnataka"
    },
    skills: {
      frontend: ["html", "css", "js"],
      backend: ["node.js"],
      programing: ["python"],
      database: ["sql"]
    }
  },

  {
    name: "Ramu",
    age: 21,
    email: "ramu@gmail.com",
    address: {
      dno: "6-78",
      street: "bc layout",
      city: "Anantapur",
      state: "Andhra Pradesh"
    },
    skills: {
      frontend: ["html", "css", "js", "react.js"],
      backend: ["Django"],
      programing: ["python"],
      database: ["sql"]
    }
  }
])

// Read
  // find
  // 1.find({filterCondition},{projection},{optional})
  db.students.find() // --> returns all elements in array formate from collection

// 2.findOne({filterCondition},{projection},{optional})
  db.students.findOne({name:"Jeevan"})

  // ex :
  db.students.findOne({age:22})
