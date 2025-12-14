import React from 'react'
import { Button } from '../ui/button'
import { Play, Video } from 'lucide-react'
import { HeroVideoDialog } from '../ui/hero-video-dialog'
import { SignInButton, useUser } from '@clerk/clerk-react'
import { Link } from 'react-router-dom'

function Hero() {

  const { user } = useUser();



  return (
    <div className='flex flex-col items-center justify-center mt-28 space-y-4'>
        <h2 className='font-bold text-5xl'>Create Stunning Presentations in <span className='text-primary'>Seconds</span>.🕛</h2>
        <p className=' font-medium  text-2xl text-blue-600 max-w-2xl text-center'>Turn your ideas into professional, beautifully designed slides with the power of AI, without worrying about layout, design, or formatting.</p>
        <div className='flex gap-5 mt-5'>
          <Button variant={'outline'} size={'lg'}>Watch Video <Play/></Button>
          {!user? 
            <SignInButton mode='modal'>
              <Button size={'lg'}>Get Started</Button>
            </SignInButton>
            : <Link to="/workspace">
             <Button size={'lg'}>Go to Workspace</Button>
            </Link>
          } 
        </div>

        <div className="relative max-w-3xl mt-14">
          <h2 className='font-semibold text-xl text-center mb-7'>Watch how to create AI PPT</h2>
      <HeroVideoDialog
        className="block dark:hidden"
        animationStyle="from-center"
        videoSrc="https://www.youtube.com/embed/qh3NGpYRG3I?si=4rb-zSdDkVK9qxxb"
        thumbnailSrc="https://startup-template-sage.vercel.app/hero-light.png"
        thumbnailAlt="Hero Video"
      />
      <HeroVideoDialog
        className="hidden dark:block"
        animationStyle="from-center"
        videoSrc="https://www.youtube.com/embed/qh3NGpYRG3I?si=4rb-zSdDkVK9qxxb"
        thumbnailSrc="https://startup-template-sage.vercel.app/hero-dark.png"
        thumbnailAlt="Hero Video"
      />
    </div>

    </div>
  )
}

export default Hero