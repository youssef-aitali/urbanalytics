import Sidebar from "@/components/sidebar/sidebar.component";
import Content from "@/components/content/content.component";

import Navbar from "@/components/navbar/navbar.component.jsx";

function App() {
  return (
    <div className="h-screen grid grid-rows-[60px_minmax(0,1fr)]">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <Content />
      </div>
    </div>
  );
}

export default App;
