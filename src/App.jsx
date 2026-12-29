import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Highlights from "./components/Hightlights";
import Location from "./components/Location";
import Gallery from "./components/Gallery";
import FAQ from "./components/FAQ";
import EnquiryForm from "./components/EnquiryForm";
import Footer from "./components/Footer";



import "./App.css";


function App() {
  return (
    <>
    <Navbar/>
    <Hero/>
    <Highlights/>
    <Location/>
    <Gallery/>
    <FAQ/>
    <EnquiryForm/>
    <Footer/>
    </>
  );
}

export default App;