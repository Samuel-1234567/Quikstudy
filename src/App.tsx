import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { BadgeToasts } from './components/BadgeToasts'
import { LeaderboardSync } from './components/LeaderboardSync'
import { Navbar } from './components/Navbar'
import { PersistentHelp } from './components/PersistentHelp'
import { RequireAuth } from './components/RequireAuth'
import { AuthProvider } from './context/AuthContext'
import { GradeProvider } from './context/GradeContext'
import { PointsProvider } from './context/PointsContext'
import { SavedTopicsProvider } from './context/SavedTopicsContext'
import { StreakProvider } from './context/StreakContext'
import { AssessmentPage } from './pages/Assessment'
import { Badges } from './pages/Badges'
import { ClassicGame } from './pages/ClassicGame'
import { ConfirmEmail } from './pages/ConfirmEmail'
import { Explore } from './pages/Explore'
import { FloorIsLavaGame } from './pages/FloorIsLavaGame'
import { Games } from './pages/Games'
import { Home } from './pages/Home'
import { Leaderboard } from './pages/Leaderboard'
import { Learn } from './pages/Learn'
import { Lesson } from './pages/Lesson'
import { Login } from './pages/Login'
import { Prep } from './pages/Prep'
import { PrepMockExam } from './pages/PrepMockExam'
import { AmcTrainer } from './pages/AmcTrainer'
import { Profile } from './pages/Profile'
import { RaceGame } from './pages/RaceGame'
import { Signup } from './pages/Signup'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <GradeProvider>
          <PointsProvider>
            <StreakProvider>
              <SavedTopicsProvider>
                <LeaderboardSync />
                <BadgeToasts />
                <Navbar />
                <PersistentHelp />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/confirm-email" element={<ConfirmEmail />} />
                  <Route
                    path="/learn"
                    element={
                      <RequireAuth>
                        <Learn />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/learn/:topicId"
                    element={
                      <RequireAuth>
                        <Learn />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/explore"
                    element={
                      <RequireAuth>
                        <Explore />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/explore/:topicId"
                    element={
                      <RequireAuth>
                        <Explore />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/prep"
                    element={
                      <RequireAuth>
                        <Prep />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/prep/mock/:examId"
                    element={
                      <RequireAuth>
                        <PrepMockExam />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/prep/trainer"
                    element={
                      <RequireAuth>
                        <AmcTrainer />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/prep/:topicId"
                    element={
                      <RequireAuth>
                        <Prep />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/badges"
                    element={
                      <RequireAuth>
                        <Badges />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/games"
                    element={
                      <RequireAuth>
                        <Games />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/games/classic"
                    element={
                      <RequireAuth>
                        <ClassicGame />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/games/race"
                    element={
                      <RequireAuth>
                        <RaceGame />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/games/floor-is-lava"
                    element={
                      <RequireAuth>
                        <FloorIsLavaGame />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/leaderboard"
                    element={
                      <RequireAuth>
                        <Leaderboard />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/help"
                    element={
                      <RequireAuth>
                        {null}
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/course/:topicId/quiz/:stageId"
                    element={
                      <RequireAuth>
                        <AssessmentPage />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/course/:topicId/exam"
                    element={
                      <RequireAuth>
                        <AssessmentPage />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/course/:topicId/:stageId"
                    element={
                      <RequireAuth>
                        <Lesson />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/profile"
                    element={
                      <RequireAuth>
                        <Profile />
                      </RequireAuth>
                    }
                  />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </SavedTopicsProvider>
            </StreakProvider>
          </PointsProvider>
        </GradeProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
