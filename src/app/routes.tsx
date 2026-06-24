import { createBrowserRouter } from "react-router";
import { Layout } from "./layout";
import SavedTendersPage from "./pages/SavedTendersPage";
import DashboardPage from "./pages/Dashboard";
import HomePage from "./pages/HomePage";
import GemConsultantPage from "./pages/GemConsultantPage";
import TendersPage from "./pages/TendersPage";
import TenderDetailPage from "./pages/TenderDetailPage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import AboutPage from "./pages/AboutPage";
import ResourcesPage from "./pages/ResourcesPage";
import ResourceDetailPage from "./pages/ResourceDetailPage";
import FAQPage from "./pages/FAQPage";
import ContactPage from "./pages/ContactPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import NotFoundPage from "./pages/NotFoundPage";
import TrainingModulesPage from "./pages/TrainingModulesPage";
import ReviewsPage from "./pages/ReviewsPage";
import ApplicationsPage from "./pages/ApplicationsPage";
import ProfilePage from "./pages/ProfilePage";
import AdminPage from "./pages/AdminPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "dashboard", Component: DashboardPage },
      { path: "saved-tenders", Component: SavedTendersPage },
      { path: "gem-consultant", Component: GemConsultantPage },
      { path: "tenders", Component: TendersPage },
      { path: "tenders/:id", Component: TenderDetailPage },
      { path: "services", Component: ServicesPage },
      { path: "services/:serviceSlug", Component: ServiceDetailPage },
      { path: "training", Component: TrainingModulesPage },
      { path: "reviews", Component: ReviewsPage },
      { path: "about", Component: AboutPage },
      { path: "resources", Component: ResourcesPage },
      { path: "resources/:slug", Component: ResourceDetailPage },
      { path: "faq", Component: FAQPage },
      { path: "contact", Component: ContactPage },
      { path: "privacy", Component: PrivacyPage },
      { path: "terms", Component: TermsPage },
      { path: "*", Component: NotFoundPage },
      {
  path: "/applications",
  Component: ApplicationsPage,
},
{
  path: "/profile",
  Component: ProfilePage,
},
{
  path: "/admin",
  Component: AdminPage,
},
    ],
  },
]);