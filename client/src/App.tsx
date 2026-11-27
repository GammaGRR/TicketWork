import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Main } from "./lib/pages/main";

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Main />} />
      </Routes>
    </BrowserRouter>
  )
}
