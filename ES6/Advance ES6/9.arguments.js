function add(num1, num2) {
    // array like object
    console.log('Arguments: ',arguments, arguments[2]); // Arguments:  [Arguments] { '0': 2, '1': 5, '2': 8, '3': 46 } 8
    const args = [...arguments];
    console.log('Args: ', args); // Args:  [ 2, 5, 8, 46 ]
    return num1 + num2;
}

add(2, 5, 8, 46);