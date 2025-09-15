type Callback = (array: number[], element: number, index: number) => boolean;

function myFilter (numbers: number[], value: number, callback: Callback): number[] {
    const result: number[] = [];
    for (let i = 0; i < numbers.length; i++) {
        if (callback(numbers, numbers[i] as number, i) && numbers[i] === value) {
            result.push(numbers[i] as number);
        }
    }
    return result;
}
const numbers = [1, 2, 3, 4, 5, 1];

const found = myFilter(numbers, 1, (array, element, index)=>{
    return element > 0;
});

console.log(found);
