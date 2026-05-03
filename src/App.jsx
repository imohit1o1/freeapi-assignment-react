import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './components/features/Home';
import YouTube from './components/features/YouTube';
import Products from './components/features/Products';
import Quotes from './components/features/Quotes';
import Jokes from './components/features/Jokes';
import Cat from './components/features/Cat';
import Meals from './components/features/Meals';
import Users from './components/features/Users';
function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-beige-50">
        <Navbar />
        <main className="flex-grow container-freeapi py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/youtube" element={<YouTube />} />
            <Route path="/products" element={<Products />} />
            <Route path="/quotes" element={<Quotes />} />
            <Route path="/jokes" element={<Jokes />} />
            <Route path="/cats" element={<Cat />} />
            <Route path="/meals" element={<Meals />} />
            <Route path="/users" element={<Users />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
