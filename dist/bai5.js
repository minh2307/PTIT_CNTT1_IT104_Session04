"use strict";
let printStaffInfo = (staff) => {
    console.log(`${staff.name}(${staff.age} tuổi), Mã nhân viên: ${staff.employeeId} - phòng: ${staff.department}`);
};
let staff = {
    name: "Nguyen Van A",
    age: 28,
    employeeId: "EMP001",
    department: "Kế toán",
};
printStaffInfo(staff);
