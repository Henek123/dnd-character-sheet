
  <p align="center">
  <br />
    <br/>
    <br/>
    <a href="https://henek123.github.io/dnd-character-sheet/"><strong>Explore the website</strong></a>
    <br />
    
  </p>
</div>







<!-- ABOUT THE PROJEC -->
## About The Project

dnd-character-sheet is a responsive Dungeons & Dragons character sheet built with React.
* Proficiency bonus is calculated from the Class & Level input.
* Ability bonus is calculated from the ability score.
* Skills and saving throws are calculated from the ability bonus and proficiency bonus.
* Character details, ability scores, skills, saving throws, and prepared spells are saved in browser local storage.
* Saved character data is restored when the sheet is opened again.
* Passive wisdom is calculated from wisdom bonus and if proficient proficiency bonus.
* Choose a light or dark theme; your choice is saved in the browser.
* Switch between the character, character details, and spellcasting pages using the tabs.

## Used Technologies

* React
* Vite
* JavaScript
* CSS

## Development

Install dependencies with `npm install`, then start the development server with `npm run dev`.
Open `http://localhost:3000/dnd-character-sheet/`.
Run `npm run build` to create a production build.
Run `npm test` to verify the character-sheet calculations.
Styles live in `src/styles`: global and shared sheet styles are loaded by the app,
while each sheet page imports its own stylesheet. These styles use the shared CSS cascade.

## GitHub Pages deployment

Set the repository's **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.
The included workflow builds the app and deploys `dist` when changes are pushed to `main`.


## Desktop view
<img src="/images/readme/desktop1.png" alt="Logo" width="100%" height="100%">
<img src="/images/readme/desktop2.png" alt="Logo" width="100%" height="100%">
<img src="/images/readme/desktop3.png" alt="Logo" width="100%" height="100%">

## Mobile view
<img src="/images/readme/mobile1.jpg" alt="Logo" width="30%" height="auto"> <img src="/images/readme/mobile2.jpg" alt="Logo" width="30%" height="auto"> <img src="/images/readme/mobile2.jpg" alt="Logo" width="30%" height="auto">      


<!-- CONTACT -->
## Contact

Artur Bieniek
* e-mail: artur9724@gmail.com
* linkedIn: https://www.linkedin.com/in/artur-bieniek-8406a9245/

Project Link: [https://henek123.github.io/dnd-character-sheet/](https://henek123.github.io/dnd-character-sheet/)
