function outerFunction () {
    function innerFunction () {
        console.log("This is the inner function");
    }
    return innerFunction;
}

const result = outerFunction();
// result(); // This is the inner function
// console.log('In the Outside: ', result);


// closure --> closed environment --> rahim is a closed environment & karim is another closed environment
function counter (owner) {
    let count = 0;
    function increment () {
        count = count + 1;
        console.log('Value of counter ', owner, count);
    }
    return increment;
}

const rahimCounter = counter('Rahim');
rahimCounter(); // Value of counter  Rahim 1
rahimCounter(); // Value of counter  Rahim 2
rahimCounter(); // Value of counter  Rahim 3
rahimCounter(); // Value of counter  Rahim 4

const karimCounter = counter('Karim');
karimCounter(); // Value of counter  Karim 1
karimCounter(); // Value of counter  Karim 2

rahimCounter(); // Value of counter  Rahim 5
rahimCounter(); // Value of counter  Rahim 6

// const count1 = counter();
// count1(); // Value of counter 1
// count1(); // Value of counter 2
// count1(); // Value of counter 3
// count1(); // Value of counter 4
// console.log(count1);
