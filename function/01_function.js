function myName(nam){
    const result = nam;
    return result;
}
// console.log(myName('raisul islam'));

// const newArray = [100, 200, 300, 400, 500];
// function showNewArray(anyObjects){
//     return anyObjects;
// }
// console.log(showNewArray(newArray));

// function friends(numbers){
//     let sum = 0;
//     for(const number of numbers){
//         if(number % 2 === 1){
//             sum = sum + number;
//         }
//     }
//     return sum;
// }
// const num = [5, 10, 15, 18, 21, 24, 29];
// const result = friends(num);
// console.log(result);



// function newArray(numbers){
//     let smallLetter = numbers[0];
//     for(const number of numbers){
//         if(number < smallLetter ){
//             smallLetter = number;
//         }
//     }
//     return smallLetter;
// }
// const nums = [70, 25, 40, 70]
// const result = newArray(nums);
// console.log(result);



// function checkAge(age){
//     // console.log(age);
//     if(age < 18){
//         return 18;
//     }else if(age > 45){
//         return 45;
//     }else{
//         return age;
//     }

// }
// const myAge = 18;
// const result = checkAge(myAge)
// console.log(result);



function friendArray(numbers){
    let sum = 0;
    for(const num of numbers){
        // console.log(num);
        if(num % 4 === 0){
            sum = sum + num;
            // console.log(sum);
        }
    }
    return sum;
}
const fri = [2, 4, 7, 8, 32, 45];
const result = friendArray(fri);
console.log(result);

