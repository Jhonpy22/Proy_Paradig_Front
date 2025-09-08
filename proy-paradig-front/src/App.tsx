import { SignalRProvider } from "./providers/SignalRProvider";



function App() {
  

  return (
    <SignalRProvider>
      <App />
    </SignalRProvider>

  );
}

export default App;
