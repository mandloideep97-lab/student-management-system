import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Dashboard from "./Page/DashBoard";
import StudentList from "./Page/StudentList";
import StudentDetail from "./Page/StudentDetail";
import AddStudent from "./Page/AddStdent";

import { ThemeProvider } from "./contextTemp/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="app">
          <Header />

          <main>
            <Routes>
              <Route path="/" element={<Dashboard />} />

              <Route path="/students" element={<StudentList />} />

              <Route path="/students/:id" element={<StudentDetail />} />

              <Route path="/add-student" element={<AddStudent />} />

              <Route path="/students/:id/edit" element={<AddStudent />} />

              <Route path="*" element={<h1>404 - Page Not Found</h1>} />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
