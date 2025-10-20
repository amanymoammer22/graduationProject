import axios from "axios";
import { backendUrlApi } from ".";

export const getDiscountSettings = async () => {
    const { data } = await axios.get(`${backendUrlApi}api/v1/discount-settings/public`);
    console.log(data.data);
    return data.data; 
};
