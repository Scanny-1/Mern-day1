import Footer from "./components/footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

function App(){
  return(
    <>
    <div className="bg-[#f8f2f488] min-h-screen flex flex-col w-full">
      <Navbar/>
      <Hero/>
      <Footer/>
    </div>
    </>
  );
}

export default App;