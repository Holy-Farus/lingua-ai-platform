import { Routes, Route } from "react-router-dom";
import { LoginPage } from "../pages/Auth/LoginPage";
import { RegisterPage } from "../pages/Auth/RegisterPage";
import { Footer } from "../widgets/Footer"; // добавили импорт

export const AppRouter = () => {
  return (
    <>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        {/* другие маршруты */}
      </Routes>
      <Footer /> {/* добавили футер */}
    </>
  );
};
