import type { RouteObject } from 'react-router-dom'
import RootLayout from '../layouts/RootLayout'
import MainLayout from '../layouts/MainLayout'
import AuthLayout from '../layouts/AuthLayout'
import HomePage from '../pages/HomePage'
import LoginPage from '../pages/auth/LoginPage'
import RegisterPage from '../pages/auth/RegisterPage'
import NotFoundPage from '../pages/NotFoundPage'
import DestinationPage from '../pages/destination/DestinationPage'
import TripPlanPage from '../pages/trip-plan/TripPlanPage'
import MyPlansPage from '../pages/my-plans/MyPlansPage'
import PlanDetailPage from '../pages/my-plans/PlanDetailPage'
import { createElement } from 'react'

export const routes: RouteObject[] = [
  {
    path: '/',
    element: createElement(RootLayout),
    children: [
      {
        path: '/',
        element: createElement(MainLayout),
        children: [
          {
            index: true,
            element: createElement(HomePage)
          },
          {
            path: 'destination/:regionId',
            element: createElement(DestinationPage)
          },
          {
            path: 'trip-plan',
            element: createElement(TripPlanPage)
          },
          {
            path: 'my-plans',
            element: createElement(MyPlansPage)
          },
          {
            path: 'my-plans/:id',
            element: createElement(PlanDetailPage)
          }
        ]
      },
      {
        path: '/auth',
        element: createElement(AuthLayout),
        children: [
          {
            path: 'login',
            element: createElement(LoginPage)
          },
          {
            path: 'register',
            element: createElement(RegisterPage)
          }
        ]
      },
      {
        path: '*',
        element: createElement(NotFoundPage)
      }
    ]
  }
]
