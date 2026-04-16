import { Navbar } from "../components/Navbar"
import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import UseEmail from "../components/UseEmail";



export const Email = () => {
    return(
        <>
        <Navbar/>
        <UseEmail/>
        </>
    )
}