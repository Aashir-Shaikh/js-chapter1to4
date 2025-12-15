//Chapter 1 | Alerts
//1. Write a script to greet your website visitor using JS alert box.
alert("Assalam-u-Alaikum.!");

//2. Write a script to display following message on your web page:
alert("Error! Please enter a valid password.");

//3. Write a script to display following message on your web page: (Hint : Use line break)
alert("Welcome to JS Land...\nHappy Coding!");

//4. Write a script to display following messages in sequence:
alert("Welcome to Js Land...");
alert("Happy Coding!\n\n🌫️ Prevent this page from creating additional dialogs.");


//Chapter 2 | Variables for string
//1. Declare a variable called username.
var userName = "Ali";
alert(userName);

//2. Declare a variable called myName & assign to it a string that represents your Full Name.
var myName = "Muhammad Aashir";
alert(myName);

//3. Write script to
// a) Declare a JS variable, titled message.
// b) Assign “Hello World” to variable message
// c) Display the message in alert box.
var message = "Hello World";
alert(message);

//4. Write a script to save student’s bio data in JS variables and show the data in alert boxes.
var studentName = "Jhone Doe";
var studentAge = "15 years old";
var studentCourse = "Certified Mobile Application Development";
alert(studentName);
alert(studentAge);
alert(studentCourse);

//5. Write a script to display the following alert using one JS variable:
var pizza = "PIZZA\nPIZZ\nPIZ\nPI\nP";
alert(pizza);

//6. Declare a variable called email and assign to it a string that represents your Email Address(e.g. example@example.com). Show the blow mentioned message in an alert box.(Hint: use string concatenation)
var email = "example@example.com";
alert("My email address is " + email);

//7. Declare a variable called book & give it the value “A smarter way to learn JavaScript”. Display the following message in an alert box:
var book = "A smarter way to learn JavaScript";
alert("I am trying to learn from the book " + book);

//8. Write a script to display this in browser through JS
document.writeln("<h1>Yah! I can write HTML content through JavaScript</h1>");

//9. Store following string in a variable and show in alert and browser through JS
alert("▬▬▬▬▬▬▬▬▬ஜ ۩۞۩ ஜ▬▬▬▬▬▬▬▬▬");
document.writeln("<h1>▬▬▬▬▬▬▬▬▬ஜ ۩۞۩ ஜ▬▬▬▬▬▬▬▬▬</h1>");


//Chapter 3 | Variables for Numbers
//1. Declare a variable called age & assign to it your age. Show your age in an alert box.
var age = 22;
alert("I am " + age + " years old");

//2. Declare & initialize a variable to keep track of how many times a visitor has visited a web page. Show his/her number of visits on your web page. For example: “You have visited this site N times”.
var nmbr_of_visits = 14;
alert("You have visited this site " + nmbr_of_visits + " times.");

//3. Declare a variable called birthYear & assign to it your birth year. Show the following message in your browser:
var birthYear = 2003;
document.writeln("My birth year is " + birthYear);
document.writeln("<p>Data type of my declared variable is number</p>")

//4. A visitor visits an online clothing store www.xyzClothing.com . Write a script to store in variables the following information: a. Visitor’s name b. Product title c. Quantity i.e. how many products a visitor wants to order Show the following message in your browser: “John Doe ordered 5 T-shirt(s) on XYZ Clothing store”.
var visitorName = "Jhon Doe";
var Quantity = 5;
var productTitle = "T-shirt(s)";
var storeName = "XYZ Clothing store";
document.writeln(visitorName + " ordered " + Quantity + " " + productTitle + " on " + storeName + ".")


//Chapter 4 | legal & illegal Variables
//1. Declare 3 variables in one statement.
var a = 10, b = 20, c = 30;
alert(a + b + c);

//2. Declare 5 legal & 5 illegal variable names.
// Legal Variables
var name;
var age1;
var _total;
var $price;
var userName;

//Illegal Variables
// var 1age;      // Cannot start with a number
// var user-name; // Hyphens are not allowed
// var var;       // Reserved keyword
// var user name; // Spaces are not allowed
// var @price;    // Special characters not allowed

// 3. Display this in your browser
// a) A heading stating “Rules for naming JS variables”
// b) Variable names can only contain ______, ______, ______ and ______. For example $my_1stVariable
// c) Variables must begin with a ______, ______ or _____. For example $name, _name or name
// d) Variable names are case _________
// e) Variable names should not be JS _________
document.writeln("<h1>Rules for naming JS variables</h1>")
document.writeln("<p>Variable names can only contain numbers, $ and _. For example $my_1stVariable</p>")
document.writeln("<p>Variables must begin with a Letter, $ or _. For example $name, _name or name</p>")
document.writeln("<p>Variable names are case sensitive</p>")
document.writeln("<p>Variable names should not be JS keywords</p>")