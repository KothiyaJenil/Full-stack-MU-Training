// nums = [10, 20, 30, 40];

/* -------------------------------------------------------------------------- */

// console.log("using basic for loop");
// for (i = 0; i < nums.length; i++) {
//   console.log(nums[i]);
// }
/* -------------------------------------------------------------------------- */

// console.log("\nusing for of loop");
// for (i of nums) {
//   console.log(i);
// }

/* -------------------------------------------------------------------------- */

// console.log("\nusing map");
// nums.map((curVal, idx) => {
//   console.log(curVal);
// })

/* -------------------------------------------------------------------------- */

//? there are 7 data types in JS
//. nnbbssu =>

//, null
//, number
//, boolean
//, bigint
//, symbol
//, string
//, undefined

/* -------------------------------------------------------------------------- */

//? var, let, const

//* var
//. var can be redeclare or change the value

// var a = 10;
// console.log(a);
// var a = "str"
// console.log(a);


//* let
//. let can not be redeclare but change the value

// let a = 10;
// let a = 20; //! can not redeclare
// a = 30;


//* const
//. const can not be redeclare or not change the value
// const a = 10;
// a = 20; //! can not update or change the value


/* -------------------------------------------------------------------------- */

//? variable scop

//* let, const

// let name = "abc"
// {
  // let name = "abc"
  // console.log(name);
// }
// console.log(name);


//* var

// var name = "xyz";
// {
//   var name = "jkl"
//   console.log(name);
// }
// console.log(name);


/* -------------------------------------------------------------------------- */
