import {BrowserRouter,Routes,Route} from 'react-router'
import HomePage from './HomePage'
import CreatePage from './CreatePage'
import DetailPage from './DetailPage'

export default function App() {
  return (
    <div className='relative h-full w-full'>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/create' element={<CreatePage/>}/>
          <Route path='/detail/:id' element={<DetailPage/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}
