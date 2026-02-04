// const emp =
//     {   id:1,
//         Name:"AAAAAA",
//         year:2021,
//         cost:"3l",
//         adderss:{
//             door_no:26,
//             city:"mysore"
//           }
//     }
// console.log(emp);

// let{id,Name,year,cost,adderss:{door_no,city},adderss}=emp

// console.log(id);
// console.log(Name);
// console.log(cost);
// console.log(adderss);
// console.log(door_no);
// console.log(city);

// // exteracing the variables with the help of unique identifier is called destructuring .
// //destructuring of array
// let cars=["polo","swift","vento","bmw"]
// let[c1,c2,c3,c4]=cars
// console.log(c1);

//modules :are used to brake the large cod into small pices.
//it has 2 parts 
//export is used to send the data .
//    named export and default export.
//import is used to get the data .

// import {a,b,goodday,emp as emp1} from './o1.js'
// console.log(a);
// console.log(b);
// goodday();
// let {empName,empId,empAdd}=emp1;
// console.log(empName);


// import {*} from './o1.js'

//in one page we can have n no of export while importing we should use same identyfier.
//we can import all the exported item using *
//default export 
import a from './o1.js'
console.log(a)


// we can have only one default export in a page and multipal named export .while importing a variable we can use any identifier