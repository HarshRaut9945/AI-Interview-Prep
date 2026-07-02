import React from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import Home from './features/auth/pages/Home.jsx'
import AuthPage from './features/auth/pages/AuthPage.jsx'
import InterviewHome from './features/Interview/pages/Home.jsx'
import InterviewPage from './features/Interview/pages/Interview.jsx'
import { InterviewProvider } from './features/Interview/interview.context.jsx'
import Protected from './features/auth/components/Protected.jsx'
import { useAuth } from './features/auth/hooks/useAuth.js'

const InterviewLayout = ({ children }) => (
  <InterviewProvider>{children}</InterviewProvider>
)

const RootPage = () => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <main>
        <h1>Loading.......</h1>
      </main>
    )
  }

  return user ? <Navigate to='/interview' replace /> : <Home />
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootPage />,
  },
  {
    path: '/login',
    element: <AuthPage mode='login' />,
  },
  {
    path: '/register',
    element: <AuthPage mode='register' />,
  },
  {
    path: '/interview',
    element: (
      <Protected>
        <InterviewLayout>
          <InterviewHome />
        </InterviewLayout>
      </Protected>
    ),
  },
  {
    path: '/interview/:interviewId',
    element: (
      <Protected>
        <InterviewLayout>
          <InterviewPage />
        </InterviewLayout>
      </Protected>
    ),
  },
  {
    path: '*',
    element: <Navigate to='/' replace />,
  },
])
