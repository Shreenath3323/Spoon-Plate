import React,{useState} from "react";

export default function Login(){

    const [isSignUp, setIsSignUp] = useState(false);

    const toggleForm = (event)=>{
        event.preventDefault();
        setIsSignUp(!isSignUp);
    };

    return(
        <>
             <div className="card login">
        <div className="card-header text-center display-6">
            {isSignUp?"Sign Up":"Login"}
        </div>
            
        <div className="card-body  ">
            <form className="loginForm">
                {isSignUp?(
                    <>
                 <div className="mb-3">
                        <label htmlFor="fullname" className="form-label">Full Name :</label>
                        <input type="text" className="form-control" id="fullname" placeholder="Enter Full Name"/>
                    </div>

                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email :</label>
                        <input type="email" className="form-control" id="email" placeholder="Enter Email"/>
                    </div>
                    </>
                ):null}  

                <div className="mb-3">
                    <label htmlFor="username" className="form-label">Username :</label>
                    <input type="text" className="form-control" placeholder="Enter Username"/>
                </div>
                
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password :</label>
                    <input type="password" className="form-control" placeholder="Enter Password"/>
                </div>
                
                <div className="d-flex justify-content-between align-items-center">
                <button type="submit" className="btn btn-success">{isSignUp?"Sign Up":"Login"}</button>
                <p className="mx-0 my-0">{isSignUp ? "Already have an account?": "Don't have an account?" }
                    <a className="SignUp color-success" href="#" onClick={toggleForm}>{isSignUp?"Login":"Sign Up"}</a> </p>
                </div>
            </form>
        </div>
    </div>
        </>
    )
}