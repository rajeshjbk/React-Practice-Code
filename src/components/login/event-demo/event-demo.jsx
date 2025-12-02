import axios from "axios";
import { useEffect, useState } from "react";
import './event-demo.css';
export function EventDemo() {
  
    const [mobiles, setMobiles] = useState([{ img_src: '' }]);
    const[preview, setPreview] = useState('apple.png')
    useEffect(() => {
        axios.get("mobiles.json")
            .then(response => {
                setMobiles(response.data);
            })
        
    }, [])

    function handleMouseOver(e) {

        setPreview(e.target.src);
    }
    
  return (
    <div className="container-fluid">
          <div className="mt-4 row">
              <nav className="col-2">
                  {
                      mobiles.map(mobile =>
                          <div className="my-4 thumbnail" style={{ width: '75px' }} key={mobile.img_src}>
                              <img  onMouseOver={handleMouseOver} src={mobile.img_src} width="100" height="100" alt=""/>
                          </div>
                      )
                  }
              </nav>
              <main className="col-10">
                  <img src={preview} alt="" width="25%" height="400" />
              </main>
       </div>
    </div>
  );
}
