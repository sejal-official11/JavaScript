// console.log("start");
// setTimeout(function cbt() {
//    console.log("B setTimeout")
// }, 5000);

// fetch("https:/api.netflix.com")
// .then(function cbf() {
//     console.log("CB netflix");
// }).catch((error) => {
//     console.log("error");
// })
// console.log("end")

const nums = [1, 2, 3, 4];
// const doubled = nums.map(num => num*2);
// console.log(nums);
// const newArr = nums.filter(num => num % 2);
// console.log(newArr);


const sum = nums.reduce((acc, curr) => acc + curr, 0)
console.log(sum)