import { ImageCompare } from './ImageCompare.tsx'
import './App.css'

function App() {
  return (
    <main className="stage">
      <ImageCompare
        leftSrc="/images/DSC00383.jpg"
        rightSrc="/images/DSC00382.jpg"
        leftAlt="Photo DSC00382"
        rightAlt="Photo DSC00383"
      />
    </main>
  )
}

export default App
