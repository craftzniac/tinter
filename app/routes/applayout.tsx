import { Link, Outlet } from "react-router";
import Archive from "app/assets/archive"
import Button from "./components/button";

export default function AppLayout() {
  return (
    <div className="flex h-screen w-screen">
      {
        // <aside className="w-60 px-4 py-2 bg-surface">
        //   <header>
        //     <h2 className="font-bold text-lg">History</h2>
        //   </header>
        // </aside>
      }
      <div className="flex flex-col w-full">
        <header className="w-full px-4 py-2 flex items-center gap-1">
          <Button size="icon" variant="ghost">
            <Archive />
          </Button>
          <h1 className="md:text-xl text-base font-medium">Tinter</h1>
        </header>
        <Outlet />
      </div>
    </div>
  )
}


// <img src="assets/archive.svg" className="w-5" />
