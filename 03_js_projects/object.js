// const course = {
//     name: "web development",
//     price: "1000",
//     instructor: "Raisul islam"
// }

// console.log(course.instructor);
// const {instructor: ins, price: pri, name: na} = course;

// console.log(ins);
// console.log(pri);
// console.log(na);



// const book = {
//     name: "js programming",
//     raiter: "Raisul Islam",
//     price: "199"
// }

// console.log(book);

// for(const key in book){
//     const value = book[key];
//     console.log( value);
// }




// const family = {
//     father: "abu taher",
//     mother: "asra begum",
//     mother_tow: "rejina begum",
//     dada:{
//         grand_paa: "gohir uddin mondol",
//         grand_maa: "amiron beoya"
//     },
//     sister:['shuchona', 'ruku', 'eiti', 'tajin'],
//     list:{
//         first: "shuchona aktar",
//         second: "ruku aktar",
//         thad: "eiti aktar",
//         fourth: "raisul islam",
//         five: "tajin aktar"
//     }
// }

// console.log(family);

// for(const key in family){
//     const value = family[key];
//     console.log(key, value);
// }

// const entries = Object.entries(family);
// const entries = Object.entries(family.list);
// console.log(entries);


const article = {
    title: "learning js",
    category: "programming"
}

if('author' in article){
    console.log('author ache');
}else{
    console.log('author nai');
}

if(article.hasOwnProperty('author')){
    console.log('author ache');
}else{
    console.log('author nai');
}

const proto = Object.getPrototypeOf({});
const methods = Object.getOwnPropertyNames(proto);
console.log(methods);






