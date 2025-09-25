
import './App.css'

function App() {

  return (
    <>
      <div className='App'>
        <div className='container'>

          <h1>BMI Calculator</h1>

          <form>

            <div>
              <label>Weight (ibs)</label>
              <input type="text" placeholder='Enter Weight value' value={weight} />
            </div>

            <div>
              <label>Weight (ibs)</label>
              <input type="text" placeholder='Enter Weight value' value={weight} />
            </div>

            <button className='btn' type='submit'>Submit</button>
            <button className='btn btn-outline' onClick={reload} type='submit'>Reload</button>
          </form>
        </div>

      </div>
    </>
  )
}

export default App
