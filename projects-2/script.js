
// function calculateBMI(e){
//     // console.log(e);
//     e.preventDefault();
//     const weight = document.getElementById('weight').value;
//     const height = document.getElementById('height').value;

//     // Validate weight
//     if (!weight || weight <= 0 || isNaN(weight)) {
//         alert('Please enter a valid weight');
//         return;
//     }
//     if (!height || height <= 0 || isNaN(height)) {
//         alert('Please enter a valid height');
//         return;
//     }

//     const heightInMeters = height / 100;
//     const bmi = weight / (heightInMeters * heightInMeters);

//     document.getElementById('bmiResult').textContent = `Your BMI ${bmi.toFixed(2)}`;
//     const categoryEl = document.getElementById('bmiCategory');
//     categoryEl.className = 'category';

//     if (bmi < 18.5) {
//         categoryEl.textContent = "Underweight";
//         categoryEl.classList.add("underweight");
//     } else if (bmi >= 18.5 && bmi < 24.9) {
//         categoryEl.textContent = "Normal Weight";
//         categoryEl.classList.add("normal");
//     } else if (bmi >= 25 && bmi < 29.9) {
//         categoryEl.textContent = "Overweight";
//         categoryEl.classList.add("overweight");
//     } else {
//         categoryEl.textContent = "Obese";
//         categoryEl.classList.add("obese");
//     }

// }

// BMI calculate problem solve 

document.querySelector('form').addEventListener('submit', calculateBMI );

function calculateBMI(e){
    e.preventDefault();

    const weight = document.getElementById('weight').value;
    const height = document.getElementById('height').value;

    if(!weight || weight <= 0 || isNaN(weight)){
        alert('please provide a valid weight');
        return;
    }

    if(!height || height <= 0 || isNaN(height)){
        alert('please provide a valid height');
        return;
    }
    //  Convert height from cm to meters
    const heightInMeters = height / 100;

    //calculate bmi
    const bmi = weight / (heightInMeters * heightInMeters);

    //display bmi
    document.getElementById('bmiResult').textContent = `Your BMI : ${bmi.toFixed(2)}`;

    //get the category element 
    const categoryE1 = document.getElementById('bmiCategory');
    //reset element
    categoryE1.className = 'category';

    // Determine BMI category
    if (bmi < 18.5) {
        categoryE1.textContent = "Underweight";
        categoryE1.classList.add('underweight');
    } else if (bmi >= 18.5 && bmi < 24.9) {
        categoryE1.textContent = "Normal Weight";
        categoryE1.classList.add('normal');
    } else if (bmi >= 25 && bmi < 29.9) {
        categoryE1.textContent = "Overweight";
        categoryE1.classList.add('overweight');
    } else {
        categoryE1.textContent = "Obese";
        categoryE1.classList.add('obese');
    }

}






