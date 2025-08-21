// pages/_app.js
import '../styles/global.css'; // Import your global CSS here
import Footer from '../components/layout/Footer';

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Footer />
    </>
  );
}
