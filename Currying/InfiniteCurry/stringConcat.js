// 5) Infinite string concat → cConcat("Hello")(" ")("Shobhit")() = "Hello Shobhit"


function stringInfinteConcat(fn){

    return function curried(...args){
        return function(...nextargs){
            if(nextargs.length === 0){
                return args.reduce((a,b) => fn(a,b));
            }
            return curried(...args, ...nextargs);
        }
    }
}

const strings = (greet,name) => `${greet}${name}`;

const cConcat = stringInfinteConcat(strings);


console.log(cConcat("Hello")(" ")("Shobhit")(" ")("my")())