import MainLayout from './layouts/MainLayout';
import About from './pages/About';
import Contact from './pages/Contact';
import Home from './pages/Home';
import Membership from './pages/Membership';
import Services from './pages/Services';
import Shop from './pages/Shop';

const pages = { '/about': About, '/contact': Contact, '/membership': Membership, '/services': Services, '/shop': Shop };

const seo = {
  '': ['IMPACT FITNESS | Train Stronger, Live Better.', 'IMPACT FITNESS is a gym in Ranjit Nagar, Jamnagar. Call +91 99048 24301 to ask about training.'],
  '/about': ['About IMPACT FITNESS | Our Fitness Philosophy', 'Get to know the IMPACT FITNESS gym in Jamnagar and our approach to training.'],
  '/contact': ['Contact IMPACT FITNESS | Get in Touch', 'Call IMPACT FITNESS or visit us at Jyoti Tower, Ranjit Nagar, Jamnagar.'],
  '/membership': ['Membership Plans | IMPACT FITNESS', 'See IMPACT FITNESS membership pricing and ask us which plan suits your goals.'],
  '/services': ['Gym & Fitness Services | IMPACT FITNESS', 'See the training services listed by IMPACT FITNESS and ask us which suits your goals.'],
  '/shop': ['Fitness Products | IMPACT FITNESS', 'Browse fitness products from IMPACT FITNESS.'],
};

// Plain path routing: full page loads let the original site script initialise on every page
export default function App() {
  const Page = pages[window.location.pathname.replace(/\/+$/, '')] ?? Home;

  const path = window.location.pathname.replace(/\/+$/, '');
  const [title, description] = seo[path] ?? seo[''];
  document.title = title;
  document.querySelector('meta[name="description"]').content = description;

  return (
    <MainLayout>
      <Page />
    </MainLayout>
  );
}
