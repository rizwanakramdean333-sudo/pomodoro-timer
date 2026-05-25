import { useEffect, useState } from "react";
import Timer from "./components/Timer";
import Controls from "./components/Controls";
import Settings from "./components/Settings";
import History from "./components/History";

function App() {

  const [focusTime, setFocusTime] = useState(25);
  const [breakTime, setBreakTime] = useState(5);

  const [mode, setMode] = useState("focus");

  const [timeLeft, setTimeLeft] = useState(25 * 60);

  const [isRunning, setIsRunning] = useState(false);

  const [history, setHistory] = useState([]);

  // Load history
  useEffect(() => {

    const savedData = JSON.parse(localStorage.getItem("pomodoroData"));

    const today = new Date().toDateString();

    if (savedData && savedData.date === today) {
      setHistory(savedData.sessions);
    } else {
      localStorage.removeItem("pomodoroData");
    }

  }, []);


  // Timer logic
  useEffect(() => {

    let interval;

    if (isRunning) {

      interval = setInterval(() => {

        setTimeLeft((prev) => {

          if (prev === 0) {

            handleSessionEnd();
            return prev;
          }

          return prev - 1;

        });

      }, 1000);

    }

    return () => clearInterval(interval);

  }, [isRunning, mode]);


  const handleSessionEnd = () => {

    const audio = new Audio("/bell.mp3");
    audio.play();

    if (mode === "focus") {

      saveHistory();

      setMode("break");

      setTimeLeft(breakTime * 60);
    } else {

      setMode("focus");

      setTimeLeft(focusTime * 60);

    }

  };

  const saveHistory = () => {

    const session = {
      duration: focusTime,
      completedAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const updatedHistory = [...history, session];

    setHistory(updatedHistory);

    const data = {
      date: new Date().toDateString(),
      sessions: updatedHistory,
    };

    localStorage.setItem("pomodoroData", JSON.stringify(data));

  };


  const startTimer = () => {
    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };


  const resetTimer = () => {

    setIsRunning(false);

    setMode("focus");

    setTimeLeft(focusTime * 60);

  };
  return (

    <div className={`app ${mode}`}>

      <div className="container">

        <Timer
          mode={mode}
          timeLeft={timeLeft}
          focusTime={focusTime}
          breakTime={breakTime}
        />

        <Controls
          startTimer={startTimer}
          pauseTimer={pauseTimer}
          resetTimer={resetTimer}
          isRunning={isRunning}
        />

        <Settings
          focusTime={focusTime}
          breakTime={breakTime}
          setFocusTime={setFocusTime}
          setBreakTime={setBreakTime}
          setTimeLeft={setTimeLeft}
        />

        <History history={history} />

      </div>

    </div>

  );
}

export default App;