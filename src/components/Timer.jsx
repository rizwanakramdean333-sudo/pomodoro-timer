import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

function Timer({ mode, timeLeft, focusTime, breakTime }) {

    const totalTime =
        mode === "focus"
            ? focusTime * 60
            : breakTime * 60;

    const percentage =
        ((totalTime - timeLeft) / totalTime) * 100;

    const formatTime = (seconds) => {

        const mins = Math.floor(seconds / 60);

        const secs = seconds % 60;

        return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

    };

    return (

        <div className="timer-section">

            <h1 className="title">
                Pomodoro Timer
            </h1>

            <p className="mode-text">

                {mode === "focus"
                    ? "Focus Time"
                    : "Break Time"}

            </p>

            <div className="progress-wrapper">

                <CircularProgressbar
                    value={percentage}
                    text={formatTime(timeLeft)}
                />

            </div>

        </div>

    );
}

export default Timer;