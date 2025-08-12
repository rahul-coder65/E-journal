import { useEffect } from 'react';
import { Container } from 'reactstrap';
import Base from '../components/Base.js';
import pic from '../components/images/haha.jpg';
import NewFeed from './NewFeed.jsx';
const Home=()=>{


    return (
        <div>
            <Base>
            {/* <h1>Homepage</h1>

            <p>welcome to home</p> */}
           {/* <Webimage/> */}
           <Container className="mt-1 ">
           <NewFeed/>
           </Container>
          
            </Base>

        </div>
    )
}

// function Webimage(){
//     return <img src={pic} width="1350" height="600" />
//    }

export default Home;