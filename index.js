/*DONE-Write a function that accepts 2 numbers and returns -1 if the first one is smaller than the second, 1 if it is vice versa, and 0 if they are equal.
DONE-Write a function that counts the factorial of a given number. 
DONE-Write a function that accepts three separate digits and makes them a number. For example, 1, 4, and 9 will become 149.
DONE-Write a function that accepts the width and length of a rectangle and calculates its area. If there is only one parameter given, it counts as a square. 
DONE-Write a function that checks if the given number is perfect. A perfect number is a number equal to the sum of all its divisors. For example, the smallest perfect number is 6, which is the sum of 1, 2, and 3.
DONE-Write a function that accepts the min and max values of a range, and only puts out the perfect numbers within that range. Use the previous function to check, if numbers are perfect. 
DONE-Write a function that accepts time (hours, minutes, seconds) and returns a string in the format hh:mm:ss. If the seconds are not given, they should be displayed as 00.
DONE-Write a function that accepts hours, minutes, and seconds and returns that time only in seconds. For example, 1 hour 25 minutes 43 seconds returns 5145 seconds.
DONE-Write a function that accepts the number of seconds, translates it into hours, minutes, and seconds, and returns as a hh:mm:ss string.
DONE-Write a function that counts the difference between the dates. The function accepts 6 parameters that describe 2 dates, and returns them as hh:mm:ss. While solving this problem use the functions from the two previous ones: at first, make the dates in seconds, count the difference in seconds, and translate it back into hh:mm:ss.*/


/*EXAMPLE 10
let userSeconds1 = +prompt('Enter a date(in seconds): ');
let userSeconds2 = +prompt('Enter another date(in seconds): ');

function difference(a, b) {
    let diff = b - a;

    let hours = 0;
    let minutes = 0;
    let seconds = 0;

    for(let i = diff; i >= 3600; i -= 3600) {
        hours++;
        diff -= 3600;
    }

    for(let i = diff; i >= 60; i -= 60) {
        minutes++;
        diff -= 60;
    }

    seconds = diff;

    alert('The difference is: ' + hours + ':' + minutes + ':' + seconds);
}

difference(userSeconds1, userSeconds2);*/



/*EXAMPLE 9
let userHour = +prompt('Enter the amount of hours: ');
let userMinute = +prompt('Enter the amount of minutes: ');
let userSeconds = +prompt('Enter the amount of seconds: ');

function hours(h, m, s){
    let transform = h + (m / 60) + (s / 3600);

    alert('In total: ' + transform + ' hours have passed');
}

hours(userHour, userMinute, userSeconds);*/


/*EXAMPLE 8
let userHour = +prompt('Enter the amount of hours: ');
let userMinute = +prompt('Enter the amount of minutes: ');
let userSeconds = +prompt('Enter the amount of seconds: ');

function seconds(h, m, s) {
    let transform = (3600 * h) + (60 * m) + s;

    alert('In total: ' + transform + ' seconds have passed!');

}

seconds(userHour, userMinute, userSeconds);*/

/*EXAMPLE 7
let userHour = prompt('Enter the current hour: ');
let userMinute = prompt('Enter the current minute: ');
let userSecond = prompt('Enter the current second: ');

function time(hour, minute, seconds) {
    if(seconds == ''){
        alert('The current time is: ' + hour + ':' + minute + ':00');
    } else {
        alert('The current time is: ' + hour + ':' + minute + ':' + seconds);
    }
}

time(userHour, userMinute, userSecond);*/


/*EXAMPLE 6
let min = +prompt('Enter the smallest value in a range: ');
let max = +prompt('Enter the biggest value in a range: ');

function perfection(a, b) {
    for (let num = a; num <= b; num++) {
        let sum = 0;

        for (let i = 1; i < num; i++) {
            if (num % i == 0) {
                sum += i;
            }
        }

        if (sum == num) {
            alert(num + ' is a Perfect number!');
        }
    }
}

perfection(min, max);*/


/*EXAMPLE 5
let userInput = +prompt('Give me a number: ');

function perfect(a) {
    let sum = 0;
    for(i = a-1; i >= 1;i--) {
        if(a % i == 0) {
            sum += i;
        }
    }
    if(sum == a) {
        alert(a + ' is a Perfect number!')
    }else {
        alert(a + ' is not a perfect number');
    }
}

perfect(userInput);*/

/*EXAMPLE 4
let userWidth = +prompt('Enter width of a rectangle: ');
let userLength = +prompt('Enter length of a rectangle: ');

function calcArea(a, b) {
    let area;
    if(b == '') {
        area = a * a;
        alert('Area of the square is: ' + area);
    }else if(a == '') {
        area = b * b;
        alert('Area of the square is: ' + area);
    } else if(a == b) {
        area = a * b;
        alert('Area of the square is: ' + area);
    }else {
        area = a * b;
        alert('Area of the rectangle is: ' + area);
    }
}

calcArea(userWidth, userLength);*/

/*EXAMPLE 3
let userInput1 = +prompt('Enter a number: ');
let userInput2 = +prompt('Enter another number: ');
let userInput3 = +prompt('Enter one more number: ');

function together(a,b,c) {
    let togetherVariable = a + '' + b + ''+ c;
    alert('The number you have entered is: ' + togetherVariable);
}

together(userInput1, userInput2, userInput3)*/


/*EXAMPLE 2
let userInput = +prompt('Enter a number: ');

function factorial(a) {
    let product = 1;
    for(let i = a; i >= 1; i--) {
        product*= i;
    }
    alert(product);
}

factorial(userInput);*/

/*EXAMPLE 1
let A = +prompt('Enter a number: ');
let B = +prompt('Enter another number: ');

function comparison(a,b) {
    let compare;

    if(a > b) {
        compare = 1;
    } else if(a < b) {
        compare = -1;
    } else {
        compare = 0;
    }
    alert(compare);
}

comparison(A,B);*/