'use client'

import { useState } from 'react'

export default function EmailInput(){
    const [email, setEmail] = useState('')

    async function handleAddSubscriber() {
        //email validator
        try {
            //write the post fetch request to send email to service for newsletter
        }catch(err){
            console.log("failed to add subscriber: ", err.message)
        }
    }

    return (
        <div className="sign-up">
            <input value={email} onChange={(e) => {
                setEmail(e.target.value)
            }}placeholder="Email address..."/>
            <button onClick={handleAddSubscriber}className="button-card">Sign Up</button>
        </div>
    )
}