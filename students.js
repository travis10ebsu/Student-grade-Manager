const students = [
    {name: "Ebsa" , bio: 99, phy: 81, chem: 87, geo: 87 },
    {name: "Keneni" ,bio: 60 ,  phy: 45 , chem: 100 , geo: 87},
    {name: "Lemi" , bio: 10 , phy: 23 , chem: 67, geo: 3},
    {name: "Kaku" , bio: 87 , phy: 55 , chem: 96 , geo: 70}
];



    function averageCalculator(student)
    {

        const total = student.bio + student.phy + student.chem + student.geo ;
        return total / 4 ;
    }


function gradeCalculator(average)
{

if(average >=85)
{
    return "A";
}

else if (average >=75)
{
    return "B";
}

else if(average >= 50)
{
    return "C"
}

else {
    return "F";
}


}


console.log("==Student Report==")


    for(let i = 0 ; i < students.length ; i ++)
    {

const student = students[i];
const average = averageCalculator(student);
const grade = gradeCalculator(average);

console.log(`Name: ${student.name}  | Average ${average.toFixed(1)}   | Grade ${grade}`);

    }
    

const passedStudents =students.filter((passed) => averageCalculator(passed) >=50);
const passedstudentsName =passedStudents.map((pname) => pname.name);

const failedStudents = students.filter((fail) => averageCalculator(fail) <50);
const failedstudentsName = failedStudents.map((fail) => fail.name);

console.log("PASSED STUDENTS" , passedstudentsName);
console.log("FAILED STUDENTS" , failedstudentsName);



const totalAverage = students.reduce((total , student) => {


return total + averageCalculator(student);

},0
)

const classAverage = totalAverage / students.length;
console.log("CLASS AVERAGE ", classAverage.toFixed(2));

console.log("==this is the end===");