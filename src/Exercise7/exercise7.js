"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function myForEach(numbers, callback) {
    for (let i = 0; i < numbers.length; i++) {
        callback(numbers[i], i, numbers);
    }
}
const arr = [1, 2, 3, 4, 5];
myForEach(arr, (element, index, array) => {
    console.log(`Vi trí: ${index} | Phần tử: ${element} | Mảng: ${array}`);
});
//# sourceMappingURL=exercise7.js.map