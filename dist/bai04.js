"use strict";
let handleUnionType = (values) => {
    if (typeof values == "string") {
        return `${values.length} ký tự`;
    }
    else {
        return values % 2 ? "Đây là số chẵn" : "Đây là số lẻ";
    }
};
console.log(handleUnionType("demo123"));
