"use strict";
let printStuden = (student) => {
    console.log(`Tên tôi là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email}`);
};
let student = {
    name: "minh",
    age: 12,
    email: "@gmali.com",
};
printStuden(student);
