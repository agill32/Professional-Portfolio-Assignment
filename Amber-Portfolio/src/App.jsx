import { useState } from 'react'
import profilePic from './assets/profile_pic.JPG'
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
      <a href = "#languages"> Languages </a>


    </div>


    <div class="main">
    <div class = "about">
      About:
    </div>

    <div class = "education">
      Education:
      <h1 class = "header"> Louisiana State University <br/> August 2022 - May 2026 </h1>
    </div>
  
      <div class = "projects">
        Projects:
      </div>
      <div class = "links">
      <a href="https://github.com/agill32/PDM2025" target="_blank"> LSU Programming Digital Media Assignments</a>
      <h1 class = "header"> A repository of various projects from LSU class CSC 2463 (Programming Digital Media).
      <br/> Includes GitHub Pages in order to view each assignment individually.</h1>
     <br/>
      <a href="https://github.com/agill32/CSC_2463_Final_Project" target="_blank"> LSU Programming Digital Media Final: Puzzle Runner </a>
        <h1 class = "header"> The final project for CSC 2463 (Programming Digital Media).
          <br/> A small runner game created in p5 play in a few days. 
          <br/> Able to be played using GitHub Pages. </h1>
      <br />
      <a href="https://github.com/CSC-3380-Spring-2025/Team-7" target="_blank"> LSU CSC 3380 Project: Echoes of Ruin </a>
        <h1 class = "header"> A repository for our semester long CSC 3380 project.
        <br /> This game was created with five other CS students using C# and Unity in only a
        <br/> couple months. It features multiple enemies with unique attacks, a customization 
        <br/> system with skins unlocked through playing the game, a fully functioning shop, 
        <br/> and a nurture system to improve the stats of your playable character.
        </h1>
      <br/>
      <a href="https://github.com/hschuler13/git-together-app" target="_blank"> LSU CSC 4330 Project: GitTogether </a>

     <div class = "languages">
      Languages:
      </div> 
    
      <div class = "decor">
      </div>
    
    </div>
    </div>
    </>

    
  )
}

export default App
