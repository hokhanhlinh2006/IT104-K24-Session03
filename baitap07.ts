function removeDuplicates(input: string): string {
    let result: string = "";
    let seenChars: Set<string> = new Set();

    for (let char of input) {
        if (!seenChars.has(char)) {
            result += char;
            seenChars.add(char);
        }
    }
    return result;
}
let input1: string = "banana";
let input2: string = "hello world";

console.log("Input:", input1);
console.log("Output:", removeDuplicates(input1)); 

console.log("Input:", input2);
console.log("Output:", removeDuplicates(input2));  
