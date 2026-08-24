// function outer(){
//     let outerVar = "i am a outer scope"
//     function inner(){
//         console.log(outerVar)
//     }
//     return inner;
// }
// const closuer = outer()
// closuer()
// closuer()

// function counter(){//1st function outer function create 
//                     //2nd inner function creaate .reutern inner function
//     let count = 0;
//     return function(){
//         count++;
//         console.log(count)
//     }
// }

// const increment = counter();
// increment()
// increment()

    // q1.write a funtion create counter()that 
    // -initialize private variable count=0
    // - return  an object with two methords.
    // ->increment ()- increase conut by 1
    // ->get count()-return current count .
// function createcounter(){
//     let Count = 0;
//     return{
//         increment:function(){
//             Count++;
//         },
//         getCount :function(){
//             return Count;
//         }
//     }
// }
// const counter = createcounter();
// counter.increment();
// counter.increment();
// console.log(counter.getCount())

// 2.
//     function createMessage(msg) {
//         return function(){
//             console.log(msg)
//         }
        
//     }
//     const sayHello = createMessage("hy namaste");
//     sayHello()
// 3.````
    function add(a){
        return function(b){
            return a + b
        }
    }

    const sum = add(5)
    console.log(sum(6))
    
