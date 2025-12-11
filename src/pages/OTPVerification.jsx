import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function OTPVerification(){
  const [code, setCode] = useState(['','','','','',''])
  const [timer, setTimer] = useState(60)
  const navigate = useNavigate()

  useEffect(()=>{
    if(timer<=0) return
    const t = setTimeout(()=>setTimer(s=>s-1),1000)
    return ()=>clearTimeout(t)
  },[timer])

  const handleChange = (i, val)=>{
    const next = [...code]
    next[i]= val.replace(/[^0-9]/g,'').slice(-1)
    setCode(next)
  }

  const handleSubmit = (e)=>{
    e.preventDefault()
    // placeholder validate
    const full = code.join('')
    if(full.length===6){
      navigate('/')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <motion.div initial={{scale:0.98, opacity:0}} animate={{scale:1, opacity:1}} transition={{duration:0.25}} className="bg-white p-6 rounded shadow w-full max-w-md">
        <h3 className="text-lg font-semibold mb-3">Enter OTP</h3>
        <p className="text-sm text-gray-600 mb-4">Enter the 6-digit code sent to your phone/email.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex justify-between space-x-2">
            {code.map((c,i)=> (
              <input key={i} value={c} onChange={e=>handleChange(i,e.target.value)} className="w-10 h-12 text-center border rounded" />
            ))}
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Resend in {timer}s</div>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Verify</button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
