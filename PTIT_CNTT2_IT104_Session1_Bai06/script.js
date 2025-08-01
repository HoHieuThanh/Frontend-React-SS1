function createUser(name, age = 18, role = "user") {
    return {
        name: name,
        age: age,
        role: role
    };
}
const user1 = createUser("Nguyễn Văn A");
const user2 = createUser("Trần Văn B", 19, "Dev");
console.log(`${user1.name}, ${user1.age}, ${user1.role}`);
console.log(`${user2.name}, ${user2.age}, ${user2.role}`);
