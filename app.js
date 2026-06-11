// let products = [
//   {
//     id: 1,
//     name: "Iphone 15",
//     price: "600",
//     stock: 12,
//   },
//   {
//     id: 2,
//     name: "Samsung S21",
//     price: "400",
//     stock: 5,
//   },
//   {
//     id: 3,
//     name: "Lenevo Laptop",
//     price: "500",
//     stock: 1,
//   },
//   {
//     id: 4,
//     name: "HP ",
//     price: "800",
//     stock: 22,
//   },
//   {
//     id: 5,
//     name: "MSI Leopard",
//     price: "700",
//     stock: 5,
//   },
//   {
//     id: 6,
//     name: "Honor X8C",
//     price: "450",
//     stock: 5,
//   },
// ];


// let evenProducts = products.filter((product) => product.id % 2 ===0);

// console.log(evenProducts);
















// const users = [
//   {
//     id: 1,
//     name: "Ali",
//     lastName: "Karimov",
//     email: "ali@gmail.com",
//     age: 20,
//   },
//   {
//     id: 2,
//     name: "Vali",
//     lastName: "Aliyev",
//     email: "vali@gmail.com",
//     age: 22,
//   },
//   {
//     id: 3,
//     name: "Hasan",
//     lastName: "Tursunov",
//     email: "hasan@gmail.com",
//     age: 19,
//   },
//   {
//     id: 4,
//     name: "Husan",
//     lastName: "Qodirov",
//     email: "husan@gmail.com",
//     age: 25,
//   },
//   {
//     id: 5,
//     name: "Aziz",
//     lastName: "Rahimov",
//     email: "aziz@gmail.com",
//     age: 21,
//   },
//   {
//     id: 6,
//     name: "Jasur",
//     lastName: "Nazarov",
//     email: "jasur@gmail.com",
//     age: 24,
//   },
//   {
//     id: 7,
//     name: "Sardor",
//     lastName: "Yoqubov",
//     email: "sardor@gmail.com",
//     age: 23,
//   },
//   {
//     id: 8,
//     name: "Bekzod",
//     lastName: "Ergashev",
//     email: "bekzod@gmail.com",
//     age: 26,
//   },
//   {
//     id: 9,
//     name: "Sherzod",
//     lastName: "Rustamov",
//     email: "sherzod@gmail.com",
//     age: 18,
//   },
//   {
//     id: 10,
//     name: "Oybek",
//     lastName: "Sobirov",
//     email: "oybek@gmail.com",
//     age: 27,
//   },
// ];




// let evenProducts = users.filter((users) => users.age >= 20);
// console.log(evenProducts);







// let user = users.sort((a , b) => a.age - b.age )

// console.log(user);









//============================vazifa============================


// const students = [
// { name: "Quincy", percent: 96 },
// { name: "Jason", percent: 84 },
// { name: "Alexis", percent: 100 },
// { name: "Sam", percent: 65 },
// { name: "Katie", percent: 90 },
// { name: "Anna", percent: 75 },
// ];


// function getNamesByGrade(students, grade) {
//   return students
//     .filter((student) => {
//       let g =
//         student.percent >= 85 ? 5 :
//         student.percent >= 70 ? 4 :
//         student.percent >= 60 ? 3 : 0;

//       return g === grade;
//     })
//     .map((student) => student.name);
// }
// console.log(getNamesByGrade(students, 5));
// console.log(getNamesByGrade(students, 4));
// console.log(getNamesByGrade(students, 3));



















//3
// const kvadratlar = arr => arr.map(son => son ** 2);

// console.log(kvadratlar([1, 2, 3, 4, 5]));


















//6

// function yoshFarqi(arr) {
  // arr.sort(function(a, b) {
    // return a.age - b.age;
  // });
// 
  // return arr[arr.length - 1].age - arr[0].age;
// }
// 
// const users = [
  // { name: 'John', age: 13 },
  // { name: 'Mark', age: 56 },
  // { name: 'Rachel', age: 45 },
  // { name: 'Nate', age: 67 },
  // { name: 'Jeniffer', age: 65 }
// ];

// console.log(yoshFarqi(users)); 









//7

// function ajrat(arr) {
//   let juft = arr.filter(num => num % 2 === 0);
//   let toq = arr.filter(num => num % 2 !== 0);

//   return {
//     juft,
//     toq
//   };
// }

// console.log(ajrat([1, 2, 3, 4, 5, 6]));









const products = [
  {
    id: 6,
    name: "Smarthpone",
    price: 12000,
    rating: 4.5,
    discount: 20,
  },
  {
    id: 2,
    name: "Acer",
    price: 10000,
    rating: 4.3,
    discount: 10,
  },
  {
    id: 1,
    name: "Mac book",
    price: 17000,
    rating: 4.7,
    discount: 40,
  },
  {
    id: 4,
    name: "HP",
    price: 21000,
    rating: 4.1,
    discount: 30,
  },
  {
    id: 5,
    name: "Dell",
    price: 35000,
    rating: 4.9,
    discount: 30,
  },
];


//8

const byId = [...products].sort((a, b) => a.id - b.id);

console.log(byId);

const byName = [...products].sort((a, b) =>
  a.name.localeCompare(b.name)
);

console.log(byName);
const byPrice = [...products].sort((a, b) =>
  a.price - b.price
);

console.log(byPrice);
const byDiscount = [...products].sort((a, b) =>
  b.discount - a.discount
);

console.log(byDiscount);









//9

const bestProduct = [...products].sort(
  (a, b) => b.rating - a.rating
)[0];

console.log(bestProduct);











//10

const cheapestProduct = [...products].sort(
  (a, b) => a.price - b.price
)[0];

console.log(cheapestProduct);









//11

const names = products.map(product => product.name);

console.log(names);








//12

const productName = products.find(
  product => product.id === 5
).name;

console.log(productName);









//13

const filteredProducts = products.filter(
  product => product.id !== 4
);

console.log(filteredProducts);
