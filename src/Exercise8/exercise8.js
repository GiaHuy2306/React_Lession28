"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function myFilter(numbers, value, callback) {
    const result = [];
    for (let i = 0; i < numbers.length; i++) {
        if (callback(numbers, numbers[i], i) && numbers[i] === value) {
            result.push(numbers[i]);
        }
    }
    return result;
}
const numbers = [1, 2, 3, 4, 5, 1];
const found = myFilter(numbers, 1, (array, element, index) => {
    return element > 0;
});
console.log(found);
//# sourceMappingURL=exercise8.js.map