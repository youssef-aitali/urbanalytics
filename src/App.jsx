import { Container } from "@/App.styles.js";
import Sidebar from "@/components/sidebar/sidebar.component";
import Content from "@/components/content/content.component";

import "./App.styles.js";

function App() {
  return (
    <Container>
      <Sidebar />
      <Content />
    </Container>
  );
}

export default App;
