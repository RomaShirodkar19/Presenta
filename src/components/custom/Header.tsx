import React from 'react'
import logo from '../../assets/logo.png';  
import { Button } from '../ui/button';
import { SignInButton, UserButton, useUser } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';

function Header() {

  const { user } = useUser();

  return (
    <div className='flex items-center justify-between px-10 shadow-md'>
        <img src={logo} alt='logo' height={100} width={130}/>
        {!user?
         <SignInButton mode='modal'>
            <Button>Get started</Button>
         </SignInButton>

         : <div className='flex gap-5 items-center'>
           <UserButton/>
           <Link to="/workspace">
             <Button>Go to Workspace</Button>
           </Link>
           
           </div>
        }
    </div>
 
  )
}

export default Header