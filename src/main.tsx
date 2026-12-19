//
import { createRoot } from 'react-dom/client'
//import { StrictMode } from 'react';
//
//
import App from './App.tsx'
import './index.css'

import  { Toaster } from 'react-hot-toast';
import AuthContextProvider from './components/context/authContext.tsx';
import UserDataProvider from './components/context/userDataContext.tsx';



//----------------------------------------------------------------------------------------//
createRoot(document.getElementById('root')!).render(


<AuthContextProvider>
  <UserDataProvider>
<App />
    <Toaster />
  </UserDataProvider>

</AuthContextProvider>





)
