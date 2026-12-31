
import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

import MainLayout from './layouts/MainLayout';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Membership from './pages/Membership';
import Services from './pages/Services';
import Shop from './pages/Shop';
import RulesAndRegulation from './pages/RulesAndRegulation';

const seo = {
  '/': [
    'IMPACT FITNESS | Train Stronger, Live Better.',
    'IMPACT FITNESS is a gym in Ranjit Nagar, Jamnagar. Call +91 99048 24301 to ask about training.'
  ],
  '/about': [
    'About IMPACT FITNESS | Our Fitness Philosophy',
    'Get to know the IMPACT FITNESS gym in Jamnagar and our approach to training.'
  ],
  '/contact': [
    'Contact IMPACT FITNESS | Get in Touch',
    'Call IMPACT FITNESS or visit us at Jyoti Tower, Ranjit Nagar, Jamnagar.'
  ],
  '/membership': [
    'Membership Plans | IMPACT FITNESS',
    'See IMPACT FITNESS membership pricing and ask us which plan suits your goals.'
  ],
  '/services': [
    'Gym & Fitness Services | IMPACT FITNESS',
    'See the training services listed by IMPACT FITNESS.'
  ],
  '/shop': [
    'Fitness Products | IMPACT FITNESS',
    'Browse fitness products from IMPACT FITNESS.'
  ]
};

function PageSEO() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname.replace(/\/+$/, '') || '/';

    const [title, description] = seo[path] || seo['/'];

    document.title = title;

    const metaDescription = document.querySelector(
      'meta[name="description"]'
    );

    if (metaDescription) {
      metaDescription.content = description;
    }

    // Scroll to top when changing pages
    window.scrollTo(0, 0);

  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <PageSEO />

      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/services" element={<Services />} />

          <Route path="/membership" element={<Membership />} />

          <Route path="/supliments" element={<Shop />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/rules" element={<RulesAndRegulation />} />


          {/* 404 Page */}
          <Route
            path="*"
            element={<h2>404 - Page Not Found</h2>}
          />

        </Routes>
      </MainLayout>
    </>
  );
}
