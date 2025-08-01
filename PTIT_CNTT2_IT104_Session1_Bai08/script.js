function insertArray(arr1, arr2, position) {
    if (position < 0 || position > arr1.length) {
        console.log("Vị trí không hợp lệ.");
        return;
    }
    const result = [...arr1.slice(0, position), ...arr2, ...arr1.slice(position)];
    console.log(result);
}
insertArray([1, 2, 3], [4, 5], 1); 
insertArray([1, 2, 3], [4, 5], 5); 
insertArray(['a', 'b', 'c'], ['d', 'e'], 2);