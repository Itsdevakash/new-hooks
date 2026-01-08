import { Loader2 } from 'lucide-react';
import React, { useActionState } from 'react'
import { useFormStatus} from 'react-dom';

export default function App() {

const [Message,setMessage]  =  useActionState(async(prevalue,formdata)=>{
  await new Promise(resolve => setTimeout(resolve,5000))
  const dataform =     formdata.get("title");
  return  prevalue === "" ? dataform : ""


},"")


const SubmitButton = ()=>{
 const {pending} =useFormStatus();

  return (
      <button disabled={pending} className='flex item-center  gap-2 bg-indigo-500 text-white font-medium px-8 py-3 rounded mt-4'>
       { pending &&
        <Loader2 className='animate-spin' />
       }
       Test Me
    
        </button>
  )
}

  return (


    <div className='p-8'>
      <h1 className=" text-4xl font-bold">Message: {Message} </h1>

      <form action={setMessage} className=' space-x-2 mt-3'>
      <input type="text" name="title" className='border border-black-200 px-8 py-3 rounded' required></input> 
           <SubmitButton />
        </form>
    </div>
  )
}
