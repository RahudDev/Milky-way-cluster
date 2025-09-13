import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import PlatformCards from '../pages/platformServices';
import ServicesRoutes from './ServicesRoutes';
import Login from '../pages/Login';
import YoutubeSuccess from '../pages/checkoutsuccess';
import SignUp from '../pages/signup';
import VerifyEmail from '../pages/VerifyEmail';
import EmailVerificationConfirm from '../pages/EmailVerificationConfirm';
import Dashboard from '../pages/dashboard';
import ForgotPassword from '../pages/ForgotPassword';
import ResetPassword from '../pages/ResetPassword';
import AuthGuard from './authsecurity';
import Channeldata from '../pages/ChannelInfo';
import Terms from '../pages/Terms';
import Privacy from '../pages/Privacy';
import DeleteAccount from '../pages/DeleteUser';
import MilkyWayBlog from '../pages/MilkyWayBlog';
import BlogRoutes from './BlogRoutes';
import OrderHistory from '../pages/OrderHistory';
import CreatePayment from '../pages/nowPayments';
import CryptoSuccess from '../pages/CryptoSuccess';
import AffiliateProgram from '../pages/AffiliateProgram';
import AffiliateDashboard from '../pages/AffiliateDashboard';
import AffiliateDashboardRoutes from './Affiliate-dashboard-routes';
import AffiliateProgramRoutes from './Affiliate-program';
import AffiliateGuard from './AffiliateGuard';
import PendingApplication from '../components/affiliate-components/PendingApplication';
import Booking from '../pages/booking';
import GoogleCallback from '../pages/google-callback';
import FacebookLoginButton from '../pages/facebook-login';
import AIResumeGeneratorClient from '../pages/AIResumeGeneratorClient';
import PlatformChooser from '../pages/Platformfor-AI';
import AIMagicRoutes from './AI-milkyRoutes';
import Checkout from '../pages/Checkout';
import PrivacyPolicy from '../pages/StayTune/PrivacyPolicy';
import axios from 'axios';


  const handleFacebookLogin = async (accessToken: string, user: any) => {
    console.log('Facebook user:', user);
    console.log('Access token:', accessToken);

    try {
      const res = await axios.post('https://your-backend.com/api/auth/facebook', {
        accessToken,
      });

      console.log('Backend response:', res.data);
      localStorage.setItem('token', res.data.token);
      alert(`Welcome, ${res.data.user.name}`);
    } catch (err: any) {
      console.error(err.response?.data || err.message);
      alert('Login failed');
    }
  };



const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={ <AuthGuard redirectIfVerified="/dashboard" redirectIfNotVerified=""><Home /></AuthGuard>} />
      <Route path="/services/*" element={<ServicesRoutes />} />
      <Route path="/services" element={<PlatformCards />} />
      <Route path="/login" element={<AuthGuard redirectIfVerified="/dashboard" redirectIfNotVerified=""> <Login /> </AuthGuard>} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/completed" element={<YoutubeSuccess />} />
      <Route path="/completed-crypto" element={<CryptoSuccess />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/openai-resume" element={<AIResumeGeneratorClient />} />
      <Route path="/facebook-login" element={<FacebookLoginButton onLogin={handleFacebookLogin} />} />
      <Route path="/ai-milky" element={<PlatformChooser />} />
      <Route path="/ai-milky/*" element={<AIMagicRoutes />} />
      <Route path="/google-callback" element={<GoogleCallback />} />
      <Route path="/affiliate-program" element={<AffiliateGuard redirectIfAffiliator="/affiliate-dashboard" redirectIfNotAffiliator=""> <AffiliateProgram /> </AffiliateGuard>} />
      <Route path="/affiliate-program/*" element={<AffiliateGuard redirectIfAffiliator="/affiliate-dashboard" redirectIfNotAffiliator=""> <AffiliateProgramRoutes /> </AffiliateGuard>} />
      <Route path="/affiliate-dashboard" element={<AffiliateGuard redirectIfAffiliator="" redirectIfNotAffiliator="/affiliate-program"> <AffiliateDashboard /> </AffiliateGuard>} />
      <Route path="/affiliate-dashboard/*" element={<AffiliateGuard redirectIfAffiliator="" redirectIfNotAffiliator="/affiliate-program"> <AffiliateDashboardRoutes /> </AffiliateGuard>} />
      <Route path="/affiliate/pending-application" element={<PendingApplication />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/now-payments" element={<CreatePayment />} />
      <Route path="/tips-tricks/*" element={<BlogRoutes />} />
      <Route path="/tips-tricks" element={<MilkyWayBlog />} />
      <Route path="/my-orders" element={<AuthGuard redirectIfVerified="" redirectIfNotVerified="/login"> <OrderHistory /> </AuthGuard>} />
      <Route path="/checkout" element={<AuthGuard redirectIfVerified="" redirectIfNotVerified="/login"> <Checkout /> </AuthGuard>} />
      <Route path="/deletion" element={<AuthGuard redirectIfVerified="" redirectIfNotVerified="/"> <DeleteAccount /> </AuthGuard>}/>
      <Route path="/signup" element={<AuthGuard redirectIfVerified="/dashboard" redirectIfNotVerified=""> <SignUp /> </AuthGuard>} />
      <Route path="/verifyemail" element={<AuthGuard redirectIfVerified="/dashboard" redirectIfNotVerified=""> <VerifyEmail /> </AuthGuard>} />
      <Route path="/confirm-email" element={<EmailVerificationConfirm />} />
      <Route path="/dashboard" element={<AuthGuard redirectIfVerified="" redirectIfNotVerified="/login"> <Dashboard /> </AuthGuard> } />
      <Route path="/channel-info" element={<AuthGuard redirectIfVerified="" redirectIfNotVerified="/login"> <Channeldata /> </AuthGuard> } />
      <Route path="staytune/privacy-policy" element={<PrivacyPolicy />} />             
    </Routes>
  );
};

export default AppRoutes;
