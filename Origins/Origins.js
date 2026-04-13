
const correctHash = "dde6e8974b46a1eddcd7ea3bbb899342f48cad896b47275a6f806062ec5ca14c";

async function checkPassword() {
    const input = document.getElementById('userInput').value;
    const feedback = document.getElementById('feedback');
    
    const msgUint8 = new TextEncoder().encode(input);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    if (hashHex === correctHash) {
        window.location.href = "https://docs.google.com/document/d/1j2bRsg4ANjBhGY-yjpfU0B1nm2hvKn-86y32u_D0Hv0/edit?usp=sharing";
    } else {
        feedback.textContent = "Access Denied";
        feedback.style.color = "red";
    }
}

document.getElementById('submitBtn').addEventListener('click', checkPassword);
document.getElementById('userInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') checkPassword();
});

