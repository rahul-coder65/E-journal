import CustomFooter from "./CustomFooter";
import CustomNavbar from "./CustomNavbar";


const Base=({title = "welcome", children})=>{
    return(
        <div className="container-fluid p-0 m-0">
           

           <CustomNavbar/> 
            

            {children}


            <br/>
            <br/>
           

            {/* <h2>this is footer</h2> */}
        </div>
    )
}

export default Base;