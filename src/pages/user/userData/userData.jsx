import { useEffect, useState } from "react";
import { fetchUserData } from "../../../Routes/user";

export function UserData() {
    const [userData, setUserData] = useState([]);
    
    useEffect(() => {
        const loadData = async () => {
            try {
                await fetchUserData((data) => {
                    setUserData(data);
                    console.log("User Data:", data);
                });
            } catch (error) {
                console.error(error);
            }
        };
        loadData();
    }, []);
    
    
    return userData
}
