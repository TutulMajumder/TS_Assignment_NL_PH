//Problem 1
const arrayOfNumber:number[]=[1,2,3,4,5,6];

function filterEvenNumbers(array:number[]):number[]{
    return array.filter(element=>element%2===0);
}

filterEvenNumbers(arrayOfNumber);


//Problem 2
const name:string="typescript";

function reverseString(str:string):string{
    return str.split("").reverse().join("");
}

reverseString(name);

//Problem 3
type StringOrNumber=string|number;

function checkType(input:StringOrNumber):string{
    if(typeof input ==="string")
    {
        return "String";
    }
    else
    {
        return "Number";
    }
}

checkType("Hello");
checkType(42);

//Problem 4

type User={
    id:number;
    name:string;
    age:number;
};
const user:User={
    id:1,
    name:"John Doe",
    age:21
};

function getProperty<X,Y extends keyof X>(obj:X,key:Y):X[Y]{
    return obj[key];
}

getProperty(user, "name");


//Problem 5
interface Book{
    title:string;
    author:string;
    publishedYear:number;
}
interface iReadStatus extends Book{
    isRead:boolean;
}

const myBook:Book={ 
    title: "TypeScript Guide", 
    author: "Jane Doe", 
    publishedYear: 2024 
};

function toggleReadStatus(book:Book,isRead:boolean=true):iReadStatus{
    return {
        title:book.title,
        author:book.author,
        publishedYear:book.publishedYear,
        isRead:isRead};
}

toggleReadStatus(myBook);


//Problem 6

class Person{
    name:string;
    age:number;

    constructor(name:string,age:number){
        this.name=name;
        this.age=age;
    }
}

class Student extends Person{
    grade:string;

    constructor(name:string,age:number,grade:string){
        super(name,age);
        this.grade=grade;
    }

    getDetails(){
        console.log(`Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`);
    }
}

const student=new Student("Alice",20,"A");
student.getDetails();

//Problem 6

const arr1:number[]=[1,2,3,4,5];
const arr2:number[]=[3,4,5,6,7];

function getIntersection(arr1:number[],arr2:number[]):number[]{
    return arr1.filter(element=>arr2.includes(element));
}
getIntersection(arr1, arr2);