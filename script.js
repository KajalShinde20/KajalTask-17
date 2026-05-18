// promise divide function

let divideNumbers = (num1, num2) => {

    return new Promise(function(resolve, reject){

        console.log("Dividing " + num1 + " by " + num2 + "...");



        if(num2 == 0){

            reject("Error: Division by zero is not allowed");
        }

        else{

            let result = num1 / num2;

            resolve("Result: " + result);
        }

    });

};




// case 1

divideNumbers(10, 2)

.then(function(data){

    console.log(data);
})

.catch(function(error){

    console.log(error);
});




// case 2

divideNumbers(20, 4)

.then(function(data){

    console.log(data);
})

.catch(function(error){

    console.log(error);
});




// case 3

divideNumbers(15, 3)

.then(function(data){

    console.log(data);
})

.catch(function(error){

    console.log(error);
});




// case 4

divideNumbers(10, 0)

.then(function(data){

    console.log(data);
})

.catch(function(error){

    console.log(error);
});




// case 5

divideNumbers(50, 5)

.then(function(data){

    console.log(data);
})

.catch(function(error){

    console.log(error);
});