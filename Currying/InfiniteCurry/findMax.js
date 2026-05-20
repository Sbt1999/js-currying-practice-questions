// 4) Infinite max → cMax(1)(5)(3)(2)() = 5 (largest number)



function maxInfinteCurry(fn){

    return function curried(...args){

        return function(...nextArgs){

            if(nextArgs.length === 0){
                return args.reduce((a,b) => fn(a,b));
            }

            return curried(...args, ...nextArgs);
        }
    }
}

const max = (a,b) => Math.max(a,b);

const cMax = (maxInfinteCurry(max));

console.log(cMax(10)(2)(7)());
console.log(cMax(1,2,7)());
console.log(cMax(10,2)(7)());
console.log(cMax(10)(2,7)());
