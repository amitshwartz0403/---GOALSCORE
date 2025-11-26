import React from 'react';

const Register = () => {
  const html = `<!DOCTYPE html>
<html class="dark" dir="rtl" lang="he"><head>
<meta charset="utf-8"/>
<title>GOALSCORE - הרשמה</title>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms"></script>
<style type="text/tailwindcss">
    @layer base {
        select {
            -webkit-appearance: none;
            -moz-appearance: none;
            appearance: none;
            background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
            background-position: left 0.5rem center;
            background-repeat: no-repeat;
            background-size: 1.5em 1.5em;
            padding-left: 2.5rem;
            padding-right: 1rem;
        }
    }
  </style>
<script id="tailwind-config">
    tailwind.config = {
      darkMode: "class",
      theme: {
        extend: {
          colors: {
            "primary": "#0b73da",
            "background-light": "#f5f7f8",
            "background-dark": "#101922",
            "brand-green": "#22c55e"
          },
          fontFamily: {
            "display": ["Space Grotesk", "sans-serif"]
          },
          borderRadius: {
            "DEFAULT": "0.25rem",
            "lg": "0.5rem",
            "xl": "0.75rem",
            "full": "9999px"
          },
        },
      },
    }
  </script>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background-light dark:bg-background-dark font-display">
<div class="flex flex-col min-h-screen">
<header class="flex items-center justify-between p-4 border-b border-white/10">
<button class="text-white/80 hover:text-white transition-colors rotate-180">
<svg fill="currentColor" height="24" viewBox="0 0 256 256" width="24" xmlns="http://www.w3.org/2000/svg">
<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path>
</svg>
</button>
<h1 class="text-xl font-bold text-white text-center flex-1 -mr-6 opacity-0">הרשמה</h1>
</header>
<main class="flex-1 flex flex-col justify-center p-4">
<div class="w-full max-w-md mx-auto space-y-4">
<div class="flex flex-col items-center mb-8">
<h2 class="text-3xl font-bold text-brand-green mb-2">GOALSCORE</h2>
<h1 class="text-2xl font-bold text-white text-center">הרשמה</h1>
</div>
<input class="w-full bg-black/20 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-lg h-14 px-4 text-white placeholder-white/40 focus:ring-primary focus:border-primary transition text-right" placeholder="שם משתמש" type="text"/>
<input class="w-full bg-black/20 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-lg h-14 px-4 text-white placeholder-white/40 focus:ring-primary focus:border-primary transition text-right" placeholder="אימייל" type="email"/>
<input class="w-full bg-black/20 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-lg h-14 px-4 text-white placeholder-white/40 focus:ring-primary focus:border-primary transition text-right" placeholder="סיסמה" type="password"/>
<input class="w-full bg-black/20 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-lg h-14 px-4 text-white placeholder-white/40 focus:ring-primary focus:border-primary transition text-right" placeholder="אישור סיסמה" type="password"/>
<input class="w-full bg-black/20 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-lg h-14 px-4 text-white placeholder-white/40 focus:ring-primary focus:border-primary transition text-right" placeholder="שם פרטי" type="text"/>
<input class="w-full bg-black/20 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-lg h-14 px-4 text-white placeholder-white/40 focus:ring-primary focus:border-primary transition text-right" placeholder="שם משפחה" type="text"/>
<select class="w-full bg-black/20 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-lg h-14 px-4 text-white/40 focus:ring-primary focus:border-primary transition text-right">
<option selected="">קבוצה מועדפת</option>
<option class="text-white">קבוצה 1</option>
<option class="text-white">קבוצה 2</option>
</select>
<select class="w-full bg-black/20 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-lg h-14 px-4 text-white/40 focus:ring-primary focus:border-primary transition text-right">
<option selected="">ליגה מועדפת</option>
<option class="text-white">ליגה 1</option>
<option class="text-white">ליגה 2</option>
</select>
<button class="w-full bg-brand-green text-white font-bold rounded-lg h-14 text-lg hover:bg-brand-green/90 transition-colors">
          הרשמה
        </button>
</div>
</main>
<footer class="p-4 text-center">
<p class="text-sm text-white/60">
        יש לך כבר חשבון? <a class="font-bold text-primary hover:underline" href="#">התחברות</a>
</p>
</footer>
</div>

</body></html>`;

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};

export default Register;
