// Người dùng nhập số n
let n = parseInt(prompt("Nhập một số nguyên n:"));

console.log("===== CÂU 1 =====");

// Kiểm tra chẵn / lẻ
if (n % 2 === 0) {
    console.log(`Số ${n} là số chẵn`);
} else {
    console.log(`Số ${n} là số lẻ`);
}

// Kiểm tra dương / âm / bằng 0
if (n > 0) {
    console.log(`Số ${n} là số dương`);
    console.log("Các số từ 1 đến n:");

    for (let i = 1; i <= n; i++) {
        console.log(i);
    }

} else if (n < 0) {
    console.log(`Số ${n} là số âm`);
    console.log("Giá trị n không hợp lệ để tạo dãy số");
} else {
    console.log("n bằng 0");
    console.log("Giá trị n không hợp lệ để tạo dãy số");
}

console.log("===== CÂU 2 =====");

let tongFizz = 0;

for (let i = 1; i <= 50; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } 
    else if (i % 3 === 0) {
        console.log("Fizz");
        tongFizz += i;
    } 
    else if (i % 5 === 0) {
        console.log("Buzz");
    } 
    else {
        console.log(i);
    }
}

console.log("Tổng các số in ra 'Fizz' là:", tongFizz);
