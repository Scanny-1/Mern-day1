function Footer(){
    return(
        <>
        <div className="flex flex-col justify-center items-center py-16 bg-green-800 gap-6">
            <div className="text-white font-semibold">Trusted by 100+ partner companies</div>
            <div className="flex justify-center items-center gap-x-14">
                <div className="text-white">HubSpot</div>
                <div className="text-white">Dropbox</div>
                <div className="text-white">Square</div>
                <div className="text-white">Intercom</div>
                <div className="text-white">Grammarly</div>
            </div>
        </div>
        </>
    );
}
export default Footer;