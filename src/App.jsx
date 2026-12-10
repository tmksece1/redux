import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { customIncreament, decrement, increment, reset } from './slices/Counterslice';

function App() {
   
  const count = useSelector((state)=>state.counter.count)
 const dispatch =  useDispatch();

  return (
    <div>
      <h1>Count:{count}</h1>
      <button onClick={()=>dispatch(increment())}>+</button>
      <button onClick={()=>dispatch(decrement())}>-</button>
      <button onClick={()=> dispatch(reset( ))}>Reset</button>
      <button onClick={()=> dispatch(customIncreament(10))}>+10</button>
    </div>
  )
}

export default App
