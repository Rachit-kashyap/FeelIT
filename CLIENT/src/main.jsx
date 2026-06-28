import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './Redux/store.js'
import { BrowserRouter } from 'react-router-dom'
import AuthProvider from "./Sequrity/AuthProvider.jsx"
createRoot(document.getElementById('root')).render(
  <StrictMode>

<Provider store={store}>
  <AuthProvider>
<BrowserRouter>
    <App />

</BrowserRouter>
</AuthProvider>
</Provider>
  </StrictMode>,
)
