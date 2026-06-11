import { Features } from "tailwindcss"
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Shop from "./components/Shop";
import WineJournal from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Testimonials from "./components/Testimonials";


function App(){
  
  return (
  <div className="min-h-screen bg-slate-950 text-white overflow-hidden">

    <Navbar />
    <Hero />
    <Testimonials/>
    <Shop />
    <Contact />
    <Footer />


  </div>
  );
}










export default App
// function TodoList(){
//   const todos = [
//     {id: 1, text: "Learn JSX"},
//     {id: 2, text: "Understand props"},
//     {id: 3, text: "Master state & events"},
//   ];

//   return(
//     <div>
//       <h2>My React Todos</h2>
//       <ul>
//         {todos.map((todo) =>(
//           <li>{todo.text}</li>
//         ) )}
//       </ul>
//     </div>
//   );
// }
//  function App(){
//   return(
//     <div>
//       <TodoList/>
//     </div>
//   );
//  }
















// function Greeting({name, age}) {

//   return (
//     <h1>
//       hello my name is {name}, and i am {age} years old
//     </h1>
//   );
// // }
// function App (){
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
  
//   function handleChange(event){
//   const value = event.target.value;  
//   setName(value);
//   } 
//   // function toggleGreeting() {
//   //   setShowGreeting(!showGreeting); 
//   // }
//   return(
//     <div>
//       <input type="text" placeholder='name' onChange={handleChange}/>
//       <input type="text" placeholder='email' onChange={handleChange}/>
//       <input type="text" placeholder='password' onChange={handleChange}/>
//       {/* <button onClick={toggleGreeting}>toggleGreeting</button>
//      { showGreeting && <Greeting name = {"pedro"} age = {"24"}/>} */}
//     </div>
//   )
// }

