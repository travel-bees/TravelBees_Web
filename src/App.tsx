import { useEffect } from "react";
import headerLogo from "./assets/logo.png";
import { AppProvider } from "./lib/app-context";
import { isHomeSection } from "./lib/sections";
import { scrollToId, useRoute } from "./lib/router";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { EnquiryForm } from "./components/EnquiryForm";
import { SearchOverlay } from "./components/SearchOverlay";
import { OpeningAnimation } from "./components/OpeningAnimation";
import { Home } from "./pages/Home";
import { PackagePage } from "./pages/PackagePage";
import { DestinationPage } from "./pages/DestinationPage";
import { AboutPage } from "./pages/AboutPage";
import { BlogListPage, BlogPostPage } from "./pages/BlogPages";
import { LegalPage, NotFoundPage } from "./pages/LegalPage";
import { GenerateItineraryPage } from "./pages/GenerateItineraryPage";

function Routes() {
  const route = useRoute();
  const segments = route.path.split("/").filter(Boolean);
  const first = segments[0];

  useEffect(() => {
    let target = route.anchor ?? (isHomeSection(first) ? first : undefined);
    if (
      target === "International" ||
      target === "Domestic" ||
      target === "international" ||
      target === "domestic"
    ) {
      target = "inspiration";
    }
    if (target) {
      const timer = window.setTimeout(() => scrollToId(target), 140);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0 });
  }, [route.path, route.anchor, first]);

  if (first === "generate-itinerary") return <GenerateItineraryPage />;
  if (segments.length === 0 || isHomeSection(first)) return <Home />;
  if (first === "about") return <AboutPage />;
  if (first === "blog") return segments[1] ? <BlogPostPage slug={segments[1]} /> : <BlogListPage />;
  if (first === "packages" && segments[1]) return <PackagePage key={segments[1]} slug={segments[1]} />;
  if (first === "destinations" && segments[1]) return <DestinationPage slug={segments[1]} />;
  if (first === "legal") return <LegalPage type={segments[1] ?? "privacy"} />;

  return <NotFoundPage />;
}

export default function App() {
  const route = useRoute();
  const isGenerator = route.path.replace(/^\//, "").startsWith("generate-itinerary");

  useEffect(() => {
    // Ensure the browser tab favicon always displays the header logo across all routes
    const iconLinks = document.querySelectorAll<HTMLLinkElement>("link[rel*='icon']");
    if (iconLinks.length > 0) {
      iconLinks.forEach((link) => {
        link.href = headerLogo;
      });
    } else {
      const link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/png";
      link.href = headerLogo;
      document.head.appendChild(link);
    }
  }, []);

  return (
    <AppProvider>
      {!isGenerator && <OpeningAnimation />}
      <div className={`flex min-h-screen flex-col ${isGenerator ? "bg-[#070e1b]" : "bg-cream"}`}>
        <Navbar />
        <main id="main" className="flex-1">
          <Routes />
        </main>
        {!isGenerator && <Footer />}
      </div>
      {!isGenerator && <WhatsAppButton />}
      {!isGenerator && <EnquiryForm />}
      <SearchOverlay />
    </AppProvider>
  );
}
