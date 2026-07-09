// Arrays + funstions + spread operator

function arraySum (arr: number[]): void {
    var sum: number = 0;
    for (var i: number = 0; i < arr.length; i++) {
        sum += arr[i];
    }    
    console.log("Sum: " + sum)    
}

var arr1: number[] = [5, 4, 2, 6];
arraySum(arr1);

var arr2: number[] = [5, 4, 2, 6, 10]
arraySum(arr2);

var arr5: number[] = [5, 4, 2, 6, 10, 10]

let arrSum5: void = arraySum(arr5);

arrSum5;

function arraySumSave (arr: number[]): number {
    var sum: number = 0;
    for (var i: number = 0; i < arr.length; i++) {
        sum += arr[i];
    }    
    return sum;
}

var arr6: number[] = [5, 4, 2, 6, 10, 10, 10]

let arrSum6: number = arraySumSave(arr6);

console.log("Sum: " + arrSum6);

function arrSumSpreadOp (...arr: number[]) {
    var sum: number = 0;
    for (var i: number = 0; i < arr.length; i++) {
        sum += arr[i];
    }    
    console.log("Sum: " + sum)    
}

var arr5: number[] = [5, 4, 2, 6, 40]
arrSumSpreadOp(...arr5);

// Objects

const cust2 = {
    name: "Tobi",
    surname: "Gants",
    status: "Active"
}
// Cycle through all the properties for the object
for (var prop in cust2) {
    if (cust2.hasOwnProperty(prop)) {
        console.log(prop);
    }
}