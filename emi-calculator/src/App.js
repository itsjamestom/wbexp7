import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [loanAmount, setLoanAmount] = useState("");
  const [annualRate, setAnnualRate] = useState("");
  const [loanTenure, setLoanTenure] = useState("");
  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);

  const calculateEMI = () => {
    const P = parseFloat(loanAmount);
    const rate = parseFloat(annualRate);
    const N = parseInt(loanTenure);

    if (isNaN(P) || isNaN(rate) || isNaN(N) || P <= 0 || rate <= 0 || N <= 0) {
      alert("Please enter valid positive numbers for all fields!");
      return;
    }

    const R = rate / 12 / 100;
    const emiValue = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    const totalPayable = emiValue * N;
    const interest = totalPayable - P;

    setEmi(emiValue.toFixed(2));
    setTotalInterest(interest.toFixed(2));
  };

  return (
    <div className="container mt-5 p-4 shadow-lg rounded-4 bg-light" style={{ maxWidth: "600px" }}>
      <h2 className="text-center text-primary mb-4">EMI Calculator App</h2>

      <div className="mb-3">
        <label className="form-label">Loan Amount (₹)</label>
        <input
          type="number"
          className="form-control"
          value={loanAmount}
          onChange={(e) => setLoanAmount(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Annual Interest Rate (%)</label>
        <input
          type="number"
          className="form-control"
          value={annualRate}
          onChange={(e) => setAnnualRate(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Loan Tenure (in months)</label>
        <input
          type="number"
          className="form-control"
          value={loanTenure}
          onChange={(e) => setLoanTenure(e.target.value)}
        />
      </div>

      <button className="btn btn-success w-100" onClick={calculateEMI}>
        Calculate EMI
      </button>

      {emi && (
        <div className="mt-4">
          <div className="alert alert-info">
            <strong>Loan Amount:</strong> ₹{loanAmount}
          </div>
          <div className="alert alert-primary">
            <strong>Monthly EMI:</strong> ₹{emi}
          </div>
          <div className="alert alert-warning">
            <strong>Total Interest:</strong> ₹{totalInterest}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

