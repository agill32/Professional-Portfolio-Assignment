import profilePic from "./assets/profile_pic.JPG"
import p5 from "./assets/p5_play.png"
import GitTogether from "./assets/GitTogetherText2.png"
import echoes from "./assets/echoes_of_ruin_cat.png"
import runner from "./assets/puzzle_runner_player.png"

import './App.css'

function App() {

  return (
    <>
    <div class="side">
      Amber Gill
      <h1 class = "sub"> Professional Portfolio </h1>
      <h1 class = "info"> 
      <div>
          <img class = "prof" src = {profilePic} alt = "Profile Picture"></img>
      </div>
      Personal GitHub: <br/> agill32 
      <br/>
      <br/>
      LSU email: <br/> agill32@lsu.edu
      <br/>
      <br/>
      Personal email: <br/> ambergill2004@gmail.com
      <br/>
      <br/>
      Work email: <br/> amberg32workmail@gmail.com
      </h1>
      <a href = "#about"> About </a>
      <br/>
      <a href = "#education"> Education </a>
      <br/>
      <a href = "#projects"> Projects </a>
      <br/>

    </div>


    <div class="main">
    <div class = "about">
      About:
      <h1 class = "header">           I am currently a student enrolled at LSU going for my
                          <br/> Bachelor's Degree in Computer Science. I've done a couple 
                          <br/> of projects, both individually and in groups, over the 
                          <br/> last few years. Below showcases some of the various projects 
                          <br/> I've been a part of. I started learning coding and get interested 
                          <br/> in it in High School, and continued my learning in college. I'm 
                          <br/> always learning more in this field, and hope to continue doing so!</h1>
    </div>

    <div class = "education">
      Education:
      <h1 class = "header"> 
        Central High School <br/>
        August 2018 - May 2022
        <br/>
        <br/>
        <br/>

        Louisiana State University <br/> August 2022 - May 2026 </h1>
    </div>
  
      <div class = "projects">
        Projects:
      </div>
      <div class = "links">
      <a href="https://github.com/agill32/PDM2025" target="_blank"> LSU Programming Digital Media Assignments</a>
      <h1 class = "header"> A repository of various projects from LSU class CSC 2463 (Programming Digital Media).
      <br/> Includes GitHub Pages in order to view each assignment individually.</h1>
     <div>
          <img class = "p5" src = {p5} alt = "p5 Play logo"></img>
      </div>
           <a href="https://github.com/agill32/CSC_2463_Final_Project" target="_blank"> LSU Programming Digital Media Final: Puzzle Runner </a>
        <h1 class = "header"> The final project for CSC 2463 (Programming Digital Media).
          <br/> A small runner game created in p5 play in a few days. 
          <br/> Able to be played using GitHub Pages. </h1>
          <div>
          <img class = "runner" src = {runner} alt = "Puzzle Runner player character"></img>
      </div>
      <a href="https://github.com/CSC-3380-Spring-2025/Team-7" target="_blank"> LSU CSC 3380 Project: Echoes of Ruin </a>
        <h1 class = "header"> A repository for our semester long CSC 3380 project.
        <br /> This game was created with five other CS students using C# and Unity in only a
        <br/> couple months. It features multiple enemies with unique attacks, a customization 
        <br/> system with skins unlocked through a gacha system, a fully functioning shop, 
        <br/> and a nurture system to improve the stats of your playable character.
        <br/> I was the project manager during this project and it was a great learning
        <br/> experience in both how to manage tasks and manage a team.
        </h1>
      <div>
          <img class = "echoes" src = {echoes} alt = "Echoes of Ruin cat character"></img>
      </div>
      <a href="https://github.com/hschuler13/git-together-app" target="_blank"> LSU CSC 4330 Project: GitTogether </a>
        <h1 class = "header"> A repository for our semester long CSC 4330 project.
        <br/> GitTogether started as an idea to bring coders together, allowing the less
        <br/> experienced developers to seek help from the more experienced via a mentor
        <br/> and mentee system. Although we moved away from this idea, the basis stayed
        <br/> the same. GitTogether serves as a website to help new and old developers
        <br/> alike to find GitHub issues best suited to their particular skillsets
        <br/> and allow them to get more experience to get better opportunities in the field.
        </h1>
        <div>
          <img class = "GitTogether" src = {GitTogether} alt = "GitTogether logo"></img>
        </div>

      <div class = "decor">
      </div>
    
    </div>
    </div>
    </>

    
  )
}

export default App
