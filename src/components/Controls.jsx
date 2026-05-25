function Controls({
    startTimer,
    pauseTimer,
    resetTimer,
    isRunning,
}) {

    return (

        <div className="buttons">

            {
                !isRunning ? (

                    <button
                        onClick={startTimer}
                        aria-label="Start Timer"
                    >
                        Start
                    </button>

                ) : (

                    <button
                        onClick={pauseTimer}
                        aria-label="Pause Timer"
                    >
                        Pause
                    </button>

                )
            }

            <button
                onClick={resetTimer}
                aria-label="Reset Timer"
            >
                Reset
            </button>

        </div>

    );
}

export default Controls;