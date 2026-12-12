import DatePicker from 'react-datepicker' 
import 'react-datepicker/dist/react-datepicker.css'

function DateRange({fromDate, toDate, setFromDate, setToDate}){

    return(
        <div className="date-range">
            <div>
                <label>From Date</label>
                <DatePicker selected={fromDate} 
                onChange={(date)=>setFromDate(date)} 
                selectsStart
                startDate={fromDate}
                endDate={toDate}
                dateFormat="dd/MM/yyyy"
                placeholderText="Select from date" />
            </div>

            <div>
                <label>To Date</label>
                <DatePicker selected={toDate}
                onChange={(date)=>setToDate(date)}
                selectsEnd
                startDate={fromDate}
                endDate={toDate}
                dateFormat="dd/MM/yyyy"
                placeholderText="Select To Date" />
            </div>
        </div>
    )
}

export default DateRange