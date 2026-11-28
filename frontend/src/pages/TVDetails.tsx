import {useParams} from "react-router-dom";

export default function TVDetails(){

    const {deviceId}=useParams();

    return(

        <div style={{padding:30}}>

            <h1>TV Management</h1>

            <h2>{deviceId}</h2>

            <hr/>

            <button>General</button>{" "}
            <button>Remote</button>{" "}
            <button>Apps</button>{" "}
            <button>IPTV</button>{" "}
            <button>WiFi</button>{" "}
            <button>Branding</button>{" "}
            <button>Messages</button>{" "}
            <button>Media</button>{" "}
            <button>Logs</button>

            <hr/>

            <h3>Status</h3>

            <table border={1} cellPadding={8}>
                <tbody>
                    <tr><td>Online</td><td>🟢</td></tr>
                    <tr><td>Last Seen</td><td>Live</td></tr>
                    <tr><td>IP</td><td>...</td></tr>
                    <tr><td>Room</td><td>...</td></tr>
                    <tr><td>Hotel</td><td>...</td></tr>
                </tbody>
            </table>

        </div>

    );

}
