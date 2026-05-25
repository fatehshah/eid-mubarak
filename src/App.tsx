import { useState } from "react";
import { Hero } from "./components/Hero";
import { MessageModal } from "./components/MessageModal";

export default function App() {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div className="min-h-screen bg-[#020811]">
      <Hero onOpenMessage={() => setShowMessage(true)} />
      <MessageModal show={showMessage} onClose={() => setShowMessage(false)} />
    </div>
  );
}
