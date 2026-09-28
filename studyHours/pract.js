let f = fetch("https://jsonplaceholder.typicode.com/users")
let d = f.then(res => {
  return res.json()
})

let data = d.then(da => da)
console.log(data);

