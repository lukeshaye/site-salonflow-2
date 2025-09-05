import { BrowserRouter as Router, Routes, Route } from "react-router";
import BookingPage from "@/react-app/pages/BookingPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<BookingPage />} />
      </Routes>
    </Router>
  );
}
