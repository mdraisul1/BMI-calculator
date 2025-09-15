// function sayName(){
//     console.log(this.name);
// }

// const user = {
//     name: "raisul",
//     greet: sayName,
// }
// user.greet("islam");
// console.log(sayName());


// function mails(mail){
//     const total = mail * 1760;
//     return total;
// }
// const mail = 13;
// const result = mails(mail);
// console.log(result);


function kiloWord(hours){
    const hr = hours * 460;
    return hr;
}
const kiloHours = 1.5;
const result = kiloWord(kiloHours);
console.log(result);
