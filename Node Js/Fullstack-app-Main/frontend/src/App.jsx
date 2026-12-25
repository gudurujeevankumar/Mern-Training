import { RouterProvider } from 'react-router-dom'
import { routes } from './routes/routes'
import { ToastContainer } from 'react-toastify'
import ThemeProvider from './ThemeProvider'

function App() {
  return (
    <ThemeProvider>
      <RouterProvider router={routes}/>
      <ToastContainer />
    </ThemeProvider>
  )
}

export default App
