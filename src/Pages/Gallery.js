import React from "react";

export default function Gallery(){
    return(
        <>
        <h1 className="text-center heading mt-5">Food Gallery</h1>
        <div className="container">
            <div className="mt-5 d-flex">
                <img className="col-8 imge" src="/images/juicy-cheeseburger.jpg"/>
                <img className="col-4 imge" src="/images/fries.jpg"/>
            </div>
            <div className="d-flex">
                <img className="col-4 imge" src="/images/toast1.avif"/>
                <img className="col-8 imge" src="/images/pasta.avif"/>
            </div>
        </div>
        </>
    )
}