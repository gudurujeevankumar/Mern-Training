db.emp.aggregate([
  {
    $group : {
    	_id : null,
      max_sal : {$max : "$sal"},
      min_sal : {$min : "$sal"},
      avg_sal : {$avg : "$sal"},
      count_doc : {$count : {}}
  	}
  }
])

// // problems
// db.emp.aggregate([
//     {
//         $group : {
//             _id : null,
//             no_of_emp : {$count : {}}
//         }
//     },
//     {
//         deptno : {$eq : 10},
//         sal : {$lt : 2000}
//     }
// ])


// condition 

db.emp.aggregate([
    {
        $group : {
            _id : null,
            no_of_comm : {$sum : {$cond : [{$ne : ["$comm" , null]},1 ,0 ]}},
            no_sal : {$sum : {$cond : [{$ne: ["$sal",null]}, 1, 0]}}
        }
    }
])