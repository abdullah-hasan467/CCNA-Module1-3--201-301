import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ModulesPage from './pages/ModulesPage';
import ModuleDetail from './pages/ModuleDetail';
import TopicContent from './pages/TopicContent';
import QuizPage from './pages/QuizPage';
import ExamPage from './pages/ExamPage';
import FlashcardsPage from './pages/FlashcardsPage';
import LabsPage from './pages/LabsPage';
import LabDetail from './pages/LabDetail';
import ProgressPage from './pages/ProgressPage';
import SearchPage from './pages/SearchPage';
import AchievementsPage from './pages/AchievementsPage';
import PacketAnalyzerPage from './pages/PacketAnalyzerPage';
import TopologyBuilderPage from './pages/TopologyBuilderPage';
import AIAssistantPage from './pages/AIAssistantPage';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="modules" element={<ModulesPage />} />
            <Route path="modules/:moduleId" element={<ModuleDetail />} />
            <Route path="modules/:moduleId/topic/:topicId" element={<TopicContent />} />
            <Route path="quiz/:moduleId" element={<QuizPage />} />
            <Route path="exam" element={<ExamPage />} />
            <Route path="flashcards/:moduleId" element={<FlashcardsPage />} />
            <Route path="labs" element={<LabsPage />} />
            <Route path="labs/:labId" element={<LabDetail />} />
            <Route path="progress" element={<ProgressPage />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="achievements" element={<AchievementsPage />} />
            <Route path="analyzer" element={<PacketAnalyzerPage />} />
            <Route path="topology" element={<TopologyBuilderPage />} />
            <Route path="assistant" element={<AIAssistantPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
