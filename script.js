import 'js-datepicker/dist/datepicker.min.css'
import './style.css';
import datepicker from "js-datepicker";
import { DateTime, Interval, Duration} from "luxon";

let dateStart;

const picker = datepicker('#dateInput', {
    onSelect: (picker, Date) => {
        dateStart = DateTime.fromJSDate(Date);
    }
});

document.getElementById('calculate').addEventListener('click', () => {
    if (!dateStart) {
        document.getElementById('resultado').innerHTML = "Please, select a birth date first!";
        return; 
    }
    let dateNow = DateTime.now();
    const interval = Interval.fromDateTimes(dateStart, dateNow).toDuration(['years', 'months', 'days']).toObject();
    document.getElementById('resultado').innerHTML = `You are <strong>${interval.years} years ${Math.floor(interval.months)} months and ${Math.floor(interval.days)} days</strong> old`;
});