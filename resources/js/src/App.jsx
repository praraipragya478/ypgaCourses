import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthContext';
import AppLayout from './layout/AppLayout';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import OrdersPage from './pages/orders/OrdersPage';
import PaymentsPage from './pages/orders/PaymentsPage';
import InvoicesPage from './pages/orders/InvoicesPage';
import SubscriptionsPage from './pages/orders/SubscriptionsPage';
import LearningPage from './pages/learning/LearningPage';
import CoursePage from './pages/learning/CoursePage';
import AssignmentsPage from './pages/learning/AssignmentsPage';
import VideoHistoryPage from './pages/learning/VideoHistoryPage';
import NotesPage from './pages/learning/NotesPage';
import QuizzesPage from './pages/quizzes/QuizzesPage';
import QuizPage from './pages/quizzes/QuizPage';
import MyResultsPage from './pages/quizzes/MyResultsPage';

function PrivateRoute({ children }) {
    const { token } = useAuth();
    if (!token) return <Navigate to="/login" replace />;
    return children;
}

export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />

                    <Route
                        path="/*"
                        element={
                            <PrivateRoute>
                                <AppLayout />
                            </PrivateRoute>
                        }
                    >
                        <Route index element={<Navigate to="/dashboard" replace />} />
                        <Route path="dashboard" element={<DashboardPage />} />

                        <Route path="orders" element={<OrdersPage />} />
                        <Route path="payments" element={<PaymentsPage />} />
                        <Route path="invoices" element={<InvoicesPage />} />
                        <Route path="subscriptions" element={<SubscriptionsPage />} />

                        <Route path="learning" element={<LearningPage />} />
                        <Route path="learning/courses/:courseId" element={<CoursePage />} />
                        <Route path="assignments" element={<AssignmentsPage />} />
                        <Route path="video-history" element={<VideoHistoryPage />} />
                        <Route path="notes" element={<NotesPage />} />

                        <Route path="quizzes" element={<QuizzesPage />} />
                        <Route path="quizzes/:quizId" element={<QuizPage />} />
                        <Route path="my-results" element={<MyResultsPage />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

