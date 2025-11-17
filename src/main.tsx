
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { toast } from "@/components/ui/use-toast"

// Display welcome message on page load
setTimeout(() => {
  toast({
    title: "Welcome to my portfolio!",
    description: "Feel free to explore my projects and skills.",
    duration: 5000,
  });
}, 2000);

createRoot(document.getElementById("root")!).render(<App />);
