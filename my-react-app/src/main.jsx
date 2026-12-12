import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import User from './User';
import Football from './Eventfun.jsx';
import Goal from './Conditional.jsx'
import Myform from './Forms.jsx';
import UserText from './Forms.jsx';
import MultipleInputs from './MultipleForms.jsx'


//JSX element
const myelement = (<table><tr><th>Name</th></tr><tr><td>Sakthi</td></tr><tr><td>Arun</td></tr> </table>)


const fruits = ['Apple', 'Banana', 'Cherry']
function FruitList() {
  return (
    <ul>
      {fruits.map(fruit => <li key={fruit}>{fruit}</li>)}
    </ul>
  )
}
//map function with objects
const users = [
  { id: 1, name: 'Sakthi', age: 25 },
  { id: 2, name: 'Arun', age: 30 },
  { id: 3, name: 'Kumar', age: 28 }
]
function UserList() {
  return (
    <ul>
      {users.map(users => <li key={users.id} >{users.name} is {users.age} years old.</li>)}
    </ul>
  )
}
//map function with index and array
const mapparameters = ['Apple ', 'blue berry ', 'kiwi']
function MapList() {
  return (
    <ul>
      {mapparameters.map((fruit, index, array) => {

        return (

          <li key={fruit}>Name : {fruit}, Index : {index}, Array : {array}</li>);
      }
      )
      }
    </ul>
  );
}

//destructuring array
const destructure = ['mustang', 'f-150', 'expedition']
const [car1, car2, car3] = destructure
function DestructureList() {
  return (
    <h1>{car3}</h1>
  )
}

const spread = ['mustang ', 'f-150 ', 'expedition']
let spreadlist = [...spread]
function SpreadList() {
  return (
    <>
      <h3>Spread List</h3>
      <ol>
        {spreadlist.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ol>
    </>
  )
}


// spread operator in objects

function UserLists() {
  const userdata = {
    name: 'Sakthi',
    age: 25,
    city: 'Chennai'

  };
  return (
    <div>
      <User {...userdata} />
    </div>
  )
}

//props passing
function Propslist(props) {
  return (
    <h2>I like {props.color} color , {props.year}</h2>
  )
}

function PropsInfo(props) {
  return (
    <>
      <h2>Properties information</h2>
      <p>My {props.carInfo.name} {props.carInfo.model}</p>
    </>
  )
}

const carInfo = {
  name: 'Mustang',
  model: 'GT'
}

//component to component props passing
function ParentComponent(props) {

  return (
    <h2>I'm a {props.brand}</h2>
  )
}

function ChildComponent() {
  return (
    <>
      <h2>who is live in my garage?</h2>
      <ParentComponent brand='Mustang GT' />
    </>
  )
}
createRoot(document.getElementById('root')).render(
  < Goal isGoal={false} />
)

// createRoot(document.getElementById('root')).render(
//   <MultipleInputs />
// )