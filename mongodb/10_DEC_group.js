// 1
db.emp.aggregate([
  {
   $match : {job : {$ne : "PRESIDENT"}} 
  },
  {
    $group : {
      _id : "$deptno",
      count : {$sum : 1}
    }
  }
]);


// 2
db.emp.aggregate([
    {
        $group : {
            _id : "$job",
            Total_sal : {$sum : "$sal"}
        }
    },
])


// 3
db.emp.aggregate([
    {
        $match : {job : {$eq : "MANAGER"}}
    },
    {
        $group : {_id : "$deptno", no_of_emps : {$sum : 1}}
    }
])


// 4
db.emp.aggregate([
    {
        $match : {deptno : {$ne : 20}}
    },
    {
        $group : {_id : "$deptno", avg_sal : {$avg : "$sal"}}
    }
])


// 5
db.emp.aggregate([
    {
        $match : {
            name : {$regex : "a", $options : "i"}
        }
    },
    {
        $group : {
            _id : "$job",
            count : {$sum : 1}
        }
    }
])

// 6
db.emp.aggregate([
    
])