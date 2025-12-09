import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./style.css"; //same directory tei vayere euta 
const courseName = "React JS";
const lectureCount = 11;
const isActive = true;
import logo from "./images/react.png";
// createRoot(document.getElementById('root')).render(
//   <div>
//     Hello
//   </div>
// )


// const rootElement = document.getElementById('root');

// const h1Element = document.createElement("h1");

// h1Element.textContent = "Hello World!!!";

// rootElement.appendChild(h1Element)

const root = createRoot(document.getElementById('root'));

const pageStyle = {
  textAlign: "center",
  backgroundColor: "lightgray",
  padding: "10px"
};

function HomePage() {
  return <div>
    <Header />
    <h1>Hello World</h1>
    {/* <p className="customHeading">We are super excited to learn in React</p> */}
    <p>We are super excited to learn in React</p>
    <h3>Topics to Learn in {courseName} Course</h3>
    <p>Lecture Count - {lectureCount}</p>
    <p>Is Active: {isActive ? "Active" : "InActive"}</p>
    <ul>
      <li>
        JSX
      </li>
      <li>Components</li>
      <li>Routing</li>
      <li>State Management</li>
    </ul>
    <div>
      Enter Task: <input type="text" maxLength={6} disabled={isActive}></input>
    </div>
    <Footer />
  </div>
}

function Header() {
  return (
    <div className="pt-2 text-center">
      <img src={logo} style={{ width: "50px" }} />
      {/* <h1 style={{ textAlign: "center", backgroundColor: "lightgray", padding: "10px" }}>We are super excited to learn React Course!</h1> */}
      {/* <h1 style={pageStyle} className="text-success">We are super excited to learn React Course!</h1> */}
      <h1 className="text-success">We are super excited to learn React Course!</h1>
      <span className="text-success">Welcome to the React Course</span>
    </div>
  )
}
function Footer() {
  return (
    <div>
      <p>Made with Love by XYZ</p>
    </div>
  )
}
root.render(
  <div>
    <HomePage />
  </div>
)
// root.render(
//   homePage()
// )

// function homePage(){
//   return <h1>Hello World!</h1>
// }

// createRoot(document.getElementById('root')).render(
//   homePage()
// )

// createRoot(document.getElementById('root')).render(
//   <h3>Hello</h3>
// )