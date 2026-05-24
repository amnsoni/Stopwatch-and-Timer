import { useState } from 'react';

import Stopwatch from './components/Stopwatch';
import Timer from './components/Timer';

function App() {
  const [currentView, setCurrentView] = useState<'stopwatch' | 'timer'>('stopwatch');

  return (
      <div className="flex flex-col min-h-screen transition-all duration-200">
        <header className='mx-3 flex justify-between items-center p-2'>
          <div className="cursor-none">
            <h1 className="font-bold text-3xl font-mono tracking-wide">SAMAY</h1>
          </div>
          <div className="mt-5 absolute left-1/2 -translate-x-1/2  bg-orange-200 px-3 py-3 rounded-3xl font-medium">
            <button onClick={() => setCurrentView('stopwatch')} className={`${currentView === 'stopwatch' ? "bg-orange-400" : "bg-orange-200 text-gray-500 font-medium"} transition-all duration-200 p-1 w-32 rounded-3xl cursor-pointer`}>Stopwatch</button>
            <button onClick={() => setCurrentView('timer')} className={`${currentView === 'timer' ? "bg-orange-400" : "bg-orange-200 text-gray-500 font-medium"} transition-all duration-200 p-1 w-32 rounded-3xl cursor-pointer`}>Timer</button>
          </div>
          <div/>
        </header>

        <main className='flex-1 flex justify-center items-center'>
            {currentView === "stopwatch" ? <Stopwatch /> : <Timer />}
        </main>
    </div>
  )
}

export default App
