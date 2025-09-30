
import './App.css'
import React,{useState} from 'react'

function App() {


  const [weight, setWeight]=useState(0);
  const [height, setHeight]=useState(0);
  const [bmi, setBmi]=useState('');
  const [message,setMessage] = useState('');


  //Logic
  






  return (
    <>
      <div className='App'>
        <div className='container'>

          <h1>BMI Calculator</h1>

          <form>

            <div>
              <label>
                Weight (ibs)
              </label>
              <input 

              type="text" 
              placeholder='Enter Weight value' 
              value={weight} 
              onChange={(e) => setWeight(e.target.value)}
              
              />
            </div>

            <div>
              <label>Height (in)</label>
              <input 

              type="text" 
              placeholder='Enter Height value' 
              value={height}
              onChange={(e) => setHeight(e.target.value)}

              
              />
            </div>

            <div>
              <button className='btn' type='submit'>Submit</button>
              <button className='btn btn-outline' onClick={reload} type='submit'>Reload</button>
            </div>

            <div className='center'>
              <h3>Your BMI is : {bmi}</h3>
              <p>{message}</p>
            </div>

          </form>

        </div>
      </div>
    </>
  )
}

export default App
