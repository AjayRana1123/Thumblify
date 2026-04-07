import React, { useState } from 'react'
import SoftBackdrop from '../components/SoftBackdrop'
import { dummyThumbnails, type IThumbnail } from '../assets/assets'
import { div, image } from 'motion/react-client'

const MyGeneration = () => {

  const [thumbnails,setThumbails]=useState<IThumbnail>([])
  const [loading,setLoading]=useState(false);

  const fetchThumbnails=async()=>{
    setThumbails(dummyThumbnails as unknown as IThumbnail[]);
    setLoading(false);
  }

  const handleDownload=(imageUrl:string)=>{
    window.open(imageUrl,'_blank');
  }

  const handleDelete=(id:string)=>{
    console.log(id);
  }



  return (
    <> <SoftBackdrop/>
     <div className='mt-32 min-h-screen px-6 md:px-16 lg:px-24 xl:px-32'>
      {/*Header*/}
      <div className='mb-8'>
        <h1 className='text-2xl font-bold text-zinc-200 '>My Generations</h1>
        <p className='text-sm text-zinc-400 mt-1'>view and manage your generated thumbnails</p>
      </div>

      {/*loading state*/  }
      {loading && (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {Array.from({length:6}).map((_, index) => (
            <div key={index} className='rounded-2xl bg-white/6 border border-white/10 animate-pulse h-[260px]'></div>
          ))}
        </div>
      )}
     </div>
    
    </>
  
  )
}

export default MyGeneration