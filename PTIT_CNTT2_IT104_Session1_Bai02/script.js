const a = 5
const arr = [1, 2, 3];
arr.push(4);
console.log(...arr);
a = 10;
console.log(a);
// Biến a lỗi bởi vì không thể gán lại giá trị cho hằng số a
// Việc thêm phần tử vào mảng không ảnh hưởng gì bởi có thể thao tác nội dung trong mảng, chỉ lỗi khi gán lại giá trị cả biến mảng arr