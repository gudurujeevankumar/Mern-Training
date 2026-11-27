
// 1
db.employee.find(
  { job: 'CLERK', sal: { $lt: 1500 } },
  { _id: 0, empno: 1, ename: 1, job: 1, sal: 1 }
);

// 2

db.employee.find(
  {
    job : "MANAGER",
    deptno: 30
  },
  {
    _id: 0,
    ename: 1,
    hiredate: 1,
}
)

//3
db.employee.find(
  {
    $and : [
      {deptno : 30},
      {job : "SALESMAN"},
      {comm : {$lt : 1000}}
    ]
  },
  {
    _id: 0,
    ename : 1,
    job : 1,
    hiredate : 1,
    comm : 1
  }
)

//4

db.employee.find(
  {
    dept : 30,
    job : "ANALYST"
  },
  {
    _id: 1,
    empno: 1,
    ename: 1,
    job: 1,
    mgr: 1,
    hiredate: 1,
    sal: 1,
    comm: 1,
    deptno: 1
  }
)

// 5
db.employee.find(
  {
      sal : {$lt : 1100},
      job : 'CLERK'
  },
  {
    ename : 1,
    _id:0
  }
);


//6
db.employee.find(
  {
    deptno: 20,
    sal : {$gt : 1100}
  },
  {
    _id : 0,
    ename : 1,
    sal: 1,
    ddeptno : 1
  }
);


// 7
db.employee.find(
  {
    job : 'MANAGER',
    deptno : 20
  },
  {
    empno : 1,
    ename : 1
  }
);

// 8
db.employee.find(
  {
    $or : [
      {deptno : 20},
      {deptno : 30}
    ]
  },
  {
    _id: 1,
    empno: 1,
    ename: 1,
    job: 1,
    mgr: 1,
    hiredate: 1,
    sal: 1,
    comm: 1,
    deptno: 1
  }
);

// 9
db.employee.find(
  {
    deptno : 20,
    job : "ANALYST"
  },
  {
    _id: 1,
    empno: 1,
    ename: 1,
    job: 1,
    mgr: 1,
    hiredate: 1,
    sal: 1,
    comm: 1,
    deptno: 1
  }
);

// 10
db.employee.find(
  {
    job : "PRESIDENT",
    sal : {$eq : 4000}
  },
  {
    _id: 1,
    empno: 1,
    ename: 1,
    job: 1,
    mgr: 1,
    hiredate: 1,
    sal: 1,
    comm: 1,
    deptno: 1
  }
);

// 11
db.employee.find(
  {
    job : 'CLERK',
    deptno : {$in : [10,20]}
  },
  {
    ename : 1,
    deptno: 1,
    job : 1,
    _id : 0
  }
);

// 12
db.employee.find(
  {
    deptno : 10,
    job : {$in : ["CLERK","MANAGER"]}
  },
  {
    _id: 1,
    empno: 1,
    ename: 1,
    job: 1,
    mgr: 1,
    hiredate: 1,
    sal: 1,
    comm: 1,
    deptno: 1
  }
);

// 13
db.employee.find(
  {
    deptno : {$in : [10,20,30,40]}
  },
  {
    ename : 1,
    _id : 0
  }
);

// 14
db.employee.find(
  {
    empno : {$in : [7902,7839]}
  },
  {
    _id: 1,
    empno: 1,
    ename: 1,
    job: 1,
    mgr: 1,
    hiredate: 1,
    sal: 1,
    comm: 1,
    deptno: 1
  }
);

// 15
db.employee.find(
  {
    job : {$in : ["MANAGER","SALESMAN","CLERK"]}
  },
  {
    _id: 1,
    empno: 1,
    ename: 1,
    job: 1,
    mgr: 1,
    hiredate: 1,
    sal: 1,
    comm: 1,
    deptno: 1
  }
);

// 16
db.employee.find(
  {
    hiredate : { $gt: ISODate('1981-12-31'),$lt: ISODate('1987-01-01') }
  },
  {
    ename : 1,
    _id:0
  }
);

db.employee.find(
  {
    $and : [
      {hiredate: { $gt: ISODate('1981-12-31') }},
      {hiredate: { $lt: ISODate('1987-01-01') }}
    ]
  },
  {
    ename: 1,
    _id: 0
  }
);

// 17
db.employee.find(
  {
    sal : {$gt : 1250},
    sal :  {$lt : 3000}
  },
  {
    _id: 1,
    empno: 1,
    ename: 1,
    job: 1,
    mgr: 1,
    hiredate: 1,
    sal: 1,
    comm: 1,
    deptno: 1
  }
);

// 18
db.employee.find(
  {
    hiredate : {$gt : ISODate("1981-12-31")},
    dept : {$in : [10,30]}
  },
  {
    _id : 0,
    ename : 1
  }
);

// 19
db.employee.find(
  {
    job : {$in : ["MANAGER","CLERK"]},
    dept : {$in : [10,30]}
  },
  {
    ename : 1,
    annual_sal : {$multiply : ["$sal",12]}
  }
);

// 20
db.employee.find(
  {
    sal : {$gt : 1000},
    sal : {$lt : 4000},
    comm : {$gt : 1000}
  },
  {
    _id: 1,
    empno: 1,
    ename: 1,
    job: 1,
    mgr: 1,
    hiredate: 1,
    sal: 1,
    comm: 1,
    deptno: 1
  }
);
