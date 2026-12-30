import { useEffect, useState } from 'react';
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
import { AdvisorySection } from './components/AdvisorySection';
import { SpeakingSection } from './components/SpeakingSection';
import { TheEditSection } from './components/TheEditSection';
import { ProductsSection } from './components/ProductsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { HomeDeliverySection } from './components/HomeDeliverySection';
import { StoresSection } from './components/StoresSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DetailModal } from './components/DetailModal';
import { SafeImage } from './components/SafeImage';

type ActiveModal =
  | { type: 'advisory'; data: AdvisoryItem }
  | { type: 'topic'; data: SpeakingTopic }
  | { type: 'article'; data: ArticleItem }
  | { type: 'product'; data: ProductCategoryItem }
  | { type: 'legal'; data: 'privacy' | 'terms' }
  | null;

const SECTION_IDS = ['home', 'about', 'advisory', 'speaking', 'the-edit', 'stores', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [modal, setModal] = useState<ActiveModal>(null);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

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
        kicker="Zaro Pharmacy"
        meta={doc.updated}
        title={doc.title}
      >
        <div className="space-y-6">
          {doc.sections.map((section) => (
            <div key={section.heading}>
              <h4 className="text-base font-bold text-[#15334A]">{section.heading}</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#466278]">{section.body}</p>
            </div>
          ))}
        </div>
      </DetailModal>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#15334A]">
        <Navbar activeSection={activeSection} onNavigate={setActiveSection} />

        <main>
          <HeroCarousel onNavigate={setActiveSection} />
          <AboutSection />
          <AdvisorySection onSelectAdvisory={(data) => setModal({ type: 'advisory', data })} />
          <SpeakingSection onSelectTopic={(data) => setModal({ type: 'topic', data })} />
          <TheEditSection onSelectArticle={(data) => setModal({ type: 'article', data })} />
          <ProductsSection onSelectProduct={(data) => setModal({ type: 'product', data })} />
          <WhyChooseSection />
          <HomeDeliverySection />
          <StoresSection />
          <ContactSection />
        </main>

        <Footer
          onNavigate={setActiveSection}
          onOpenLegal={(doc) => setModal({ type: 'legal', data: doc })}
        />

        {renderModal()}
      </div>
    </MotionConfig>
  );
}
