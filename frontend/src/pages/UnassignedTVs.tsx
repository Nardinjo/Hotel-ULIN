import {useEffect,useState} from "react";
import axios from "axios";
import {Link} from "react-router-dom";

export default function UnassignedTVs(){

    const [devices,setDevices]=useState([]);

    async function load(){
        const res=await axios.get("http://localhost:3000/unassigned-tvs");
        setDevices(res.data);
    }

    useEffect(()=>{
        load();
        const t=setInterval(load,2000);
        return ()=>clearInterval(t);
    },[]);

    return(
        <div style={{padding:30}}>

            <h1>Unassigned TVs</h1>

            <table border={1} cellPadding={8}>
                <thead>
                    <tr>
                        <th>Device</th>
                        <th>IP</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>

                {devices.map((d:any)=>(
                    <tr key={d.deviceId}>
                        <td>{d.deviceId}</td>
                        <td>{d.ip}</td>
                        <td>🟢 Online</td>
                    </tr>
                ))}

                </tbody>

            </table>

            <br/>

            <Link to="/hotels">
                ← Hotels
            </Link>

        </div>
    );

}
