A LETTER FOR YOU — NEW YEAR 2027
=================================

WHAT IS INCLUDED
----------------
index.html  - Website structure
style.css   - Design, colors, envelope and animations
script.js   - Buttons, envelope interaction and letter typing effect

HOW TO OPEN THE WEBSITE
-----------------------
1. Extract the ZIP file.
2. Open the extracted folder in Visual Studio Code.
3. Find index.html in the Explorer panel.
4. Right-click index.html and choose "Open with Live Server" if you already have Live Server.
   OR simply double-click index.html to open it in your browser.
5. Internet is needed for the Google Fonts. The website itself works without them too,
   using fallback fonts.

HOW TO ADD YOUR COMPLETE NEW YEAR MESSAGE
-----------------------------------------
1. Open script.js.
2. Near the top, find: const letterText = ` ... `;
3. Delete only the sample message between the backticks.
4. Paste your complete final message there.
5. Do NOT delete the opening backtick after the = sign or the closing backtick before the semicolon.
6. Save the file and refresh the browser.

TYPING SPEED
------------
In script.js, find:
const typingSpeed = 26;

20 = faster
26 = balanced
35 = slower

IMPORTANT
---------
- Keep the three files in the same folder.
- Do not rename style.css or script.js unless you also update their names in index.html.
- The site is responsive and designed to work on mobile and desktop.
- Background music is not included in this first version. We can add a play/pause button later
  if you have an audio file you have permission to use.
