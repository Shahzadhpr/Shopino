import React from 'react'

const CreateComment = () => {
  return (
    <div className='space-y-4 w-full'>
        <textarea className='min-h-40 rounded-lg w-full border border-line' placeholder='نظر  بده'></textarea>
        <input className='h-12 w-full rounded-lg border border-line' placeholder='نام شما:'/>
        <input className='h-12 w-full rounded-lg  border border-line' placeholder='پست الکترونیکی شما:'/>

        <button className='w-full h-12 rounded-lg bg-brand-800 text-white text-sm'>
            ثبت نظر
        </button>
    </div>
  )
}

export default CreateComment