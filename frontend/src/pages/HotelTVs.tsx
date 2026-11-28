import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function HotelTVs() {

  const { id } = useParams();

  const [devices,setDevices]=useState<any[]>([]);

  async function load(){
    const res=await axios.get("http://localhost:3000/devices");
    setDevices(res.data);
  }

  useEffect(()=>{
    load();
    const t=setInterval(load,2000);
    return ()=>clearInterval(t);
  },[]);

  async function assign(device:any){

    const roomNumber=prompt("Room Number");

    if(!roomNumber) return;

    const floor=prompt("Floor","1") || "1";

    const roomType=prompt("Room Type","Standard") || "Standard";

    await axios.post("http://localhost:3000/assign-tv",{

      deviceId:device.deviceId,

      hotelId:id,

      roomNumber,

      floor,

      roomType

    });

    alert("TV Assigned");

    load();

  }

  return(

    <div style={{padding:30}}>

      <h1>Hotel {id}</h1>

      <h2>Online TVs</h2>

      <table border={1} cellPadding={8}>

        <thead>

          <tr>

            <th>Device</th>

            <th>IP</th>

            <th>Current Room</th>

            <th></th>

          </tr>

        </thead>

        <tbody>

          {devices.map((d:any)=>(

            <tr key={d.deviceId}>

              <td>{d.deviceId}</td>

              <td>{d.ip}</td>

              <td>{d.room}</td>

              <td>

                <button onClick={()=>assign(d)}>

                  Assign

                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}
