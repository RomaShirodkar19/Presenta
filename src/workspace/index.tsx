import { Button } from '@/components/ui/button';
import { useUser } from '@clerk/clerk-react'
import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Workspace() {

  const { user } = useUser();

  if(!user){
    return <div>
      <h2>Please sign in to access the workspace</h2>
      <Link to="/">
       <Button>Sign in</Button>
      </Link>
    </div>
  }
  return (
    <div>Workspace
      <Outlet/>
    </div>
  )
}

export default Workspace