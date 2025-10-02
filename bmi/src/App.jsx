
import './App.css'
import React,{useState} from 'react'

function App() {


  const [weight, setWeight]=useState(0);
  const [height, setHeight]=useState(0);
  const [bmi, setBmi]=useState('');
  const [message,setMessage] = useState('');


  //Logic
  let calcBmi = (e)=>{

    e.preventDefault();
    if(weight===0 || height===0){
      alert('Please Enter A Valid Weight and Height')
    }
    else{
      let bmi = (weight/(height*height)*703);
      setBmi(bmi.toFixed(1))

      if(bmi<25){
        setMessage('Youre Under Weight');
      }else if(bmi>=25 && bmi <30){
        setMessage('You are a healthy weight')
      }
      else{
        setMessage('You are overwight')
      }

    }

  }

let reload = () => {
    window.location.reload(); 
}





  return (
    <>
      <div className='App'>
        <div className='container'>

          <h1>BMI Calculator</h1>

          <form id='form1' onSubmit={calcBmi}>

            <div id='weight'>
              <label>Weight (ibs)</label>
              <input 
              type="text" 
              placeholder='Enter Weight value' 
              value={weight} 
              onChange={(e) => setWeight(e.target.value)}
              />
            </div>

            <div id='height'>
              <label>Height (in)</label>
              <input 
              type="text" 
              placeholder='Enter Height value' 
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              />
            </div>

            <div className='center'>
              <button className='btn' type='submit'>Submit</button>
              <button className='btn btn-outline' onClick={reload} type='submit'>Reload</button>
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
