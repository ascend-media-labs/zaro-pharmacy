import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import {
  LEGAL_DOCUMENTS,
  type AdvisoryItem,
  type ArticleItem,
  type ProductCategoryItem,
  type SpeakingTopic,
} from './data/pharmacyData';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { AboutSection } from './components/AboutSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { HomeDeliverySection } from './components/HomeDeliverySection';
import { ProductsSection } from './components/ProductsSection';
import { StoresSection } from './components/StoresSection';
import { CompanyDetailsSection } from './components/CompanyDetailsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { DetailModal } from './components/DetailModal';
import { SafeImage } from './components/SafeImage';

type ActiveModal =
  | { type: 'advisory'; data: AdvisoryItem }
  | { type: 'topic'; data: SpeakingTopic }
  | { type: 'article'; data: ArticleItem }
  | { type: 'product'; data: ProductCategoryItem }
  | { type: 'legal'; data: 'privacy' | 'terms' }
  | null;

const VALID_VIEWS = new Set([
  'home',
  'about',
  'home-delivery',
  'products',
  'stores',
  'company-details',
  'contact',
]);

const VIEW_TITLES: Record<string, string> = {
  home: 'Zaro Pharmcy | Generic Medicines in Amalapuram & Vizag',
  about: 'About Us – Zaro Pharmcy',
  'home-delivery': 'Home Delivery – Zaro Pharmcy',
  products: 'Our Products – Zaro Pharmcy',
  stores: 'Our Stores – Zaro Pharmcy',
  'company-details': 'Company Details & Licences – Zaro Pharmcy',
  contact: "Let's Talk – Zaro Pharmcy",
};

function getInitialView(): string {
  const hash = window.location.hash.replace(/^#/, '');
  return VALID_VIEWS.has(hash) ? hash : 'home';
}

function getCleanRootUrl(): string {
  return `${window.location.pathname}${window.location.search}`;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>(getInitialView);
  const [modal, setModal] = useState<ActiveModal>(null);
  const scrollMapRef = useRef<Record<string, number>>({});

  useEffect(() => {
    document.title = VIEW_TITLES[activeSection] ?? VIEW_TITLES.home;
  }, [activeSection]);

  useEffect(() => {
    // Keep the address bar clean (domain only, no #hash) while preserving history state
    const cleanUrl = getCleanRootUrl();
    if (!window.history.state?.view || window.location.hash) {
      window.history.replaceState(
        { view: activeSection, scrollY: window.scrollY },
        '',
        cleanUrl,
      );
    }

    const onPopState = (e: PopStateEvent) => {
      const stateView = typeof e.state?.view === 'string' ? e.state.view : '';
      const hash = window.location.hash.replace(/^#/, '');
      const next = VALID_VIEWS.has(stateView)
        ? stateView
        : VALID_VIEWS.has(hash)
          ? hash
          : 'home';
      const targetScroll =
        typeof e.state?.scrollY === 'number'
          ? e.state.scrollY
          : (scrollMapRef.current[next] ?? 0);

      setActiveSection(next);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          window.scrollTo({ top: targetScroll, behavior: 'auto' });
        });
      });
    };

    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  const handleNavigate = (id: string) => {
    const target = VALID_VIEWS.has(id) ? id : 'home';
    const currentY = window.scrollY;
    const cleanUrl = getCleanRootUrl();

    // Save current page's scroll position before leaving
    scrollMapRef.current[activeSection] = currentY;
    window.history.replaceState(
      { view: activeSection, scrollY: currentY },
      '',
      cleanUrl,
    );

    setActiveSection(target);
    if (target !== activeSection || window.location.hash) {
      window.history.pushState({ view: target, scrollY: 0 }, '', cleanUrl);
    }
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const renderModal = () => {
    if (!modal) return null;

    if (modal.type === 'advisory') {
      const item = modal.data;
      return (
        <DetailModal
          open
          onClose={() => setModal(null)}
          kicker="Advisory Guidance"
          meta={`Category ${item.number}`}
          title={item.title}
        >
          <p className="text-[15px] leading-relaxed text-[#466278]">{item.summary}</p>
          <ul className="mt-6 space-y-3">
            {item.details.map((detail) => (
              <li key={detail} className="flex items-start gap-3 text-sm leading-relaxed text-[#15334A]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#EAF7FC] p-4 text-xs leading-relaxed text-[#15334A]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
            <span>{item.reminder}</span>
          </div>
        </DetailModal>
      );
    }

    if (modal.type === 'topic') {
      const topic = modal.data;
      return (
        <DetailModal
          open
          onClose={() => setModal(null)}
          kicker="Health Awareness Topic"
          meta={`Topic ${topic.number}`}
          title={topic.title}
        >
          <p className="text-[15px] leading-relaxed text-[#466278]">{topic.summary}</p>
          <h4 className="mt-6 text-sm font-bold text-[#15334A]">Key Educational Points</h4>
          <ul className="mt-3 space-y-3">
            {topic.keyPoints.map((pt) => (
              <li key={pt} className="flex items-start gap-3 text-sm leading-relaxed text-[#15334A]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-xl bg-[#EAF7FC] p-4 text-xs leading-relaxed text-[#466278]">
            Presented for general health awareness only. This overview does not represent a scheduled event, personal consultation, or medical diagnosis.
          </p>
        </DetailModal>
      );
    }

    if (modal.type === 'article') {
      const article = modal.data;
      return (
        <DetailModal
          open
          onClose={() => setModal(null)}
          kicker={article.category}
          meta={article.readTime}
          title={article.title}
        >
          {article.image && (
            <div className="mb-6 overflow-hidden rounded-xl bg-[#EAF7FC]">
              <SafeImage
                src={article.image}
                alt={article.imageAlt ?? article.title}
                className="h-56 w-full object-cover sm:h-64"
              />
            </div>
          )}
          <div className="space-y-4 text-[15px] leading-relaxed text-[#466278]">
            {article.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-6 rounded-xl bg-[#EAF7FC] p-5">
            <h4 className="text-sm font-bold text-[#15334A]">Practical Takeaways</h4>
            <ul className="mt-3 space-y-2.5">
              {article.takeaways.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#15334A]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-[#466278]">
            Educational reading only. Consult a qualified doctor or licensed pharmacist for personal health advice.
          </p>
        </DetailModal>
      );
    }

    if (modal.type === 'product') {
      const product = modal.data;
      const isRx = product.classification === 'Prescription-Only';
      return (
        <DetailModal
          open
          onClose={() => setModal(null)}
          kicker={isRx ? 'Prescription Required' : 'OTC & Wellness Category'}
          title={product.title}
        >
          <p className="text-[15px] leading-relaxed text-[#466278]">{product.summary}</p>
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#D4E8F2] bg-[#EAF7FC]/65 p-4 text-xs leading-relaxed text-[#15334A]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
            <span>{product.scopeNote}</span>
          </div>
          <h4 className="mt-6 text-sm font-bold text-[#15334A]">Helpful Guidance</h4>
          <ul className="mt-3 space-y-3">
            {product.guidancePoints.map((pt) => (
              <li key={pt} className="flex items-start gap-3 text-sm leading-relaxed text-[#15334A]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </DetailModal>
      );
    }

    const doc = LEGAL_DOCUMENTS[modal.data];
    return (
      <DetailModal
        open
        onClose={() => setModal(null)}
        kicker="Zaro Pharmcy"
        meta={doc.updated}
        title={doc.title}
      >
        <div className="space-y-3.5">
          {doc.sections.map((section) => (
            <div key={section.heading}>
              <h4 className="text-sm font-bold text-[#15334A] sm:text-base">{section.heading}</h4>
              <p className="mt-1 text-[13px] leading-relaxed text-[#466278] sm:text-sm">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </DetailModal>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-white text-[#15334A]">
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        <main className="flex-1">
          {activeSection === 'home' && (
            <>
              <HeroCarousel onNavigate={handleNavigate} />
              <AboutSection />
              <WhyChooseSection />
              <HomeDeliverySection onNavigate={handleNavigate} />
              <ProductsSection onSelectProduct={(data) => setModal({ type: 'product', data })} />
              <StoresSection />
              <CompanyDetailsSection />
              <ContactSection />
            </>
          )}
          {activeSection === 'about' && (
            <>
              <AboutSection />
              <WhyChooseSection />
            </>
          )}
          {activeSection === 'home-delivery' && (
            <>
              <HomeDeliverySection onNavigate={handleNavigate} />
              <StoresSection />
            </>
          )}
          {activeSection === 'products' && (
            <>
              <ProductsSection onSelectProduct={(data) => setModal({ type: 'product', data })} />
              <HomeDeliverySection onNavigate={handleNavigate} />
            </>
          )}
          {activeSection === 'stores' && (
            <>
              <StoresSection />
              <CompanyDetailsSection />
            </>
          )}
          {activeSection === 'company-details' && <CompanyDetailsSection />}
          {activeSection === 'contact' && <ContactSection />}
        </main>

        <Footer
          onNavigate={handleNavigate}
          onOpenLegal={(doc) => setModal({ type: 'legal', data: doc })}
        />

        <FloatingActions />

        {renderModal()}
      </div>
    </MotionConfig>
  );
}
