function sumArrays(...arrays) {
    const result = [];
    arrays.forEach(array => {
        if (Array.isArray(array)) {
            const sum = array.reduce((start, curr) => start + curr, 0);
            result.push(sum);
        }
    });
    return result;
}
let result = sumArrays([2,2], [3,4,5], [10,20,30,40]);
result.forEach(element => {
    console.log(element);
    
});