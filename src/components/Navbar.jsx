import { Layers } from "lucide-react";

function Navbar(){
    return(
        <>
        <div className="flex justify-between p-3 items-center text-green-800">
            <div className="flex gap-14 items-center">
                <div className="flex gap-1.5 items-center">
                <div className="flex justify-center"><Layers/></div>
                <div className="text-3xl font-bold">Clause</div>
                </div>
                <div className="flex gap-4 h-full items-center">
                <div className=" font-semibold  py-4">Solutions</div>
                <div className=" font-semibold py-4">Customers</div>
                <div className=" font-semibold py-4">Pricing</div>
                </div>
            </div>
            <div className="flex gap-2 p-2 items-center">
                <button className="flex justify-center bg-white text-green-800 rounded-2xl px-4 py-1.5">Login</button>
                <button className="flex justify-center text-white bg-green-800 rounded-2xl px-4 py-1.5">StartNow</button>    
            </div>
        </div>
        </>
    );
}
export default Navbar;