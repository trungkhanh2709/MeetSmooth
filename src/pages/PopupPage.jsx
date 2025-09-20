import React, { useEffect, useState } from "react";
import axios from "axios";
import ChatUI from "../component/ChatUI";
export default function PopupPage({ onStartMeeting, cookieUserName }) {
const VITE_URL_BACKEND = 'https://api-as.reelsightsai.com'



  return (
 <div>
  <ChatUI />
 </div>
  );
}
