
import { RouterProvider } from 'react-router-dom'
import './App.css'
import { AuthProvider } from './context/AuthProvider'
import { router } from './Root/Root'
function App() {
  return (
    <>
  
 <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>

    </>
  )
}

export default App
