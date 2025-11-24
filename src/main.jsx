import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// createRoot(document.getElementById('root')).render(
//   <div>
//     Hello
//   </div>
// )


// const rootElement = document.getElementById('root');

// const h1Element = document.createElement("h1");

// h1Element.textContent = "Hello World!!!";

// rootElement.appendChild(h1Element)

const root = createRoot(document.getElementById('root'))

function HomePage() {
  return <div>
    <Header />
    <h1>Hello World</h1>
    <p>We are super excited to learn in React</p>
    <Footer />
  </div>
}

function Header() {
  return (
    <div>
      <p>We are super excited to learn React Course!</p>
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