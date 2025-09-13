let emptyGreetingArray = Array(7);
let greetingArray = emptyGreetingArray.fill("Hello");
console.log(greetingArray);

let emptyGreetingArray2 = Array(7);
let greetingArray2 = Array(7).fill("Hola", 2, 4);
console.log(greetingArray2);

let emptyNumberArray = Array(5);//make an array of 5 numbers
for (let i = 0; i < emptyNumberArray.length; i++) {
    emptyNumberArray[i] = i * 10; //fills each array index with a number that is the index multiplied by 10
}
console.log(emptyNumberArray);

