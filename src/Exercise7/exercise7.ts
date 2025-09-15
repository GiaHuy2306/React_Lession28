type Callback = (element: number, index: number, array: number[]) => void;

function myForEach (numbers: number[], callback: Callback): void {
    for (let i = 0; i < numbers.length; i++) {
        callback(numbers[i] as number, i, numbers);
    }
}

const arr = [1, 2, 3, 4, 5];

myForEach(arr, (element, index, array) => {
    console.log(`Vi trí: ${index} | Phần tử: ${element} | Mảng: ${array}`);
})