import { JapaneseYen } from "lucide-react"
import { API_BASE } from "../constants"



export const fetchUserData = async (setUserData) =>{
        try {
            const res = await fetch(`${API_BASE}/user/user_data`,{
                method: 'GET',
                credentials: 'include'
            })
            const data = await res.json()
            
            setUserData(data)
        } catch(error){
            console.error("Unable to Fetch user Data", error)
        }
    }


export const fetchVehicles = async (setVehicles) => {
            try {
                const res = await fetch(`${API_BASE}/user/vehicles`, {
                    method: "GET",
                    credentials: "include"
                })

                const data = await res.json()
                setVehicles(data)

            }catch(error){
                console.error(error)
            } 
        }

export const isNewUser = async (setHasVehicle) => {
        try {
            const res = await fetch(`${API_BASE}/user/user_data`,{
                credentials: 'include'
            })
            const data = await res.json()
            
            
            if (data.primaryVehicle != 'None') {
                setHasVehicle(true)
            }
            
        } catch(error){
            console.error("Unable to Fetch user Data", error)
        }
    }

export const addNewVehicle = async (new_Vehicle) => {
    
    
            try {
                const res = await fetch(`${API_BASE}/user/vehicles`,{
                    method: 'POST',
                    headers: {
                        "Content-Type": 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify(new_Vehicle)
                })
                const rawText = await res.text();
                const data = JSON.parse(rawText);
    
                if (data.status === 200){
                    
                    alert('Vehicle added successfully');
                } 
            } catch(error) {
                console.error(error)
            }
            
}

export const addNewBooking = async (new_db_parking_booking) => {
                try {
                    const res = await fetch(`${API_BASE}/user/spot-booking`, {
                        method: 'POST',
                        headers: {
                            "Content-Type": 'application/json'
                        },
                        credentials: 'include',
                        body: JSON.stringify(new_db_parking_booking)
                    })
                    const rawText = await res.text();
                    const data = JSON.parse(rawText);

                    if (data.status === 200){
                    
                    alert('Booking added successfully');
                } 
                } catch(error) {
                    console.error(error)
                }
}

export const getSpotBookings = async () => {
    try {
        const res = await fetch(`${API_BASE}/user/upcoming-bookings`, {
            method: 'GET',
            credentials: 'include'
        })

        const data = await res.json();
        console.log(data)
        return data
    } catch(error){
        console.error(error)
    }
}

export const logout = async () => {
    fetch(`${API_BASE}/logout/user`,{ 
        method: "POST",
        credentials: 'include'
        }
    )
}

export const tierChange = async (tierName)=> {
    
    try {
    const payload = {"tierName": `${tierName}`}
    const res = await fetch(`${API_BASE}/user/tier-upgrade`,{
        method: "PATCH",
        credentials: 'include',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload) 
    })

    const data = await res.json();

    if (data.status == 200){
        alert(`Upgraded to ${tierName} plan successfully!`);
    }} catch(error){
        console.error("Detail", error)
    }
    
}

export const addBalance = async (payload) => {
    try {
        const res = await fetch(`${API_BASE}/user/addBalance`,{
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        })

        const data = await res.json();

        if (data.status == '200'){
            alert('Payment Successful! Balance Updated.');
        }
    } catch(error){
        console.error("Detail", error)
    }
}