// console.log("A");
// console.log("B");
// console.log("C");
// function example(){
//     console.log("hi !");
// }
// const example1 = ()=>{
//     const a = 10;
//     const b = 5;
//     console.log(a + b);
// };
// setTimeout(example,3000);
// setTimeout(example1,2000);
const myPromise = new Promise((resolve, reject) => {
  let success = true;

  if (success) {
    resolve(" Operation succeeded!");
  } else {
    reject("Operation failed!");
  }
});

myPromise
  .then(result => console.log(result))   // runs if resolved
  .catch(error => console.error(error)); // runs if rejected
