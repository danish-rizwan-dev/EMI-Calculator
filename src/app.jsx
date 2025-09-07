import { useState } from "react";
import { Input } from "./components/hero/inputCard.jsx";
import { ResultCard } from "./components/hero/resultCard.jsx";
import { Navbar } from "./components/navbar/navbar.jsx";

export function APP() {
  const [emi, setEmi] = useState({
    loanAmount: "",
    ROI: "",
    loanTenure: "",
  });

  const onChangeHandler = (prop, value) => {
    setEmi({
      ...emi,
      [prop]: value,
    });
  };

  return (
    <>
      <div className="container ">   
        <Navbar />
        <div className="container row">
          <div className="col">
            <Input
              emi={emi}
              onChange={onChangeHandler}
            />
          </div>
          <div className="col">
            <ResultCard emi = {emi} />
          </div>
        </div>
      </div>
    </>
  );
}
