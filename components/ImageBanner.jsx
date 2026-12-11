'use client'

import { useState, useRef, useEffect } from "react"

export default function ImageBanner() {
    const [isLoaded, setIsLoaded] = useState(false)
    const imgRef = useRef()

    useEffect(() => {
        if (imgRef.current.complete) {
            setIsLoaded(true)
        }
    }, [])


    return (
        <div className="banner-images">
            <img className="low-res-img" src="low_res/banner.jpeg" alt="banner-low-resolution"/>
            <img ref={imgRef} className="high-res-img" src="med_res/banner.png" alt="banner-high-res" 
            style={{opacity: isLoaded ? 1 : 0}}onLoad={() => {
                //when high level img is loaded, this callback function is executed to make it visible.
                setIsLoaded(true)
            }}/>
            <div className="cta-btns-container">
                <div>
                    <div>
                        <h3>Welcome to</h3>
                        <h1>The Gfeigh Store</h1>
                    </div>
                    <div>
                        <button>Shop Stickers</button>
                        <button>Shop Planner</button>
                    </div>
                </div>
            </div>
        </div>
    )
}