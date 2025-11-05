import "./App.css";
import Todo from "./todo";
import Food from "./food";
import StudentProgressionForm from "./studentProgression";

// function always capital letter start
// html attributes camel case

function App() {
  // const [count, setCount] = useState(0)

  const time = 50;

  return (
    <>
      <h1>Introduction to React</h1>

      <StudentProgressionForm
        courseName="IPL"
        gradeResult="A+"
        marksResult="90"
        passCourse={true}
      ></StudentProgressionForm>

      <StudentProgressionForm
        courseName="DLC"
        gradeResult="A+"
        marksResult="90"
        passCourse={true}
      ></StudentProgressionForm>

      <StudentProgressionForm
        courseName="JAVA"
        gradeResult="A"
        marksResult="90"
        passCourse={true}
      ></StudentProgressionForm>

      <StudentProgressionForm
        courseName="OOP2"
        gradeResult="F"
        marksResult="90"
        passCourse={false}
      ></StudentProgressionForm>

      <StudentProgressionForm
        courseName="Device LAB"
        gradeResult="I"
        marksResult="90"
        passCourse={false}
      ></StudentProgressionForm>

      <StudentProgressionForm
        courseName="English"
        gradeResult="F"
        marksResult="90"
        passCourse={false}
      ></StudentProgressionForm>

      <Todo task="Learn React" isDone={true} time={time}></Todo>
      <Todo task="Learn JavaScript" isDone={false}></Todo>
      <Todo task="Learn C++" isDone={true} time={time}></Todo>
      <Todo task="Node JS" isDone={false}></Todo>

      <Food foodmenu="Fired Rice" isHungry={true}></Food>
      <Food foodmenu="Mutton Rice" isHungry={true}></Food>
      <Food otherTask="Sleeping" isHungry={false}></Food>
      <Food otherTask="Play Football" isHungry={false}></Food>

      <Person></Person>
      <Sports></Sports>
      <Pet></Pet>
      <Student></Student>
      <Student></Student>
      <Developer name="Abdullah Jarif" language="React JS"></Developer>
      <Developer name="Mustakim Jarif" language="Python Dev"></Developer>
      <Developer name="Papon Karmakar" language="Core JS"></Developer>

      <Device
        type="Laptop"
        name="Asus Vivobook"
        model="Asus Vivobook K51"
        storage="8gb 512gb"
      ></Device>
      <Device
        type="Tablet"
        name="Apple"
        model="Iphone M1"
        storage="8gb 512gb"
      ></Device>
      <Device
        type="Mobile"
        name="Samsung"
        model="Samsung S25"
        storage="8gb 512gb"
      ></Device>

      <Course
        name="JavaScript"
        creditHours="14 weeks"
        examTime="2 hours"
      ></Course>
      <Course
        name="Web Technologies"
        creditHours="14 weeks"
        examTime="2 hours"
      ></Course>
      <Course
        name="Introduction to Programming"
        creditHours="14 weeks"
        examTime="2 hours"
      ></Course>
      <Course
        name="Object Oriented Programming"
        creditHours="14 weeks"
        examTime="2 hours"
      ></Course>

      <Books name="Horror" isbn="25-2506" author="Kazi Nazrul" vol="1"></Books>
      <Books
        name="Romantic"
        isbn="25-2508"
        author="Rabindranath"
        vol="2"
      ></Books>
      <Books
        name="Philosopy"
        isbn="25-2510"
        author="Shekspiareer"
        vol="10"
      ></Books>
    </>
  );
}

function Person() {
  const name = "Jarif";
  const age = 18;

  // inner style to declare inside function
  const innerStyle = {
    margin: "10px",
    padding: "10px",
    border: "3px solid #646cffaa",
    borderRadius: "20px",
  };

  // 2'nd way to React css declar
  return (
    <div style={innerStyle}>
      <h2>Now {name} is in React class</h2>
      <p>This is React Class</p>
      <p>She is {age} years old</p>
      <p>
        {name} age is {age}
      </p>
    </div>
  );
}

function Sports() {
  const name = "Rahim";
  const sports = "football";
  return (
    <div>
      <p>My Name is {name}</p>
      <p>Now I play {sports}</p>
    </div>
  );
}

function Pet() {
  const animal = "cat";
  return (
    <div>
      <p>I have a {animal}</p>
    </div>
  );
}

function Student() {
  const name = "Abdullah";
  const id = "22-46386-1";
  const dept = "FST";

  return (
    <div className="student">
      {/* third way to declare style (css) inside function */}
      <p
        style={{
          color: "rebeccapurple",
        }}
      >
        Name: {name}
      </p>

      <p>ID: {id}</p>
      <p>Department: {dept}</p>
    </div>
  );
}

function Developer(props) {
  console.log(props);

  return (
    <div
      style={{
        margin: "10px",
        padding: "10px",
        cursor: "pointer",
        border: "3px solid rebeccapurple",
        borderRadius: "20px",
      }}
    >
      <h3
        style={{
          color: "#64ffa5aa",
        }}
      >
        Developer Name: {props.name}
      </h3>
      <p>Technology: {props.language}</p>
    </div>
  );
}

// using props
function Device(props) {
  const deviceStyle = {
    margin: "10px",
    padding: "10px",
    border: "3px solid #dced27aa",
    borderRadius: "20px",
  };

  return (
    <div style={deviceStyle}>
      <h3
        style={{
          color: "#646cffaa",
        }}
      >
        Device Type: {props.type}
      </h3>
      <h4>Device Name: {props.name}</h4>
      <p>Model Name: {props.model}</p>
      <p>Storage: {props.storage}</p>
    </div>
  );
}

// using destructring
function Course({ name, creditHours, examTime }) {
  return (
    <div className="student">
      <h3
        style={{
          color: "yellowgreen",
        }}
      >
        Course Name: {name}
      </h3>
      <p>Course Hours: {creditHours}</p>
      <p>Course Exam Time: {examTime}</p>
    </div>
  );
}

function Books({ name, isbn, author, vol }) {
  return (
    <div
      style={{
        margin: "10px",
        padding: "10px",
        border: "3px solid yellowgreen",
        borderRadius: "20px",
        textAlign: "left",
      }}
    >
      <h2
        style={{
          color: "yellow",
        }}
      >
        Books Details
      </h2>
      <h3
        style={{
          color: "red",
        }}
      >
        Book's Name: {name}
      </h3>
      <p>Book's ISBN: {isbn}</p>
      <p>Author's Name: {author}</p>
      <p>Volume: {vol}</p>
    </div>
  );
}
export default App;
