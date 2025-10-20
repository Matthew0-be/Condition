// An Algorithm That Ensures All Address Labels Are Transformed To Lowercase Before Processing

const convertToLowercase = () => {
    const address = document.getElementById('address').value;
    const lowerCaseAddress = address.toLowerCase();
    if (address == '') {
        alert('fill in the space(S)')
    } else {
        showAnswer.innerHTML = lowerCaseAddress
    }
}

const removeExtraSpaces = () => {
    const essay = document.getElementById('essay').value;
    const extraSpace = essay.trim().replace(/\s+/g, ' ');
    if (essay == '') {
        alert('Write Your comment')
    } else {
        showResult.innerHTML = extraSpace
    }
}

const checkBMI = () => {
    if (height.value == '' || weight.value == '') {
        alert('Fill in the empty space(S)')
    } else {
        console.log(height.value, weight.value);
        const formula = Number(weight.value) / (Number(height.value) ** 2)
        console.log(formula);
        if (formula < 18.5) {
            showStatus.innerHTML = "You are underweight, you need to eat more"
        } else if (formula >= 18.5 && formula <= 24.9) {
            showStatus.innerHTML = "You are healthy, keep it up"
        } else if (formula >= 25 && formula <= 29.9) {
            showStatus.innerHTML = "You are overweight, keep it down"
        } else if (formula >= 30) {
            showStatus.innerHTML = "You are obese, visit an hospital ASAP"
        }
    }
}



// const originalString = 'No.5, Ajalekoko Street, Mile 10, lagos State, Nigeria';
// const lowerCaseString = originalString.toLowerCase();

// console.log(lowerCaseString);


// const convertToLowercase = () => {
//     const address = prompt('Enter the address:');

//     if (address === '' || address === null) {
//         alert('Please enter an address!');
//     } else {
//         const lowerCaseAddress = address.toLowerCase();
//         console.log(lowerCaseAddress);

//         // Optional feedback to the user
//         alert(`Converted Address:\n${lowerCaseAddress}`);
//     }
// };

// const checkBMI = () => {
//     if (height.value == '' || weight.value == '') {
//         alert('Fill in the empty space(S)')
//     } else {
//         console.log(height.value, weight.value);
//         const formula = Number(weight.value) / (Number(height.value) ** 2)
//         console.log(formula);
//         if (formula < 18.5) {
//             showStatus.innerHTML = "You are underweight, you need to eat more"
//         } else if (formula >= 18.5 && formula <= 24.9) {
//             showStatus.innerHTML = "You are healthy, keep it up"
//         } else if (formula >= 25 && formula <= 29.9) {
//             showStatus.innerHTML = "You are overweight, keep it down"
//         } else if (formula >= 30) {
//             showStatus.innerHTML = "You are obese, visit an hospital ASAP"
//         }
// }
// }