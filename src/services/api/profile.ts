import axios from "axios"
import api from "../axios"


const API_URL = 'http://localhost:3000/profiles'

export interface User {
  id: number;
  name: string;
  avatar?: string;
  role?: string;
  bio?: string;
  location?: string;
  email?: string;
  verified?: boolean;
  courses: number;
  certificates: number;
  points: number;
}[]

export const getUsers = async () => {

    const respunse = await axios.get(API_URL)

    return respunse.data
    
}

export const updateProfile = async (data:User) => {
    const respunse = await axios.put(API_URL,data)

    return respunse.data
}