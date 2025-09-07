export function ResultCard({ emi }) {
  const monthlyEMI = (Principal, annualInterestRate, tenureMonths) => {
    const P = Principal;
    const r = annualInterestRate / 12 / 100;
    const n = tenureMonths * 12;

    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return emi.toFixed(2);
  };
  const monthly = monthlyEMI(emi.loanAmount, emi.ROI, emi.loanTenure);
  const totalAmount = monthly * emi.loanTenure * 12;
  const totalInterest = totalAmount - emi.loanAmount;

  return (
    <>
      <div
        className="p-4 shadow rounded bg-light"
        style={{ width: "100%", marginLeft: "0px" }}
      >
        <h5 className="text-center fw-bold mb-4 bg-light text-dark">
          EMI CALCULATED
        </h5>
        <div className="container my-4">
          <table className="table table-bordered ">
            <thead className="table-success ">
              <tr>
                <th>Detail</th>
                <th className="text-end">Amount (₹)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Monthly EMI</td>
                <td className="text-end">₹{monthly || " 0.00"}</td>
              </tr>
              <tr>
                <td>Principal Amount</td>
                <td className="text-end">₹{emi.loanAmount || " 0.00"}</td>
              </tr>
              <tr>
                <td>Total Interest</td>
                <td className="text-end">
                  ₹{totalInterest.toFixed(2) || " 0.00"}
                </td>
              </tr>
              <tr>
                <td>Total Amount Payable</td>
                <td className="text-end">
                  ₹{totalAmount.toFixed(2) || " 0.00"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
