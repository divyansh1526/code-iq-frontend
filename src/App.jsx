import {SignedOut, SignedIn, SignInButton, SignOutButton, UserButton} from '@clerk/clerk-react'

const App = () => {
  return (
    <>
      <div>hello</div>
      <SignedOut>
        <SignInButton mode='modal'/>
      </SignedOut>

      <SignedIn>
        <SignOutButton/>
      </SignedIn>

      <UserButton/>
    </>
  )
}

export default App