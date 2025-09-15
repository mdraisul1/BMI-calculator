const str = "hello world";
console.log(str.length);

const strUpper = "hello world";
console.log(strUpper.toUpperCase());

const strInclude = 'hello world';
console.log(strInclude.includes("ho"));


const strReplace = "my name is raisul";
console.log(strReplace.replace("raisul", "islam raju"));

const strSplit = " amar shonar banglar ami tomari varlo barshi ";
const result = strSplit.split('ar').map(part => part.trim());
console.log(result);


