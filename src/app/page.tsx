"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Activity, Upload, Image as ImageIcon } from "lucide-react";
import { useState } from "react";

export default function LandingPage() {
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newImages = Array.from(files).map(file => URL.createObjectURL(file));
      setUploadedImages(prev => [...prev, ...newImages]);
    }
  };

  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumLargeSizeLargeTitles"
        background="circleGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
            <NavbarStyleApple
            navItems={[
              { name: "About", id: "about" },
              { name: "Treatments", id: "treatments" },
              { name: "Dashboard", id: "dashboard" },
              { name: "Reviews", id: "testimonials" },
              { name: "Contact", id: "book" },
            ]}
            brandName="Dr Kate's Clinic"
          />
        </div>

        <div id="dashboard" data-section="dashboard" className="py-20 bg-gray-50">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold mb-6">Clinic Image Dashboard</h2>
                <label className="cursor-pointer inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full hover:opacity-90 transition">
                    <Upload size={20} />
                    <span>Upload Patient Images</span>
                    <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageUpload} />
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
                    {uploadedImages.map((src, idx) => (
                        <img key={idx} src={src} alt="Uploaded" className="w-full h-32 object-cover rounded-lg shadow" />
                    ))}
                </div>
            </div>
        </div>

        <div id="hero" data-section="hero">
            <HeroSplit
            background={{ variant: "radial-gradient" }}
            title="Quietly considered beauty, delivered by a doctor."
            description="Natural, understated results from Dr Kate Fretwell — a GP with twenty-three years of clinical experience. No pressure, no 'frozen' look, no hard sell."
            buttons={[{ text: "Book consultation", href: "#book" }, { text: "Explore treatments", href: "#treatments" }]}
            imageSrc="http://img.b2bpic.net/free-photo/beautician-woman-clinic-with-tablet_23-2148878884.jpg"
            imageAlt="Dr Kate Fretwell at clinic"
            mediaAnimation="blur-reveal"
            avatars={[
              { src: "http://img.b2bpic.net/free-photo/side-view-asian-doctor-with-lab-coat_23-2149870311.jpg", alt: "Doctor" },
              { src: "http://img.b2bpic.net/free-photo/female-doctor-diagnosing-melanoma-body-female-patient_23-2149365769.jpg", alt: "Doctor" },
              { src: "http://img.b2bpic.net/free-photo/woman-doctor-with-white-coat-hospital_1157-36764.jpg", alt: "Doctor" },
              { src: "http://img.b2bpic.net/free-photo/doctor-writing-medical-reports-while-talking-patient_107420-73973.jpg", alt: "Doctor" },
              { src: "http://img.b2bpic.net/free-photo/studio-image-confident-attractive-middle-aged-female-doctor-with-short-dyed-hairstyle-posing-isolated-wearing-white-coat-stethoscope_343059-2251.jpg", alt: "Doctor" },
            ]}
            avatarText="Join 2,000+ satisfied clients"
          />
        </div>

        <div id="about" data-section="about">
          <TestimonialAboutCard
            useInvertedBackground={false}
            tag="About Dr Kate"
            title="Two decades as a doctor. A quieter kind of aesthetics."
            description="Kate trained as a GP in 2002 and has spent her career looking after patients — not selling treatments. Her clinic was built for those seeking medical reassurance without the pressure."
            subdescription="Every appointment begins with an unrushed conversation. If Kate doesn't think a treatment is right for you, she'll say so."
            imageSrc="http://img.b2bpic.net/free-photo/expressive-senior-woman-posing_344912-2997.jpg"
            mediaAnimation="slide-up"
            icon={Activity}
          />
        </div>

        <div id="pricing" data-section="pricing">
          <PricingCardFive
            animationType="slide-up"
            textboxLayout="split"
            useInvertedBackground={false}
            plans={[
              { id: "botox", tag: "Popular", price: "£195", period: "from", description: "Anti-wrinkle injections with a light, conservative hand.", button: { text: "Enquire", href: "#book" }, featuresTitle: "Areas included", features: ["Forehead", "Frown lines", "Crow's feet", "DAO Lip Flip"] },
              { id: "profhilo", tag: "Renewal", price: "£280", period: "per session", description: "Bio-remodelling for deep hydration and restored bounce.", button: { text: "Enquire", href: "#book" }, featuresTitle: "Perfect for", features: ["Face", "Neck", "Hands"] },
              { id: "skin-boosters", tag: "Radiance", price: "£220", period: "per session", description: "Vitamin-rich boosters for dullness and fine lines.", button: { text: "Enquire", href: "#book" }, featuresTitle: "Results", features: ["Luminous finish", "Hydration", "Early fine lines"] },
            ]}
            title="Our Signature Treatments"
            description="A focused menu of medically-backed treatments."
          />
        </div>

        <div id="testimonial" data-section="testimonial">
          <TestimonialCardSix
            textboxLayout="split"
            useInvertedBackground={false}
            animationType="slide-up"
            testimonials={[
              { id: "t1", name: "Steph", handle: "20 years of Botox", testimonial: "The best Botox I have had in twenty years — as a result and as a clinical experience. No discomfort, no bruising.", imageSrc: "http://img.b2bpic.net/free-photo/attractive-young-middle-eastern-model-touching-her-pretty-face-with-flawless-skin-smiling_633478-949.jpg" },
              { id: "t2", name: "Carol S.", handle: "Verified client", testimonial: "Calming, reassuring, and clear about unrealistic expectations. I am over the moon with the results.", imageSrc: "http://img.b2bpic.net/free-photo/blonde-senior-woman-looking-away-close-up_23-2148286517.jpg" },
            ]}
            title="Verified client experiences"
            description="Hear directly from those who trust Dr Kate with their aesthetic journey."
          />
        </div>

        <div id="faq" data-section="faq">
          <FaqDouble
            textboxLayout="split"
            useInvertedBackground={false}
            faqs={[
              { id: "faq1", title: "Will I look done?", content: "Not if you don't want to. Our approach focuses on natural, subtle enhancement." },
              { id: "faq2", title: "Does it hurt?", content: "We use fine needles and numbing where necessary, making most treatments very comfortable." },
            ]}
            title="Common Questions"
            description="What our clients frequently ask."
            faqsAnimation="slide-up"
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactCenter
            useInvertedBackground={false}
            background={{ variant: "plain" }}
            title="Book your consultation"
            description="Fifteen minutes, no cost, no obligation. Book online today."
            buttonText="Book Consultation"
            tag="Consultation"
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterBaseCard
            logoText="Dr Kate's Clinic"
            columns={[
              { title: "Clinic", items: [{ label: "About Dr Kate", href: "#about" }, { label: "Treatments", href: "#treatments" }] },
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}