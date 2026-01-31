function Calculator() {
   
    let firstVal = document.getElementById('input-one').value;
    let operators = document.getElementById('operators').value;
    let secondVal = document.getElementById('input-two').value;
    let answer = document.getElementById('answer');    

    let sum;

   
    if (operators == '+') {
        sum = Number(firstVal) + Number(secondVal);
    } else if (operators == '-') {
        sum = firstVal - secondVal;
    } else if (operators == '*') {
        sum = firstVal * secondVal;
    } else if (operators == '/') {
        sum = firstVal / secondVal;
    } else if (operators == '%') {
        sum = firstVal % secondVal; 
    } else if (operators == '**') {
        sum = firstVal ** secondVal; 
    } else {
        alert('Invalid operation');
        return;
    }
    
    
    answer.innerHTML = sum;
}