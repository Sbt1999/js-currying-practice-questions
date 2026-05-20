// 3) Infinite subtract → cSub(100)(10)(5)() = 85


function subInfiniteCurry(fn){

    return function curried(...args){
        return function(...nextArgs){

            if(nextArgs.length === 0){
                return args.reduce((a,b) => fn(a,b));
            }

            return curried(...args, ...nextArgs);
        }
    }
}

const sub = (a,b) => a - b;

const cSub = subInfiniteCurry(sub);


console.log(cSub(10)(2)(7)());
console.log(cSub(10,2,7)());
console.log(cSub(10,2)(7)());
console.log(cSub(10)(2,7)());

