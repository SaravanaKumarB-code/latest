import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const recipes = ["biryani", 'chicken', 'chickengrill','icecream'];
function App() {
  const [text, setText] = useState('');
  const [recipe, setRecipes] = useState(recipes);
const handleinput = (e) => {
  setText(e.target.value);
}
const findRecipes = () => {
setRecipes(recipe.filter(item => item == text));
}
  return (
    <>
     <input type="text" value={text} onChange={handleinput}/>
     <button onClick={findRecipes}>Find</button>
     {
      recipe.map(recipe => (
        <li>{recipe}</li>
      ))
     }
    </>
  )
}

export default App
