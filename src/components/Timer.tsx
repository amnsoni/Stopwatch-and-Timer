import { useRef, useState, useEffect, Fragment } from 'react'

const pad = (n: number) => String(n).padStart(2, "0");

const fmt = (val: number) => {
    const h = Math.floor(val / 3600);
    const m = Math.floor((val % 3600) / 60);
    const s = val % 60;
    return h > 0 ? `${pad(h)} : ${pad(m)} : ${pad(s)}` : `${pad(m)} : ${pad(s)}`;
}

const DisplayTimer = ({ time }: { time: number }) => {

    return (
        <div className='text-6xl text-gray-700 font-bold tracking-wide p-6'>
            {fmt(time)}
        </div>
    )
}

type InputTimeProps = {
    inputs: {
        h: number;
        m: number;
        s: number;
    },
    setInputs: React.Dispatch<React.SetStateAction<{
        h: number;
        m: number;
        s: number;
    }>>
}

const InputTime = ({ inputs, setInputs }: InputTimeProps) => {
    return (
        <>
            {
                [['h', 'Hours', 23], ['m', 'Minutes', 59], ['s', 'Seconds', 59]].map(([key, label, max], i) => (
                    <Fragment key={key}>
                        {i > 0 && <span className="text-3xl font-mono">:</span>}
                        <div
                            className="flex flex-col justify-center items-center w-20 rounded-md font-mono"
                        >
                            <input
                                className='text-gray-600 font-medium w-16 text-center text-5xl outline-none bg-transparent'
                                type="number"
                                //@ts-ignore
                                value={inputs[key]}
                                min={0}
                                max={max}
                                onChange={(e) => setInputs((prev) => ({ ...prev, [key]: Math.min(Number(max), Math.max(0, parseInt(e.target.value))) || 0 }))}
                            />
                            <label className="uppercase font-bold">{label}</label>
                        </div>
                    </Fragment>
                ))
            }
        </>
    )
}

const Timer = () => {
    const [state, setState] = useState<'idle' | 'running' | 'paused' | 'done'>('idle');
    const [inputs, setInputs] = useState({ h: 0, m: 1, s: 0 });
    // @ts-ignore
    const [totalSec, setTotalSec] = useState<number>(0);
    const [remainingTime, setRemainingTime] = useState<number>(0);
    let intervalRef = useRef<number | null>(null);

    useEffect(() => {
        if (intervalRef.current) clearInterval(intervalRef.current);
    }, [])

    const handleStart = () => {
        if (state === 'idle') {
            const total = (inputs.h * 60) + (inputs.m * 60) + inputs.s;
            if (total <= 0) return;
            setState("running");
            setTotalSec(total);
            setRemainingTime(total);
            startInterval(total);
        } else if (state === "paused") {
            setState("running");
            startInterval(remainingTime);
        }
    }

    const startInterval = (startRemaining: number) => {
        let rem = startRemaining;
        if(intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = setInterval(() => {
            --rem;
            setRemainingTime(rem);
            if (rem <= 0) {
                if(intervalRef.current) clearInterval(intervalRef.current);
                setState("idle");
            }
        }, 1000)
    }

    const handlePause = () => {
        if(intervalRef.current) clearInterval(intervalRef.current);
        setState("paused");
    }

    const StartPauseButton = () => {
        if (state === 'idle' || state === 'paused') {
          return  handleStart();
        } else if (state === 'running') {
          return  handlePause();
        }
    }

    const handleStop = () => {
        if(intervalRef.current) clearInterval(intervalRef.current);
        setState("idle");
        setTotalSec(0);
        setRemainingTime(0);
    }

    console.log(state)

    return (
        <div className='flex flex-col justify-center items-center'>
            <h1 className="mb-2 text-5xl font-bold text-gray-500">Timer</h1>
            <div className='flex flex-row justify-center items-center gap-4 py-4'>
                {
                    (state === "idle" || state === 'done')
                        ?
                        <InputTime inputs={inputs} setInputs={setInputs} />
                        :
                        <DisplayTimer time={remainingTime} />
                }
            </div>
            <div className='mt-4 flex flex-row gap-4 space-x-3 font-medium'>
                <button onClick={StartPauseButton} className="px-4 py-2 bg-orange-200 hover:bg-orange-400 w-20 rounded-md cursor-pointer font-medium">
                    {state === "running" ? "Pause" : "Start"}
                </button>
                <button onClick={handleStop} className="px-4 py-2 bg-orange-200 hover:bg-orange-400 w-20 rounded-md cursor-pointer font-medium">
                    Stop
                </button>
            </div>

        </div>
    )
}

export default Timer;