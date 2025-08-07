const processInput = (input: string | number | boolean) => {
  if (typeof input == "string") {
    let result = input.match(/[a-zA-Z]/g);
    console.log(`${result?.length} ký tự chữ cái`);
  } else if (typeof input == "number") {
    console.log(input ** 2);
  } else {
    if (input) {
      console.log("Giá trị là true - tiến hành xử lý");
    } else {
      console.log("Giá trị là false - dừng xử lý");
    }
  }
};

processInput("abc123!");
