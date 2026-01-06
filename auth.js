import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import { auth } from "./firebase.js";

const collegeDomain = "@sichontc.ac.th"; // 

// สมัครสมาชิก
window.register = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email.endsWith(collegeDomain)) {
    alert("ต้องใช้อีเมลของวิทยาลัยเท่านั้น");
    return;
  }

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("สมัครสมาชิกสำเร็จ");
      window.location.href = "login.html";
    })
    .catch(err => alert(err.message));
};

// เข้าสู่ระบบ
window.login = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      window.location.href = "home.html";
    })
    .catch(err => alert(err.message));
};