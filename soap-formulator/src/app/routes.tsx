import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '@/layouts/MainLayout'
import Welcome from '@/pages/Welcome'
import NotFound from '@/pages/NotFound'
import RecipesList from '@/features/recipes/pages/RecipesList'
import RecipeBuilder from '@/features/recipes/pages/RecipeBuilder'
import RecipeDetail from '@/features/recipes/pages/RecipeDetail'
import TestsList from '@/features/tests/pages/TestsList'
import TestTracker from '@/features/tests/pages/TestTracker'
import Library from '@/features/library/pages/Library'
import IngredientDetail from '@/features/library/pages/IngredientDetail'
import Showcase from '@/features/showcase/pages/Showcase'
import Profile from '@/features/user/pages/Profile'
import Settings from '@/features/user/pages/Settings'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Welcome /> },
      { path: 'recipes', element: <RecipesList /> },
      { path: 'recipes/new', element: <RecipeBuilder /> },
      { path: 'recipes/:id', element: <RecipeDetail /> },
      { path: 'tests', element: <TestsList /> },
      { path: 'tests/new', element: <TestTracker /> },
      { path: 'library', element: <Library /> },
      { path: 'library/:id', element: <IngredientDetail /> },
      { path: 'showcase', element: <Showcase /> },
      { path: 'settings', element: <Settings /> },
      { path: 'profile', element: <Profile /> },
    ],
  },
])

