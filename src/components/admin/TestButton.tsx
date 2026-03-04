'use client'

import { Button } from '@/components/ui/button'

export function TestButton() {
  const handleClick = () => {
    console.log('Test button clicked!')
    alert('Test button works!')
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Button Test</h2>
      <Button 
        onClick={handleClick}
        className="mb-4"
      >
        Click Me
      </Button>
      <Button 
        variant="outline"
        onClick={handleClick}
        className="mb-4"
      >
        Outline Button
      </Button>
      <Button 
        variant="destructive"
        onClick={handleClick}
      >
        Destructive Button
      </Button>
    </div>
  )
}
