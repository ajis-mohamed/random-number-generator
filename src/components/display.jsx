import { useState } from "react";
import "./display.css"

function Display() {

    // getting max and min value from input
    const [min, setMin] = useState(1);
    const [max, setMax] = useState(999);

    // display random number
    const [random, setRandom] = useState(0)

    // display message
    const [randomDisplay, setRandomDisplay] = useState("Your random number will appear here")

    function handleMin(evt) {
        const value = evt.target.value;
        setMin(value === '' ? '' : Math.min(Number(value), 999));
    }

    function handleMax(evt) {
        const value = evt.target.value;
        setMax(value === '' ? '' : Math.min(Number(value), 999));
    }

    function handleRandom() {
        if (Number(min) > Number(max)) {
            setRandom(0)
            setRandomDisplay("Enter max number greater than min")
        } else if (Number(min) === Number(max)) {
            setRandom(0)
             setRandomDisplay("Minimum and maximum values cannot be equal.")
        }
        else {
            const minNum = Number(min);
            const maxNum = Number(max);
            const randomNumber = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
            setRandom(randomNumber);
            setRandomDisplay("Your random number is here")
        }

    }

    return (
        <div className="random-container">
            {/* heading */}
            <div className="random-heading">
                <h1>Random Number Generator</h1>
            </div>

            {/* display random number */}
            <div className="random-display">
                <h1>{random}</h1>
                <p>{randomDisplay}</p>
            </div>

            {/* random number selection */}
            <div className="random-selection">
                <h1>Select Range</h1>
                <div className="random-range">

                    {/* min range */}
                    <div className="random-min">
                        <h3>Min</h3>
                        <input type="text" value={min} onChange={handleMin} placeholder="Enter min (e.g. 1)" />
                        <div className="random-increment-button">
                            <button onClick={() => {
                                (Number(min)) <= 0 ? setMin(0) : setMin(Number(min) - 1)
                            }}>-</button>
                            <button onClick={() => {
                                setMin(Number(min) + 1)
                            }}>+</button>
                        </div>
                    </div>

                    <h1 className="random-sep"><span>{"\u2684"}</span></h1>

                    {/* max range */}
                    <div className="random-max">
                        <h3>Max</h3>
                        <input type="text" value={max} onChange={handleMax} placeholder="Enter max (e.g. 100)" />
                        <div className="random-increment-button">
                            <button onClick={() => {
                                (Number(max)) <= 0 ? setMax(0) : setMax(Number(max) - 1)
                            }}>-</button>
                            <button onClick={() => setMax(Number(max) + 1)}>+</button>
                        </div>
                    </div>
                </div>
                <button className="random-button" onClick={handleRandom}>𒆙 Generate Random Number</button>
                <p>♠️ Click the button to generate a new random number</p>
            </div>
        </div>
    );
}

export default Display