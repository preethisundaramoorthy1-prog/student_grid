// import Student from './Student_details/Student'
// import Studentgrid from './Student_details/Studentgrid'

// export default function App() {
//   let display ="grid";
//   return (
//     <div>
//       {display==="grid"?<Studentgrid/>:<Student/>}
//       </div>
//   );
// }
// import {useState} from "react";
// export default function App(){
//   let[counter,setCounter]=useState(1);
//   function handleClick(){
//     setCounter(counter+1)
//   }
//   function handClick(){
//     setCounter(counter-1)
//   }
//   return(
//     <div>
//       {counter}
//       <button onClick={handleClick}>+</button>
//       <button onClick={handClick}>-</button>
//     </div>
//   );
// }
// import { useState } from "react";
// import Studentgrid from "./Student_details/Studentgrid";
// import Student from "./Student_details/Student";
// import data from "./data/Student_details.json";
// export default function App(){
//   const[view,setView] = useState('grid')
//   return(
//     <div>
//       <button onClick ={()=>{setView("grid")}}>grid</button>
//       <button onClick={()=>{setView("table")}}>table</button>
//       {view==="grid" && <Studentgrid data = {data}/>}
//       {view==="table" && <Student data ={data}/>}
//     </div>
//   )
// }
// import Reg from './Student_details/Reg';

// export default function App(){
//   return(
//    <Reg/>
//   )
// }
import Studentgrid from "./Student_details/Studentgrid";
import data from './data/Student_details.json'
import { useState } from "react";
import Student from "./Student_details/Student";
export default function App() {
  const [view, setView] = useState('grid')
  const [search, setSearch] = useState('')
  const [filteredData, setFilteredData] = useState(data)
  const handleNameChange = (e) => {
    setSearch(e.target.value)
    setFilteredData(
      data.filter(
        (val) => val.name.toLowerCase().includes(e.target.value)
      )
    )
  }
  return (
    <div>
      <form>
        <input
          type="text"
          placeholder="search by name"
          onChange={handleNameChange}
          name={search}
        />
      </form>
      <button onClick={() => { setView("grid") }}>grid</button>
      <button onClick={() => { setView("table") }}>table</button>
      {view === "grid" && <Studentgrid data={filteredData} />}
      {view === "table" && <Student data={filteredData} />}
      
    </div>
  )
}
