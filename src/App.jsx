import { BrowserRouter, Routes, Route } from "react-router-dom";
import DefaultLayout from "./layouts/DefaultLayout";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ContactsPage from "./pages/contacts/ContactsPage";
import ProductsPage from "./pages/ProductsPage";
import SingleContactPage from "./pages/contacts/SingleContactPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={< DefaultLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/welcome/:name/:surname" element={<SingleContactPage />} />
          <Route path="/products">
            <Route path="" element={<ProductsPage />} />
            <Route path="create" element={<SingleContactPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
