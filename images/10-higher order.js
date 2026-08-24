// function great(name){
//     return"hello"+name;
// }
//     function ProcessUserInput(callback){
//         const name ="ravi"
//         console.log(callback(name))
//     }

// ProcessUserInput(great)
//processuserinpute takes great as a parameter.
// it call great(name)->so processuserinpute is a higer order function.
// Function RETURIN ANOTER Function(CLOSER+HOF) Q2
function multiplier(factor){
    return function(num){
        return num*factor
    }
}
const double = multiplier(2)
console.log(double(5))
// here multipler is higher order function becuase another function inside it.