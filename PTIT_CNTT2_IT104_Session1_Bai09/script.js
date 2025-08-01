function mergeArray (arr1, arr2){
    let arr = [...arr1, ...arr2];
    arr.sort((a, b) => a - b);
    return arr;
}
let arr = mergeArray([1, 3, 5], [2, 4, 6]);
arr.forEach(element => {
    console.log(element);
    
});