import Dashboard from './pages/Dashboard';
import ProfileSetup from './pages/ProfileSetup';
import AddMedicine from './pages/AddMedicine';
import AdminPanel from './pages/AdminPanel';
import CommunityFeed from './pages/CommunityFeed';
import MyMedications from './pages/MyMedications';
import SafetyAlerts from './pages/SafetyAlerts';
import DoseReminders from './pages/DoseReminders';
import HealthGuide from './pages/HealthGuide';
import HealthTracker from './pages/HealthTracker';
import Welcome from './pages/Welcome';
import Home from './pages/Home';
import TelanganaHealthDashboard from './pages/TelanganaHealthDashboard';
import TelanganaRegistration from './pages/TelanganaRegistration';
import __Layout from './Layout.jsx';


export const PAGES = {
    "Dashboard": Dashboard,
    "ProfileSetup": ProfileSetup,
    "AddMedicine": AddMedicine,
    "AdminPanel": AdminPanel,
    "CommunityFeed": CommunityFeed,
    "MyMedications": MyMedications,
    "SafetyAlerts": SafetyAlerts,
    "DoseReminders": DoseReminders,
    "HealthGuide": HealthGuide,
    "HealthTracker": HealthTracker,
    "Welcome": Welcome,
    "Home": Home,
    "TelanganaHealthDashboard": TelanganaHealthDashboard,
    "TelanganaRegistration": TelanganaRegistration,
}

export const pagesConfig = {
    mainPage: "Dashboard",
    Pages: PAGES,
    Layout: __Layout,
};