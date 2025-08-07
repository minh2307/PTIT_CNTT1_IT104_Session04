interface student {
  name: string;
  age: number;
  email: string;
}

let printStuden = (student: student) => {
  console.log(
    `Tên tôi là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email}`
  );
};

let student = {
  name: "minh",
  age: 12,
  email: "@gmali.com",
};

printStuden(student);
