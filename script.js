//js assigment 31 to 34
//Q1 : Write a program that displays current date and time in 
//your browser.
// let currentDate = new Date();
// document.write(currentDate);

//Q2 : Write a program that alerts the current month in words. 
//For example December

let month =["january" , "february" , "march" , "april" , "may" , "june" , "july" , "august" , "september" , "october" , "november" , "december"];
let currentDate = new Date();
let currentMonth = month[currentDate.getMonth()];
alert("currentMonth : " + currentMonth);
