// waqtd emp names in each department
db.emp.aggregate([
  {
    $group : {
      _id : "$deptno",
      no_of_emp : {$sum : 1},
      name : {$push : "$ename"}
    }
  }
])

// waqtd emp names in each job

db.emp.aggregate([
  {
    $group : {
      _id : "$job",
      no_of_emp : {$sum : 1},
      name : {$push : "$ename"}
    }
  }
])


// LOOKUP
// waqtd the employee name and department name 

db.emp.aggregate([
    {
        $lookup : {
            from : "dept", // collection name 
            localField : "deptno", // primary key
            foreignField : "deptno", // foreign key
            as : "details" // new field contains match content from foreign collection
        }
    }
])

// example 
// {
//   _id: ObjectId('6b162cb748d13dbaf76fbd52'),
//   empno: 7934,
//   ename: 'MILLER',
//   job: 'CLERK',
//   mgr: 7782,
//   hiredate: ISODate('1982-01-23T00:00:00.000Z'),
//   sal: 1300,
//   comm: null,
//   deptno: 10,
//   details: [
//     {
//       _id: ObjectId('6b162caa48d13dbaf76fbd41'),
//       deptno: 10,
//       dname: 'ACCOUNTING',
//       loc: 'NEW YORK'
//     }
//   ]
// };

// waqtd employee name and their dept name
db.emp.aggregate([
    {
        $lookup : {
        from : "dept",
        localField : "deptno",
        foreignField : "deptno",
        as : "details"
    }
    },
    {
        $project : {
            _id : 0,

        }
    }
])

// Unwind -- to spread array 

db.emp.aggregate([
    {
        $lookup : {
        from : "dept",
        localField : "deptno",
        foreignField : "deptno",
        as : "d"
    }
    },
    {
        $unwind : "$d"
    },
    {
        $project : {
            _id : 0,
            ename : 1,
            dname : "$d.dname"
        }
    }
])



// =================== 15-12-2026 
// waqtd employee name dept name whose ename and dname ends with "H" or "G" or "S" 
db.emp.aggregate([
  {$project : {_id : 0,ename : 1, deptno : 1}},
  {
    $lookup : {
      from : "dept",
      localField : "deptno",
      foreignField : "deptno",
      as : "d"
    }
  },
  {
    $unwind : "$d"
  },
  {
    $match :{ 
      ename : {$regex : /[hgs]$/i},
      "d.dname" : {$regex : /[hgs]$/i}
    }
  },
  {
    $project : {
      _id : 0,
      ename : 1,
      dname : "$d.dname"
    }
  }
])

// waqtd employee name and dept name , location all three ends with "S"

db.emp.aggregate([
  {
    $project : {
      _id : 0, ename : 1, deptno : 1
    }
  },
  {
    $lookup : {
      from : "dept",
      localField : "deptno",
      foreignField : "deptno",
      as : "d"
    }
  },
  {
    $unwind : "$d"
  },
  {
    $match : {
      ename : {$regex : /[s]$/i},
      "d.dname" : {$regex : /[s]$/i},
      "d.loc" : {$regex : /[s]$/i}
    }
  },
  {
    $project : {
      _id : 0,
      ename : 1,
      dname : "$d.dname",
      loc : "$d.loc"
    }
  }
])


// waqtd employee name and dept name , location , whose ename, deptname , location ends with ovwels

db.emp.aggregate([
  {
    $project : {
      _id : 0, ename : 1, deptno : 1
    }
  },
  {
    $lookup : {
      from : "dept",
      localField : "deptno",
      foreignField : "deptno",
      as : "d"
    }
  },
  {
    $unwind : "$d"
  },
  {
    $match : {
      ename : {$regex : /[aeiou]$/i},
      "d.dname" : {$regex : /[aeiou]$/i},
      "d.loc" : {$regex : /[aeiou]$/i}
    }
  },
  {
    $project : {
      _id : 0,
      ename : 1,
      dname : "$d.dname",
      loc : "$d.loc"
    }
  }
])

// waqtd deptname and loc of a employee who is getting third maximum salary 

db.emp.aggregate([
  {
    $sort : {sal : -1}
  },
  {
    $skip : 2
  },
  {
    $limit : 1
  },
  {
    $project : {
      _id : 0,
      deptno : 1
    }
  },
  { 
    $lookup : {
      from : "dept",
      localField : "deptno",
      foreignField : "deptno",
      as : "d"
    }
  },
  {
    $unwind : "$d"
  },
  {
    $project : {
      dname : "$d.dname",
      loc : "$d.loc"
    }
  }
])