export function Input({ emi, onChange }) {
  return (
    <>
      <div
        className="p-4 shadow rounded"
        style={{ minWidth: "30%", maxWidth: "70%" }}
      >
        <h5 className="text-center fw-bold mb-4">Enter Details </h5>
        <div className="mb-3">
          <label className="form-label">Loan amount</label>
          <input
            type="number"
            className="form-control"
            placeholder="Enter Loan amount"
            defaultValue={emi.loanAmount}
            onChange={(e) => {
              onChange("loanAmount", e.target.value);
            }}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Rate of interest (p.a)</label>
          <input
            type="number"
            className="form-control"
            placeholder="Enter Rate of interest"
            defaultValue={emi.ROI}
            onChange={(e) => {
              onChange("ROI", e.target.value);
            }}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Loan Tenure</label>
          <input
            type="number"
            className="form-control"
            placeholder="Enter Loan tenure"
            defaultValue={emi.loanTenure}
            onChange={(e) => {
              onChange("loanTenure", e.target.value);
            }}
          />
        </div>

        <div className="text-end">
          <button type="button" className="btn btn-success">
            Calculate
          </button>
        </div>
      </div>
    </>
  );
}
