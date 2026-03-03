// primitive datatypes: null number boolean bigInt string symbols udefined

let a= null;
let b= 14;
let c= true;
let d= BigInt(1000);
let e= "sumer";
let f= Symbol("I am symbol")
let g= undefined;

console.log(typeof a);
console.log(typeof b);
console.log(typeof c);
console.log(typeof d);
console.log(typeof e);
console.log(typeof f);
console.log(typeof g);

const item = {
    "sumer": 14,
    "bagwan": null,
    "farhat": undefined,
    "sum": "name"
}

console.log(item["sumer"]);
