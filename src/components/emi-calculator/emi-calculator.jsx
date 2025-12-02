import { useState } from "react";

export function EMICalculator() {
  const [amount, setAmount] = useState(100000);
  const [years, setYears] = useState(1);
  const [rate, setRate] = useState(10.45);
  const [emi, setEMI] = useState(0);

  const [toggle, showToggle] = useState("d-none");

  function handleAmountChange(e) {
    setAmount(e.target.value);
  }

  function handleYearChange(e) {
    setYears(e.target.value);
  }

  function handleRateChange(e) {
    setRate(e.target.value);
  }

  function handleCalculateClick() {
    var P = parseInt(amount);
    var R = parseFloat(rate) / 12 / 100;
    var N = parseInt(years) * 12;

    var EMI = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    setEMI(
      Math.round(EMI).toLocaleString("en-in", {
        style: "currency",
        currency: "INR",
      })
      );
      showToggle('d-block');
  }
  return (
    <div className="container-fluid bg-secondary" style={{ height: "100vh" }}>
      <h3 className="text-white">Personal Loan EMI Calculator</h3>
      <div className="bg-light m-4 p-4">
        <div className="row my-3">
          <div className="col">
            Amount You need &#8377;{" "}
            <input
              onChange={handleAmountChange}
              type="text"
              size="15"
              value={amount}
            />
          </div>
          <div className="col">
            for{" "}
            <input
              onChange={handleYearChange}
              type="text"
              size="2"
              value={years}
            />
          </div>
          <div className="col">
            Interest rate{" "}
            <input
              onChange={handleRateChange}
              type="text"
              value={rate}
              size="4"
            />
          </div>
        </div>
        <div className="row">
          <div className="col">
            <input
              onChange={handleAmountChange}
              type="range"
              className="form-range"
              min="100000"
              max="1000000"
              value={amount}
            />
            <div>
              <span>&#8377;1,00,000</span>
              <span className="float-end">&#8377;10,00,000</span>
            </div>
          </div>
          <div className="col">
            <input
              onChange={handleYearChange}
              type="range"
              className="form-range"
              min="1"
              max="5"
              value={years}
            />
            <div>
              <span>1</span>
              <span className="float-end">5</span>
            </div>
          </div>
          <div className="col">
            <input
              onChange={handleRateChange}
              type="range"
              className="form-range"
              min="10.45"
              max="18.45"
              step="0.01"
              value={rate}
            />
            <div>
              <span>10.45%</span>
              <span className="float-end">18.45%</span>
            </div>
          </div>
        </div>
        <div className="row my-3">
          <div className="col text-end">
            <button onClick={handleCalculateClick} className="btn btn-primary">
              Calculate
            </button>
          </div>
        </div>
        <div className="row my-4">
          <div className="col text-center">
            <div className={toggle}>
              Your monthly EMI is{" "}
              <span className="fs-4 fw-bold text-primary">{emi}</span>
              &nbsp;for next {years * 12} months
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
