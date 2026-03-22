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

export const logout = async () => {
    fetch(`${API_BASE}/logout/user`,{ 
        method: "POST",
        credentials: 'include'
        }
    )
}