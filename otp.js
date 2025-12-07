// function to generate 6-digit OTP
function generateOTP() {
    // generates number from 100000 to 999999 (always 6 digits)
    const otp = Math.floor(100000 + Math.random() * 900000);
    document.getElementById("otpDisplay").innerHTML = `This is your OTP: <span style="color: #4caf50; font-size: 28px;">${otp}</span>`;
}

// attach click event to button
document.getElementById("generateBtn").addEventListener("click", generateOTP);





