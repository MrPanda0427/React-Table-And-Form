import React from 'react'

const Form = () => {
  return (
    <>
    <h2 className='text-xl font-semibold mb-2'>Form and Table Example</h2>
    <form className='border rounded-lg p-4'>
        <input className='w-full p-2 border rounded-lg mb-2'
        type="text" 
        placeholder='Name' />

        <input className='w-full p-2 border rounded-lg mb-2'
        type="text"
        placeholder='Email' />
        <button className='bg-blue-500 py-2 px-4 rounded-lg'
        type='submit'>Add</button>
    </form>
    </>
  )
}

export default Form