import { Router, Route } from "wouter";
import Landing2 from "./pages/Landing2";

function App() {
  return (
    <Router>
      <Route path="/" component={Landing2} />
      <Route path="/landing2" component={Landing2} />
    </Router>
  );
}

export default App;