//Infinite curry function

function multiplyInfiniteCurry(fn){

    return function curried(acc){

        return function(...args){
            if(args.length === 0){
                return acc;
            }
            const newAcc = fn(acc, ...args);
            return curried(newAcc);
        }
    }
}

// Normalfunction

function multipleNormal(x, y, z){
    return x * y * z;

}

// console.log(multipleNormal(2,5,9));


// so we will convert this into currying function


// This way we call --> multiply(2)(5)(9);

function multiply(x){
    return function(y){
        return function(z){
            return x * y * z;
        }
    }
}


// console.log(multiply(2)(5)(4)); 


// This will be so deep if we have n functions to call so...... (nested curry)

// so we have new concept infinite currying

function multiplyInfinite(x){
    return function(y){
        if(y) {
            return multiplyInfinite(x * y)
        }
       return x;
    }
}
console.log(multiplyInfinite(2, 5)(4)());


//  Producton me aisi abhi call ni krtex
// will see


function multipleByN(x){
    return function(y){
        return x * y;
    }
}


// we will make this using spread and rest operator


