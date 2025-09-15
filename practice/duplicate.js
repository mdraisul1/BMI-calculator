// function noDuplicate(array){
//     // console.log(array);
//     const unique = [];
//     for(const item of array){
//         // console.log(item);
//         if(unique.includes(item) === false){
//             unique.push(item);
//         }
//     }
//     return unique;
// }
// const student = ['abul', 'kabul', 'cabul', 'babul', 'cabul', 'abul', 'babul'];
// const duplicateArray = noDuplicate(student);
// console.log(duplicateArray);


function singleNumber(array){
    // console.log(array);
    const unique = [];
    for(const items of array){
        // console.log(items);
        if(unique.includes(items) === false){
            unique.push(items);
        }
    }
    unique.sort((a, b) => a - b);
    return unique;
}

const number = [1, 32, 2, 3, 1, 11, 2, 20, 3, 90];
const itemNumber = singleNumber(number);
console.log(itemNumber);

