// 2) Infinite multiply → cMultiply(2)(5)(4)() = 40

function mulInfintecurry(fn){
    return function curried(...args){

        return function(...nextArgs){

          
            if(nextArgs.length === 0){
                return args.reduce((a,b) => fn(a,b));
            }

            return curried(...args, ...nextArgs);
        }
    }
}

const mult = (a,b) => a * b;

const cMul = mulInfintecurry(mult);

console.log(cMul(10)(2)(7)());
console.log(cMul(10,2,7)());
console.log(cMul(10,2)(7)());
console.log(cMul(10)(2,7)());
