// function oddAverage(numbers){
//     // console.log(numbers)
//     const odds = [];
//     for(const number of numbers){
//         // console.log(number)
//         if(number % 2 === 1){
//             odds.push(number);
//         }
//     }
//     console.log(odds);

//     //all sum add
//     let sum = 0;
//     for(const num of odds){
//         sum = sum + num;
//     }
//     console.log(sum);

//     //average odd number
//     const count = odds.length;
//     console.log(count);
//     const ave = sum/count;
//     return ave;

// }
// const nums = [2, 5, 21, 89, 44, 51, 101]
// const ave = oddAverage(nums);
// console.log(ave);




// event number
function eventNumber(numbers){
    // console.log(numbers);
    const event = [];
    for(const number of numbers){
        // console.log(number);
        if(number % 2 === 0){
            event.push(number);
        }
    }
    console.log(event);

    let sum = 0;
    for(const num of event){
        sum += num;
    }
    console.log(sum);

}
const num = [1, 2, 32,11, 23, 12, 33, 44, 40]
eventNumber(num);






