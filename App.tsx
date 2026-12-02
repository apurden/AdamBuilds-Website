import { Outlet } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Tools from './pages/Tools';
import News from './pages/News';
import Glossary from './pages/Glossary';
import About from './pages/About';
import Audit from './pages/Audit';
import AuditPrompts from './pages/AuditPrompts';
import Lantern from './pages/Lantern';
import LanternPrompts from './pages/LanternPrompts';
import Article from './pages/Article';
import NotFound from './pages/NotFound';
import { newsData } from './data/news';
import Coach from './pages/Coach';
import CoachPrompt from './pages/CoachPrompt';
import Motion from './pages/Motion';
import MotionSkill from './pages/MotionSkill';
import RecordASkill from './pages/RecordASkill';
import RecordedSkillsToolkit from './pages/RecordedSkillsToolkit';
import UsageBar from './pages/UsageBar';
import UsageBarPlugin from './pages/UsageBarPlugin';
import VideoSkill from './pages/VideoSkill';
import VideoSkillDownload from './pages/VideoSkillDownload';
import Workshop from './pages/Workshop';
import WorkshopDownload from './pages/WorkshopDownload';

const App: React.FC = () => {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};

export const routes = [
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "tools", element: <Tools /> },
      { path: "news", element: <News /> },
      {
        path: "news/:year/:month/:slug",
        element: <Article />,
        getStaticPaths: () => newsData.map(article => article.path),
      },
      { path: "glossary", element: <Glossary /> },
      { path: "about", element: <About /> },
      { path: "audit", element: <Audit /> },
      { path: "audit/prompts", element: <AuditPrompts /> },
      { path: "coach", element: <Coach /> },
      { path: "coach/prompt", element: <CoachPrompt /> },
      { path: "lantern", element: <Lantern /> },
      { path: "lantern/prompts", element: <LanternPrompts /> },
      { path: "motion", element: <Motion /> },
      { path: "motion/skill", element: <MotionSkill /> },
      { path: "record-a-skill", element: <RecordASkill /> },
      { path: "record-a-skill/toolkit", element: <RecordedSkillsToolkit /> },
      { path: "usage-bar", element: <UsageBar /> },
      { path: "usage-bar/plugin", element: <UsageBarPlugin /> },
      { path: "video", element: <VideoSkill /> },
      { path: "video/skill", element: <VideoSkillDownload /> },
      { path: "workshop", element: <Workshop /> },
      { path: "workshop/pack", element: <WorkshopDownload /> },
      { path: "404", element: <NotFound /> },
      { path: "*", element: <NotFound /> },
    ]
  },
];

export default App;
