import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "./Styles/Global.scss"
import { AuthProvider } from './Context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <App />
  </AuthProvider>

)
