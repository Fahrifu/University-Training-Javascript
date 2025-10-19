// Task 1
console.log("Task 1")

const numbers = [42, 4, 2, 0, 4, 5, 21, 54, 23, 10];

for (let i = 0;  i < numbers.length; i++) {
    console.log(`#${i} => ${numbers[i]}`);
}

// Task 2
function insertAt(arr, index, value) {
    const output = [];
    for (let i = 0; i < index && i < arr.length; i++) {
        output[output.length] = arr[i];
    }

    for (let i = arr.length; i < index; i++) {
        output[output.length] = undefined;
    }

    output[output.length] = value;

    for (let i = index; i < arr.length; i++) {
        output[output.length] = arr[i];
    }
    return output;
}

// Task 3
function sliceManual(arr, start, end) {
    const output = [];
    let e;
    let s;

    if (end == null || end > arr.length) {
        e = arr.length;
    } else {
        e = end
    }

    if (start < 0) {
        s = 0;
    } else {
        s = start;
    }

    for (let i = s; i < e && i < arr.length; i++) {
        output[output.length] = arr[i];
    }
    return output;
}

// Task 4
function merge(a, b) {
    const output = [];
    for (let i = 0; i < a.length; i++) {
        output[output.length] = a[i];
    }
    for (let i = 0; i < b.length; i++) {
        output[output.length] = b[i];
    }
    return output
}

// Task 5
function frequencyCount(items) {
    const frequency = {};
    for (let i = 0; i < items.length; i++) {
        const key = items[i];
        if (frequency[key] == null) {
            frequency[key] = 1;
        } else {
            frequency[key] = frequency[key] + 1;
        }
    }
    return frequency;
}

// Task 6

function firstIndexOf(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}

// Task 7
function removeAll(arr, target) {
    const output = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== target) {
            output[output.length] = arr[i];
        }
    }    
    return output;
}

// Task 8
function chunk(arr, size) {
    const output = [];
    if (size <= 0) {
        return output;
    }
    let bucket = [];
    for (let i = 0; i < arr.length; i++) {
        bucket[bucket.length] = arr[i];
        if (bucket.length === size) {
            output[output.length] = bucket;
            bucket = [];
        }
    }
    if (bucket.length > 0) {
        output[output.length] = bucket;
    }
    return output;
}

// Task 9
function reverseString(s) {
    let output = "";
    for (let i = s.length - 1; i >= 0; i--) {
        output += s[i];
    }
    return output;
}

// Task 10
function isPalindrome(s) {
    let clean = "";
    for (let i = 0; i < s.length; i++) {
        const checker = s[i];
        if (checker !== " ") {
            clean += checker.toLowerCase();
        }
    }
    for (let i = 0; i < clean.length / 2; i++) {
        const j = clean.length - 1 - i;
        if (clean[i] !== clean[j]) {
            return false;
        }
    }
    return true;
}

// Task 11
function fib(n) {
    const output = [];
    if (n <= 0) {
        return output;
    }
    output[output.length] = 0;

    for (let i = 1; i < n; i++) {
        if (i === 1) {
            output[output.length] = 1;
        } else {
            output[output.length] = output[i - 1] + output[i - 2];
        }
    }
    return output;
}

// Task 12
function simulateDiceRolls(trials) {
    const rolls = [];
    for (let i = 0; i < trials; i++) {
        const face = Math.floor(Math.random() * 6) + 1;
        rolls[rolls.length] = face;
    }
    return rolls;
}

function diceFrequencies(rolls){
    const frequency = [0, 0, 0, 0, 0, 0]
    for (let i = 0; i < rolls.length; i++) {
        const face = rolls[i];
        if (face >= 1 && face <= 6) {
            frequency[face - 1] = frequency[face - 1] + 1;
        }
    }
    return frequency
}

// Task 13
function wordsFromText(text) {
    const words = [];
    let current = "";
    let inWord = false;

    for (let i = 0; i < text.length; i++) {
        const character = text[i];
        if (character === " ") {
            if (inWord) {
                words[words.length] = current;
                current = "";
                inWord = false;
            }
        } else {
            current += character;
            inWord = true;
        }
    }
    if (inWord) {
        words[words.length] = current;
    }

    let longest = "";
    let longestIndex = -1;
    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
            longestIndex = i;
        }
    }
    console.log("Longest word is", longest, "at Index", longestIndex);
    return words;
}

//--------------------------------------Testing Zone------------------------------------------
console.log("\n Task 2")
console.log(insertAt([1,2,3,4], 2, 99))
console.log(insertAt([1,2,3,4], 10, 99))

console.log("\n Task 3")
console.log(sliceManual([10, 20, 30, 40, 50], 1, 4));
console.log(sliceManual([10, 20, 30,], 0));

console.log("\n Task 4")
console.log(merge([1,2], [3,4,5]));

console.log("\n Task 5")
const frequencyCountTest = ["a","b","a","a","b","c"];
console.log(frequencyCountTest)
console.log(frequencyCount(frequencyCountTest));

console.log("\n Task 6")
console.log(firstIndexOf(["x","y","z","y"], "y"));
console.log(firstIndexOf(["x","y","z"], "a"));

console.log("\n Task 7")
console.log(removeAll([1,2,3,2,4,2,5], 2));

console.log("\n Task 8")
console.log(chunk([1,2,3,4,5,6,7], 3));

console.log("\n Task 9")
console.log(reverseString("hello"));

console.log("\n Task 10")
console.log(isPalindrome("Never odd or even"));
console.log(isPalindrome("Hello")); 

console.log("\n Task 11")
console.log(fib(1));
console.log(fib(3));
console.log(fib(8));

console.log("\n Task 12")
const rolls = simulateDiceRolls(50);
const frequency = diceFrequencies(rolls);
console.log("Rolls:", rolls);
console.log("Frequencies for faces 1..6:", frequency);

console.log("\n Task 13")
console.log(wordsFromText("   multiple   spaces   here please   "));
