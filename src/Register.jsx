import React, { useState } from 'react';

const Register = () => {
  // State variables for each field
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [birthday, setBirthday] = useState('');
  const [favoriteTeam, setFavoriteTeam] = useState('');
  const [favoriteLeague, setFavoriteLeague] = useState('');
  const [ageError, setAgeError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [usernameError, setUsernameError] = useState('');

  const calculateAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const validatePassword = (pwd) => {
    const hasMinLength = pwd.length >= 6;
    const hasSpecialChar = /[!#$%^&*]/.test(pwd);
    return hasMinLength && hasSpecialChar;
  };

  const validateEmail = (mail) => {
    return mail.includes('@');
  };

  const validateUsername = (user) => {
    const hasNoSpace = !user.includes(' ');
    const hasNumber = /[0-9]/.test(user);
    return hasNoSpace && hasNumber;
  };

  const handleUsernameChange = (e) => {
    const user = e.target.value;
    setUsername(user);
    
    if (user && !validateUsername(user)) {
      setUsernameError('Username must not contain spaces and must include at least 1 number.');
    } else {
      setUsernameError('');
    }
  };

  const handleEmailChange = (e) => {
    const mail = e.target.value;
    setEmail(mail);
    
    if (mail && !validateEmail(mail)) {
      setEmailError('Email must include the @ symbol.');
    } else {
      setEmailError('');
    }
  };

  const handlePasswordChange = (e) => {
    const pwd = e.target.value;
    setPassword(pwd);
    
    if (pwd && !validatePassword(pwd)) {
      setPasswordError('Password must be at least 6 letters and include a special character (!#$%^&*).');
    } else {
      setPasswordError('');
    }
  };

  const handleConfirmPasswordChange = (e) => {
    const confirmPwd = e.target.value;
    setConfirmPassword(confirmPwd);
    
    if (confirmPwd && !validatePassword(confirmPwd)) {
      setConfirmPasswordError('Password must be at least 6 letters and include a special character (!#$%^&*).');
    } else {
      setConfirmPasswordError('');
    }
  };

  const handleBirthdayChange = (e) => {
    const date = e.target.value;
    setBirthday(date);
    
    if (date) {
      const age = calculateAge(date);
      if (age < 16) {
        setAgeError(`You must be at least 16 years old. You are currently ${age} years old.`);
      } else {
        setAgeError('');
      }
    } else {
      setAgeError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (ageError || passwordError || confirmPasswordError || emailError || usernameError) {
      alert('Please fix the validation errors before submitting.');
      return;
    }
    console.log({
      username,
      email,
      password,
      confirmPassword,
      firstName,
      lastName,
      birthday,
      favoriteTeam,
      favoriteLeague,
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-white/10">
        <button className="text-white/80 hover:text-white transition-colors rotate-180">
          <svg fill="currentColor" height="24" viewBox="0 0 256 256" width="24" xmlns="http://www.w3.org/2000/svg">
            <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path>
          </svg>
        </button>
        <h1 className="text-xl font-bold text-white text-center flex-1 -mr-6 opacity-0">הרשמה</h1>
      </header>

      {/* Main */}
      <main className="flex-1 flex flex-col justify-center p-4">
        <div className="w-full max-w-md mx-auto space-y-4">
          {/* Title */}
          <div className="flex flex-col items-center mb-8">
            <h2 className="text-3xl font-bold text-brand-green mb-2">GOALSCORE</h2>
            <h1 className="text-2xl font-bold text-white text-center">הרשמה</h1>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              className={`w-full bg-black/20 dark:bg-white/5 border rounded-lg h-14 px-4 text-white placeholder-white/40 focus:ring-primary focus:border-primary transition text-right ${
                usernameError
                  ? 'border-red-500 dark:border-red-500'
                  : 'border-white/10 dark:border-white/10'
              }`}
              placeholder="שם משתמש"
              type="text"
              value={username}
              onChange={handleUsernameChange}
            />
            {usernameError && (
              <p className="text-red-500 text-sm">{usernameError}</p>
            )}
            <input
              className={`w-full bg-black/20 dark:bg-white/5 border rounded-lg h-14 px-4 text-white placeholder-white/40 focus:ring-primary focus:border-primary transition text-right ${
                emailError
                  ? 'border-red-500 dark:border-red-500'
                  : 'border-white/10 dark:border-white/10'
              }`}
              placeholder="אימייל"
              type="email"
              value={email}
              onChange={handleEmailChange}
            />
            {emailError && (
              <p className="text-red-500 text-sm">{emailError}</p>
            )}
            <input
              className={`w-full bg-black/20 dark:bg-white/5 border rounded-lg h-14 px-4 text-white placeholder-white/40 focus:ring-primary focus:border-primary transition text-right ${
                passwordError
                  ? 'border-red-500 dark:border-red-500'
                  : 'border-white/10 dark:border-white/10'
              }`}
              placeholder="סיסמה"
              type="password"
              value={password}
              onChange={handlePasswordChange}
            />
            {passwordError && (
              <p className="text-red-500 text-sm">{passwordError}</p>
            )}
            <input
              className={`w-full bg-black/20 dark:bg-white/5 border rounded-lg h-14 px-4 text-white placeholder-white/40 focus:ring-primary focus:border-primary transition text-right ${
                confirmPasswordError
                  ? 'border-red-500 dark:border-red-500'
                  : 'border-white/10 dark:border-white/10'
              }`}
              placeholder="אישור סיסמה"
              type="password"
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
            />
            {confirmPasswordError && (
              <p className="text-red-500 text-sm">{confirmPasswordError}</p>
            )}
            <input
              className="w-full bg-black/20 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-lg h-14 px-4 text-white placeholder-white/40 focus:ring-primary focus:border-primary transition text-right"
              placeholder="שם פרטי"
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <input
              className="w-full bg-black/20 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-lg h-14 px-4 text-white placeholder-white/40 focus:ring-primary focus:border-primary transition text-right"
              placeholder="שם משפחה"
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
            <input
              className={`w-full bg-black/20 dark:bg-white/5 border rounded-lg h-14 px-4 text-white placeholder-white/40 focus:ring-primary focus:border-primary transition text-right ${
                ageError
                  ? 'border-red-500 dark:border-red-500'
                  : 'border-white/10 dark:border-white/10'
              }`}
              placeholder="תאריך לידה"
              type="date"
              value={birthday}
              onChange={handleBirthdayChange}
            />
            {ageError && (
              <p className="text-red-500 text-sm">{ageError}</p>
            )}
            <select
              className="w-full bg-black/20 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-lg h-14 px-4 text-white/40 focus:ring-primary focus:border-primary transition text-right"
              value={favoriteTeam}
              onChange={(e) => setFavoriteTeam(e.target.value)}
            >
              <option value="">קבוצה מועדפת</option>
              <option className="text-white" value="team1">קבוצה 1</option>
              <option className="text-white" value="team2">קבוצה 2</option>
            </select>
            <select
              className="w-full bg-black/20 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-lg h-14 px-4 text-white/40 focus:ring-primary focus:border-primary transition text-right"
              value={favoriteLeague}
              onChange={(e) => setFavoriteLeague(e.target.value)}
            >
              <option value="">ליגה מועדפת</option>
              <option className="text-white" value="league1">ליגה 1</option>
              <option className="text-white" value="league2">ליגה 2</option>
            </select>
            <button
              type="submit"
              className="w-full bg-brand-green text-white font-bold rounded-lg h-14 text-lg hover:bg-brand-green/90 transition-colors"
            >
              הרשמה
            </button>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center">
        <p className="text-sm text-white/60">
          יש לך כבר חשבון? <a className="font-bold text-primary hover:underline" href="#">התחברות</a>
        </p>
      </footer>
    </div>
  );
};

export default Register;
