import React_dom from "react-dom/client"
const root = React_dom.createRoot(document.getElementById("root"));

import { APP } from "./app.jsx";

root.render(
   <>
      <APP/>
   </>
);