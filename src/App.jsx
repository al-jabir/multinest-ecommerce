import { useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Footer from './Components/Footer/Footer';
import Header from './Components/Header/Header';
import { StoreProvider } from './Context/StoreContext';
import { useHashRoute } from './Hooks/useHashRoute';
import Cart from './Pages/Cart';
import Checkout from './Pages/Checkout';
import Index from './Pages/Index';
import ProductDetails from './Pages/ProductDetails';
import Shop from './Pages/Shop';
import Wishlist from './Pages/Wishlist';

function AppShell() {
  // এই hook URL hash দেখে active page আর navigate function দেয়।
  const { route, navigate } = useHashRoute();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route.hash]);

  // route.page অনুযায়ী কোন page render হবে সেটা এখানে ঠিক করা হচ্ছে।
  let pageContent = <Index navigate={navigate} />;

  if (route.page === 'shop') {
    pageContent = <Shop navigate={navigate} />;
  } else if (route.page === 'product') {
    pageContent = (
      <ProductDetails navigate={navigate} productId={route.productId} />
    );
  } else if (route.page === 'cart') {
    pageContent = <Cart navigate={navigate} />;
  } else if (route.page === 'checkout') {
    pageContent = <Checkout navigate={navigate} />;
  } else if (route.page === 'wishlist') {
    pageContent = <Wishlist navigate={navigate} />;
  }

  return (
    <div className="min-h-screen bg-transparent text-slate-900">
      {/* পুরো app জুড়ে toast দেখানোর shared container */}
      <ToastContainer
        autoClose={2200}
        closeOnClick
        newestOnTop
        pauseOnFocusLoss={false}
        position="top-right"
        theme="light"
      />
      <Header route={route} />
      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-10 px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        {pageContent}
      </main>
      <Footer />
    </div>
  );
}

const App = () => {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
};

export default App;
