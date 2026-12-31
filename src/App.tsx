import { Route, Routes } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import "./styles/diary.css";

/**
 * Router-agnostic app shell: the client wraps it in <BrowserRouter>, the
 * prerender step in <StaticRouter> (see entry-client.tsx / entry-server.tsx).
 */
const App = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default App;
