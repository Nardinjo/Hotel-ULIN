import api from "../client";

export const AgentAPI = {

    heartbeat:(id:string)=>
        api.get(`/agent/${id}/heartbeat`),

    screenshot:(id:string)=>
        api.post(`/agent/${id}/screenshot`),

    reboot:(id:string)=>
        api.post(`/agent/${id}/reboot`),

    restartLauncher:(id:string)=>
        api.post(`/agent/${id}/launcher/restart`),

    installApk:(id:string,data:any)=>
        api.post(`/agent/${id}/install`,data),

    uninstallApk:(id:string,pkg:string)=>
        api.post(`/agent/${id}/uninstall`,{packageName:pkg}),

    branding:(id:string,data:any)=>
        api.post(`/agent/${id}/branding`,data),

    ota:(id:string,data:any)=>
        api.post(`/agent/${id}/ota`,data),

    logs:(id:string)=>
        api.get(`/agent/${id}/logs`),

    info:(id:string)=>
        api.get(`/agent/${id}/info`)

};
