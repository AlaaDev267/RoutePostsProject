import {ArrowLeft} from '@gravity-ui/icons';

import error from "../../assets/404 error lost in space-rafiki (2).svg";
import { useNavigate } from 'react-router';
import { useContext } from 'react';
import { authContext } from '../context/authContext';


//----------------------------------------------------------------------//
export default function NotFound() {
const context = useContext(authContext);

if (!context) {
  throw new Error("AuthProvider is missing");
}
const { token } = context;



  const navigate= useNavigate();
function handleGoHome() {
  navigate(token ? "/app/feed" : "/");
}


  return (
    <>

<div className="container mx-auto  grid grid-cols-1 lg:grid-cols-[50%_50%]  px-10 px-30  py-30">

    <div className='mt-40'>
      <p className="block  primary-text font-bold text-xl mb-3">
        404 error
      </p>
      <h1 className="text-block font-bold text-4xl mb-4">
       We can't find that page
      </h1>
      <p className="text-accent">
Sorry, the page you are looking for doesn't exist or has been moved.
      </p>

      <div className="flex  flex-wrap items-center gap-6 mt-8">
        <button className='flex gap-3 bg-card  items-center primary-text p-3 font-bold text-lg border border-slate-300  rounded-xl'
onClick={() => navigate(-1)}
        >
<ArrowLeft />

           Go back
        </button>

      <button className='flex gap-2 bg-blue-800  items-center text-white p-3 font-bold text-lg border border-slate-300  rounded-xl'
      onClick={ () => handleGoHome()}
      >

Take me home


        </button>


      </div>

</div>
<div>
  <img src={error} className="w-[500px] h-[500px] object-contain mt-10" />
</div>



    </div>



    </>
  )
}
