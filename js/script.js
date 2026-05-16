let classwork = {
    name : "javaScript",
    teacher : "Al-Amin sir",
    duration : "2 hours" ,
}
console.log(classwork .duration);

// the structure  formate 
let { name, members, teacher,duration} = {
    name : "javascript project" ,
    members : 5 ,
    teacher : "Al-amin sir ",
    duration : "4 hours" ,
}
console.log( teacher);

let { student, id, school, address} = {
    student : "Fatema Rahman" ,
    id : 12345 ,
    school :  "Dhaka International School" ,
    address : "Dhaka" ,
}
console.log( student, id,  school, address);

// array 

let name1 = [ "fatema", "rahman", "tuhin", "rabbi"]
console.log(name1 );

let name2 = [ "munni", "iyafat", "inaya", "saiful", "zabed" ]
console.log(name2 [4] , name2 [2]);

// for loop 

let namta = 12;
for (let i= 1; i <= 10; i++) {
    console.log(`${namta} X ${i} = ${namta*i}`);
}



let number =10;
for (let i=1; i <=10; i++){
    console.log(`${number} X ${i} = ${number*i}`);
}
