import Sidebar from './Sidebar'
import { Outlet } from 'react-router'

function Root() {
  return (
    <>
    <Sidebar/>
    <Outlet></Outlet>
    </>
  )
}

export default Root