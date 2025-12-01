import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import TechStack from './components/TechStack'
import Experience from './components/Experience'
import Blog from './components/Blog'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ERPCaseStudy from './pages/case_study/ERP_Case_Study'
import Projects from './components/Project'
import MobileAppCaseStudy from './pages/case_study/Electric_Mobile_Distribution_Case_Study'
import AnalyticsPlatformCaseStudy from './pages/case_study/dashboard_case_Study'
import HRMSERPCaseStudy from './pages/case_study/HRMS_case_study'
import SQLBackupCaseStudy from './pages/case_study/backup_replication_dev_Share'
import NotificationSystemCaseStudy from './pages/case_study/real_time_notification'

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          {/* Main Portfolio Route */}
          <Route path="/" element={
            <>
              <Navigation />
              <Hero />
              <About />
              <Projects/>
              <TechStack />
              <Experience />
              <Blog />
              <Contact />
              <Footer />
            </>
          } />
          
          {/* Case Study Route */}
          <Route path="/case-study/erp-solution" element={
            <>
              <Navigation />
              <ERPCaseStudy />
              <Footer />
            </>
          } />
          <Route path="/case-study/distribution-app-solution" element={
            <>
              <Navigation />
              <MobileAppCaseStudy/>
              <Footer />
            </>
          } />
          <Route path="/case-study/dashboard_solution" element={
            <>
              <Navigation />
              <AnalyticsPlatformCaseStudy/>
              <Footer />
            </>
          } />
          <Route path="/case-study/hrms_solution" element={
            <>
              <Navigation />
              <HRMSERPCaseStudy/>
              <Footer />
            </>
          } />

           <Route path="/case-study/SQLBackupShare" element={
            <>
              <Navigation />
              <SQLBackupCaseStudy/>
              <Footer />
            </>
          } />
          <Route path="/case-study/realTimeNotification" element={
            <>
              <Navigation />
              <NotificationSystemCaseStudy/>
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  )
}

export default App;