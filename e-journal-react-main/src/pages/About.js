
import { Link } from 'react-router-dom';
import { Container, Spinner, UncontrolledCarousel } from 'reactstrap';
import Base from '../components/Base.js';
import background from '../components/images/back.jpg';

const About=()=>{
    return (
        <div style={{  
            backgroundPosition: 'center',
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                width: '100vw',
                height: '117vh'
            }}> 
            <Base>
            
            <Container className="text-center mt-2">
      <>
            <Spinner color="primary" type="grow" size="sm">
              Loading...
            </Spinner>
            <Spinner color="secondary" type="grow" size="sm">
              Loading...
            </Spinner>
            <Spinner color="success" type="grow" size="sm">
              Loading...
            </Spinner>
            <Spinner color="danger" type="grow" size="sm">
              Loading...
            </Spinner>
            <Spinner color="warning" type="grow" size="sm">
              Loading...
            </Spinner>
            <Spinner color="info" type="grow" size="sm">
              Loading...
            </Spinner>
            
          </>
          <br/>
        
        <p className="btn btn-dark border-0 mt-3 ">A secret blog, "definitely not" for everyone, but only for a set of special people ! HAHA</p>
        


        <UncontrolledCarousel className="mt-2"
          items={[
            {
              //   altText: "Slide 1",
              //   caption: "Slide 1",
              key: 1,
              src: "https://picsum.photos/id/678/1200/600",
            },
            {
              //   altText: "Slide 2",
              //   caption: "Slide 2",
              key: 2,
              src: "https://picsum.photos/id/456/1200/600",
            },
            {
              //   altText: "Slide 3",
              //   caption: "Slide 3",
              key: 3,
              src: "https://picsum.photos/id/124/1200/600",
            },
          ]}
        />
      </Container>
            
            </Base>
        </div>
    )
}

export default About;