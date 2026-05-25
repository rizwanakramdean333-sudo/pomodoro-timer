function Settings({
    focusTime,
    breakTime,
    setFocusTime,
    setBreakTime,
    setTimeLeft,
}) {

    const updateFocus = (e) => {

        const value = Number(e.target.value);

        setFocusTime(value);

        setTimeLeft(value * 60);

    };



    const updateBreak = (e) => {

        const value = Number(e.target.value);

        setBreakTime(value);

    };



    return (

        <div className="settings">

            <div className="input-group">

                <label>
                    Focus Minutes
                </label>

                <input
                    type="number"
                    min="1"
                    value={focusTime}
                    onChange={updateFocus}
                />

            </div>



            <div className="input-group">

                <label>
                    Break Minutes
                </label>

                <input
                    type="number"
                    min="1"
                    value={breakTime}
                    onChange={updateBreak}
                />

            </div>

        </div>

    );
}

export default Settings;