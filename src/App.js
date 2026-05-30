import { ThemeProvider } from 'styled-components';
import theme from './theme/theme';
import GlobalStyles from './theme/GlobalStyles';
import Header from './components/Header';
import FeaturedSection from './components/FeaturedSection';
import SubscriptionForm from './components/SubscriptionForm';
import Articles from './components/Articles';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Header />
      <FeaturedSection/>
      <SubscriptionForm />
      <Articles />
      <Testimonials />
      <Footer/>
   </ThemeProvider>
     
  );
}

export default App;