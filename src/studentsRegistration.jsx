import './App.css'
export default function StudentsRegister({studentReg}){
    return(
        <div className='student'>
            <h1>Student ID: {studentReg.id}</h1>
            <p>Student Name: {studentReg.name}</p>
            <p>Course Enrolled: {studentReg.enrolledCourse}</p>
            <p>Tution Fees: {studentReg.tutionFee}</p>
        </div>
    )
}