import React, { useState } from "react";
import Header from "./components/Header";
import List from "./components/List";
import { Box } from "@mui/material";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UpdateEmp from "./components/UpdateEmp";
import { AddEmp } from "./components/AddEmp";

const App = () => {
  const [singleEmp, setSingleEmp] = useState();

  return (
    <Box>
      <Header />
      <Router>
        <Routes>
          <Route path="/addemp" element={<AddEmp />} />
          <Route path="/" element={<List setSingleEmp={setSingleEmp} />} />
          <Route
            path="/update/:empid"
            element={<UpdateEmp singleEmp={singleEmp} />}
          />
        </Routes>
      </Router>
    </Box>
  );
};

export default App;
