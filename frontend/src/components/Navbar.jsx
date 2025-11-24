import { PlusIcon } from "lucide-react";
import { Link } from "react-router";

export default function Navbar() {
  return (
    <header className="bg-base-300 border-b border-base-content/10">
        <div className="mx-auto max-w-6xl p-4">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-mono text-primary tracking-tighter">Thinkboard</h1>
                <div className="flex items-center gap-4">
                    <Link to={'/create'} className="btn btn-primary">
                        <PlusIcon className="w-5 h-5"/>
                        <span>Create</span>
                    </Link>
                </div>
            </div>
        </div>
    </header>
  )
}
