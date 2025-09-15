// const colorBox = document.querySelectorAll('.bg-main span');
// const body = document.querySelector('body');


// colorBox.forEach(box => {
//     console.log(box);
//     box.addEventListener('click', (e) => {
//         console.log(e);
//         console.log(e.target);
//         if(e.target.id === 'red'){
//             body.style.backgroundColor = e.target.id
//         } else if(e.target.id === 'blue'){
//             body.style.backgroundColor = e.target.id
//         }else if(e.target.id === 'white'){
//             body.style.backgroundColor = e.target.id
//         }else if(e.target.id === 'yellow'){
//             body.style.backgroundColor = e.target.id
//         }
//     } )
// })


const colorBox = document.querySelectorAll('.bg-main span');
const body = document.body;

colorBox.forEach(box => {
    // console.log(box);
    box.addEventListener('click', (e) => {
        // console.log(e);
        const color = e.target.id;
        body.style.backgroundColor = color;
    })
})
