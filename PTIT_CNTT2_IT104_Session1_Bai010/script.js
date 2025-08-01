const strings = ["eat", "tea", "tan", "ate", "nat", "bat"];
const groupedStrings = {};
strings.forEach(str => {
    const sortedStr = str.split('').sort().join('');
    if (!groupedStrings[sortedStr]) {
        groupedStrings[sortedStr] = [];
    }
    groupedStrings[sortedStr].push(str);
});
const result = Object.values(groupedStrings);
result.forEach(group => {
    console.log(group);
});
