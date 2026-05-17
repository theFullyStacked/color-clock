// importing required package from
import { format } from "date-fns";
import './App.css'

function App(){
    return(
        <>
          <h2>Date</h2>
          <p className="date">{format(new Date(), 'EEEE, dd/MM/yyyy')}</p>
          <br />
          <h2>Time</h2>
          <p className="time">{format(new Date(), 'hh:mm a')}</p>
        </>
    )
}
export default App