'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { SITE } from '@/lib/data'

const ChatBot = dynamic(() => import('./ChatBot'), { ssr: false })

export default function FloatingActionButtons() {
  const [showChat, setShowChat] = useState(false)
  const [hasOpenedChat, setHasOpenedChat] = useState(false)

  // Phones have no floating buttons; the tab bar's Talk sheet opens the chat instead.
  useEffect(() => {
    const open = () => { setHasOpenedChat(true); setShowChat(true) }
    window.addEventListener('lyra:open-chat', open)
    return () => window.removeEventListener('lyra:open-chat', open)
  }, [])

  const openMaps = () => {
    const encodedAddress = encodeURIComponent(SITE.address)
    const googleMapsUrl = `https://maps.google.com/maps?q=${encodedAddress}`
    
    // Check if it's mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    
    if (isMobile) {
      try {
        // For iOS devices - try Apple Maps first
        if (/iPad|iPhone|iPod/.test(navigator.userAgent)) {
          window.location.href = `maps://maps.google.com/maps?q=${encodedAddress}`
        } 
        // For Android devices - try Google Maps app
        else if (/Android/.test(navigator.userAgent)) {
          window.location.href = `intent://maps.google.com/maps?q=${encodedAddress}#Intent;scheme=https;package=com.google.android.apps.maps;end`
        }
        // Fallback for other mobile devices
        else {
          window.open(googleMapsUrl, '_blank')
        }
      } catch (error) {
        // Fallback to web maps if native apps fail
        window.open(googleMapsUrl, '_blank')
      }
    } else {
      // Desktop - open Google Maps in new tab
      window.open(googleMapsUrl, '_blank')
    }
  }

  return (
    <>
      {/* Chat Component — only mounted after first open, so its JS chunk isn't part of the initial page load */}
      {hasOpenedChat && <ChatBot isOpen={showChat} setIsOpen={setShowChat} />}
      
      {/* Floating Action Buttons - positioned to avoid mobile nav and chat overlap */}
      <div className="fab-stack fixed right-6 z-40 hidden flex-col gap-3 md:flex">

        {/* Maps Button */}
        <div className="relative group">
          <button
            onClick={openMaps}
            aria-label="Get directions to Lyra Enterprises"
            className="w-14 h-14 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center group"
            title="Get Directions"
          >
            <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
          {/* Tooltip */}
          <div className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
            Get Directions
          </div>
        </div>

        {/* Chat Button - only show if chat is not open */}
        {!showChat && (
          <div className="relative group">
            <button
              onClick={() => { setHasOpenedChat(true); setShowChat(true) }}
              aria-label="Chat with us"
              className="w-14 h-14 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center group"
              title="Chat with us"
            >
              <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </button>
            {/* Tooltip */}
            <div className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
              Chat with us!
            </div>
          </div>
        )}
      </div>
    </>
  )
}