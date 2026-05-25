function History({ history }) {

    return (

        <div className="history">

            <h2>
                Today's Sessions
            </h2>

            {
                history.length === 0
                    ? (
                        <p>
                            No sessions completed yet.
                        </p>
                    )
                    : history.map((item, index) => (

                        <div
                            className="history-item"
                            key={index}
                        >

                            ✓ {item.duration}:00 Focus — {item.completedAt}

                        </div>

                    ))
            }

        </div>

    );
}

export default History;