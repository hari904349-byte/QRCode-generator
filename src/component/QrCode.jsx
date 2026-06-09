import { useState } from "react"

export const QrCode = () => {

  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);

  const [qrData, setQrData] = useState('https://portfolio-og82.vercel.app/');

  const [qrSize, setQrSize] = useState('150');



  async function generateQR(){
     setLoading(true);

     try{
      const url=`https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;
      setImage(url);
     }catch(error){
      console.error("Error",error);
     }finally{
      setLoading(false);
     }
  }
    function downloadQR(){
    fetch(image).then((response)=> response.blob())
    .then((blob) =>{
      const link = document.createElement('a');
      link.href =URL.createObjectURL(blob);
      link.download = 'qrcode.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }).catch((error)=>{
      console.log("Error in download ", error);
    })
  }
  return (
    <div className="app-container">
      {loading && <p>Please Wait...</p>}
      <h1>QR CODE Generator</h1>

      {image && <img src={image} alt="" className="qr-code-image"/>}

        <div>
          <label htmlFor="dataInput" className="input-label">Data for Qr Code</label>
          <input type="text" value={qrData}id="dataInput" placeholder="Enter the data for Qr Code" onChange={(e)=>{
              setQrData(e.target.value);
          }}  />


          <label htmlFor="sizeInput" className="input-label">Image Size (eg ., 150) </label>
          <input type="text" id="sizeInput" placeholder="Enter the size for Qr Code" value={qrSize} onChange={(e)=>{
            setQrSize(e.target.value);
          }}/>

          <button className="generate-button" disabled={loading} onClick={generateQR}>Generate QR</button>
          <button className="download-button" onClick={downloadQR}>Download QR</button>

          
        </div>

        <p className="footer">Designed by <a href="https://portfolio-og82.vercel.app/">Hariharan</a></p>

    </div>
    
  )
}
