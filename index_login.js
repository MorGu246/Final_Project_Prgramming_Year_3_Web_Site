async function handleLogin() {
    const user_name = document.getElementById('login_user').value;
    const password = document.getElementById('login_pass').value;

    if (!user_name || !password) {
        return alert("Please enter both username and password");
    }

    try {
        const response = await fetch('/auth/signin', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            // שים לב: השמות כאן (user_name) חייבים להתאים למה שהשרת מצפה לקבל
            body: JSON.stringify({ user_name: user_name, password: password })
        });

        const result = await response.json();

        if (response.ok && result.success) {
            sessionStorage.setItem('currentUser', user_name); // שמירת שם המשתמש בדפדפן
            window.location.href = "./main_menu.html"; // דף תפריט ראשי לכולם //"./info_test.html";
        } else {
            alert(result.message || "שם משתמש או סיסמה שגויים");
        }
    } catch (error) {
        console.error("Error during login:", error);
        alert("Server error, please try again later");
    }
}