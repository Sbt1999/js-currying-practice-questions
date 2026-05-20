// Infinite Curry


function sumCurry(fn){
    
    return function curried(...args){

        return function(...nextArgs){

            if(nextArgs.length === 0){

                return args.reduce((a,b) => fn(a, b));
            }

            return curried(...args, ...nextArgs);
        }
    }
}

const add = (a,b) => a + b;

const cAdd = sumCurry(add);


console.log(cAdd(1)(2)(3)());
console.log(cAdd(1,2)(3)());
console.log(cAdd(1)(2,3)());
console.log(cAdd(1,2,3)());


const mul = (a,b,c,d) => a * b * c * d;
const cMul = sumCurry(mul);
console.log("Multiply =>", cMul(1)(10)(3)(2)());