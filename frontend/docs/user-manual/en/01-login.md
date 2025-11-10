# Chapter 1: Login & Authentication

## Overview

The FOLIO Library Management System uses a secure login system with username and password authentication. The system supports bilingual interface (English/Arabic) and remembers your language preference.

## Login Page Components

![Login Page Main View](../screenshots/01-login-main.png)

**Figure 1.1: Login Page Main View**

The login page contains the following components:

### 1. System Logo & Title
- **FOLIO LMS** branding at the top center
- Purple and blue gradient background for visual appeal

### 2. Language Switcher
- Located in the top-right corner
- Toggle between English (EN) and Arabic (AR)
- Changes interface language immediately
- Your preference is saved for future visits

### 3. Username Field

![Username Field Focus](../screenshots/01-login-username-focus.png)

**Figure 1.2: Username Field - Active State**

- **Label**: "Username"
- **Icon**: User icon on the left
- **Required Field**: You must enter a username
- **Focus State**: Border highlights in blue when clicked
- **Placeholder**: Shows "Enter your username"

### 4. Password Field

![Password Field Focus](../screenshots/01-login-password-focus.png)

**Figure 1.3: Password Field - Active State**

- **Label**: "Password"
- **Icon**: Lock icon on the left
- **Required Field**: You must enter a password
- **Security**: Characters are hidden (dots/asterisks)
- **Focus State**: Border highlights in blue when clicked
- **Placeholder**: Shows "Enter your password"

### 5. Sign In Button
- **Color**: Purple gradient button
- **Text**: "Sign In"
- **Action**: Submits your credentials
- **State**: Disabled until both fields are filled

### 6. Default Credentials Display
Below the form, you'll see default test credentials:
- **Administrator**: username: `admin`, password: `Admin@123`
- **Librarian**: username: `librarian`, password: `Librarian@123`
- **Patron**: username: `patron`, password: `Patron@123`

⚠️ **Note**: These are for testing only. Change these passwords in production!

## How to Login

### Step-by-Step Instructions

1. **Open the Application**
   - Navigate to: `http://localhost:3000` (or your system URL)
   - Wait for the login page to load completely

2. **Select Your Language** (Optional)
   - Click the language switcher in top-right corner
   - Choose English (EN) or Arabic (AR)

3. **Enter Your Username**
   - Click on the username field
   - Type your username
   - Example: `admin`

4. **Enter Your Password**
   - Click on the password field
   - Type your password carefully
   - Password is case-sensitive
   - Example: `Admin@123`

5. **Click Sign In**
   - Click the purple "Sign In" button
   - Or press `Enter` on your keyboard

6. **Wait for Authentication**
   - System verifies your credentials
   - You'll be redirected to the Dashboard on success

## Common Login Scenarios

### First-Time Login (Administrator)
```
Username: admin
Password: Admin@123
```

### First-Time Login (Librarian)
```
Username: librarian
Password: Librarian@123
```

### First-Time Login (Patron)
```
Username: patron
Password: Patron@123
```

## Troubleshooting Login Issues

### Problem: "Invalid username or password"
**Causes:**
- Wrong username or password entered
- Caps Lock is ON (password is case-sensitive)
- Extra spaces before/after username

**Solutions:**
- Check your username spelling carefully
- Verify Caps Lock is OFF
- Try copy-pasting credentials if provided
- Contact system administrator if you forgot credentials

### Problem: Login button is disabled
**Cause:** Both username and password fields must be filled

**Solution:** Enter values in both fields

### Problem: Page not loading
**Causes:**
- Server is not running
- Network connection issue
- Wrong URL

**Solutions:**
- Check if backend server is running (`http://localhost:8000`)
- Check if frontend server is running (`http://localhost:3000`)
- Verify your internet connection
- Try refreshing the page (F5)

### Problem: Language doesn't change
**Cause:** Language toggle not clicked properly

**Solution:** Click the language toggle again and wait 1-2 seconds

## Security Best Practices

### For System Administrators

1. **Change Default Passwords Immediately**
   - Default passwords are publicly known
   - Change them on first login
   - Use strong password policy

2. **Password Requirements**
   - Minimum 8 characters
   - At least one uppercase letter (A-Z)
   - At least one lowercase letter (a-z)
   - At least one number (0-9)
   - At least one special character (!@#$%^&*)

3. **Account Security**
   - Never share your login credentials
   - Log out after each session
   - Don't save password in browser on public computers
   - Report suspicious login attempts

### For All Users

- **Remember Your Password**: Write it down securely offline
- **Don't Use Simple Passwords**: Avoid "password123", "admin123", etc.
- **Log Out When Done**: Always log out, especially on shared computers
- **Report Issues**: Contact IT if you suspect account compromise

## After Successful Login

Upon successful authentication:
1. You'll be redirected to the **Dashboard** (Chapter 2)
2. You'll see a success notification: "Login successful!"
3. The sidebar navigation will appear on the left
4. Your username will appear in the top-right corner
5. System starts loading your personalized data

## Next Steps

After logging in successfully:
- Proceed to **Chapter 2: Dashboard Overview** to learn about the main interface
- Learn about **Navigation** and using the sidebar menu
- Explore your **User Profile** and settings

---

**Related Chapters:**
- Chapter 2: Dashboard Overview
- Chapter 6: User Management (for admins managing user accounts)
- Appendix A: Keyboard Shortcuts

**Last Updated:** 6/11/2025
