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
import Auth from './components/features/Auth';
import Loader from './components/common/Loader';
import useAuth from './hooks/useAuth';

function App() {
  const { user, loading, logout, setUser } = useAuth();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-beige-50">
        <Loader />
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-beige-50">
        {!user ? (
          <main className="grow container-freeapi flex items-center justify-center">
            <Auth onLogin={(userData) => setUser(userData)} />
          </main>
        ) : (
          <>
            <Navbar user={user} onLogout={logout} />
            <main className="grow container-freeapi py-8">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/youtube" element={<YouTube />} />
                <Route path="/products" element={<Products />} />
                <Route path="/quotes" element={<Quotes />} />
                <Route path="/jokes" element={<Jokes />} />
                <Route path="/cats" element={<Cat />} />
                <Route path="/meals" element={<Meals />} />
                <Route path="/users" element={<Users />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </main>
            <Footer />
          </>
        )}
      </div>
    </BrowserRouter>
  );
}

export default App;
