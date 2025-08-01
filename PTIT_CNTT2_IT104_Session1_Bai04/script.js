let checkParity = (num) => {
    if(isNaN(num)){
        console.log(`${num} is not number`);
    }else{
        num%2==0 ? console.log(`${num} is even`) : console.log(`${num} is odd`);
    }
}

checkParity('a')
checkParity(2)
checkParity(3)