import {useState, useEffect} from 'react'

const Stopwatch = () => {
    const [time, setTime] = useState<number>(0);
    const [running, setRunning] = useState<boolean>(false);

    useEffect(() => {
        let intervalId = null;
        if (running === true) {
            intervalId = setInterval(()=> setTime(prev => (prev + 1)), 10)
        }

        return () => {
            if(intervalId) clearInterval(intervalId);
        }
    },[time, running]);

    const hours = Math.floor(time / 360000);
    const minutes = Math.floor((time % 360000) / 6000);
    const seconds = Math.floor((time % 6000) / 100);
    const milliseconds = time % 100;

   
    const startAndStop = () => {
        setRunning(!running);
    };

    const resetStopwatch = () => {
        setRunning(false);
        setTime(0);
    }

    const pad = (val: number) => val.toString().padStart(2, "0");

    const showStartAndStopText = () => {
        if (!running && time === 0) {
            return "Start";
        }
        
        return running ? "Stop" : "Resume";
    }

    return (
    <div className="flex flex-col items-center justify-center p-10 w-full">
        <h2 className="mb-4 text-5xl font-bold text-gray-500">Stopwatch</h2>
        <div className="w-auto flex space-x-2 mb-6 font-medium text-5xl font-mono">
            <div className="w-20 px-3 py-2 rounded ">{pad(hours)}</div><span>:</span>
            <div className="w-20 px-3 py-2 rounded ">{pad(minutes)}</div><span>:</span>
            <div className="w-20 px-3 py-2 rounded ">{pad(seconds)}</div><span>:</span>
            <div className="w-20 text-gray-400 px-3 py-2 rounded">{pad(milliseconds)}</div>
        </div>
        <div className="flex space-x-3 font-medium">
            <button className="px-4 py-2 bg-orange-200 hover:bg-orange-400 w-20 rounded-md cursor-pointer">Lap</button>
            <button onClick={startAndStop} className="px-4 py-2 bg-orange-200 hover:bg-orange-400 w-20 rounded-md cursor-pointer">{showStartAndStopText()}</button>
            <button onClick={resetStopwatch} className="px-4 py-2 bg-orange-200 hover:bg-orange-400 w-20 rounded-md cursor-pointer">Reset</button>
        </div>
    </div>
  )
}

export default Stopwatch