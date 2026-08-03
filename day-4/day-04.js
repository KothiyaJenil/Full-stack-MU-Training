// function greet() {
//   let name = "Jenil";
//   return name;
// }


// function hoc(cb) {
//   let msg = "Hello " + cb()
//   console.log(msg);
// }


// hoc(greet)

/* -------------------------------------------------------------------------- */

// function hoc(cb) {
//   let msg = "Hello " + cb()
//   console.log(msg);
// }


// hoc(function greet() {
//   let name = "Jenil";
//   return name;
// })


// asynchronies programming

console.log("start");
(async () => {
  setTimeout(() => {
    console.log(10 + 20)
  }, 3000)
})();
console.log("end");
