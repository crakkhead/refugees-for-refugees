
import { useLocation } from 'react-router-dom';
import { useI18nSetup } from '../hooks/useI18nSetup.ts';

import Form from '../components/Form.jsx';
import Footer from "../components/Footer";
import Header from '../components/Header.jsx';


function Contact() {
  const { isReady} = useI18nSetup("common");
  const location = useLocation();
  const theme = location.state?.theme || 0;

  if (!isReady) return null;

  return (
    <main className="font-sans bg-white min-h-screen flex flex-col justify-between">
      <Header></Header>
      <Form theme={theme} ></Form>
      {/* Footer */}
      <Footer/>
    </main>
  );
}

export default Contact;
