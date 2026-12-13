import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  return (
    <>
      <div class="container">
        <div class="hero">
          <div class="site-notification">
            <div class="site-notification--card">
              <button>Event listing</button>
              <button>Message Otjiwaṋa Radio</button>
              <a
                class="socials"
                href="https://whatsapp.com/channel/0029VbBs5AcIyPtU2lpHM90Y"
                aria-label="WhatsApp Channel"
                target="_blank"
              >
                <img
                  src="src/assets/icons/whatsapp.png"
                  alt="WhatsApp Channel"
                  width="24"
                  height="24"
                />
              </a>
            </div>
          </div>
          <header class="site-header">
            <a href="test.html">
              <img
                class="logo"
                src="src/assets/images/Otjiwana_Radio_logo.png"
                alt="Otjiwaṋa_Media-Logo"
              />
            </a>
            <div class="header-text">
              <p class="eyebrow">Otjiwana Economic Foundation media project</p>
              <h1>Otjiwaṋa Radio</h1>
              <p id="tagline">Mai zuvaka kouye!</p>
              <div class="live-indicator">
                <span class="dot"></span>
                <span class="label">LIVE</span>
              </div>
            </div>
          </header>
          <main class="main-content">
            <section class="player">
              <h2>Now Playing</h2>
              <audio controls autoplay>
                <source
                  src="https://azuracast.esere100yrs.net/listen/otjiwana_radio/radio.aac"
                  type="audio/aac"
                />
                Your browser does not support the audio element.
              </audio>
            </section>
          </main>
        </div>
        <section class="programme-highlights slide">
          <div class="slide-text">
            <span class="line line-big">Otjiwaṋa Radio</span>
            <span class="line line-small">Praise n Worship Sunday!</span>
          </div>
          <div class="slide-text">
            <span class="line line-big">Enyungu-huka!</span>
            <span class="line line-small">
              Ongumbiro yomupwee, Breakfast Power Show
            </span>
          </div>
          <div class="slide-text">
            <span class="line line-big">Community Notice Board</span>
            <span class="line line-small">
              Omatjivisiro, Magazine programme
            </span>
          </div>
          <div class="slide-text">
            <span class="line line-big">Winding down the day...</span>
            <span class="line line-small">Apehara, Tepa!, Podcast hour</span>
          </div>
          <div class="slide-text">
            <span class="line line-big">Ohinga-uṱuku?</span>
            <span class="line line-small">
              Ozombinika, Classical Music Playlist
            </span>
          </div>
        </section>
        <div class="messages">
          <article class="message">
            <h2>Events&Promotions</h2>
            <ul>
              <li>
                <a href="#">Community listings</a>
              </li>
              <li>
                <a href="#">Corporate listings</a>
              </li>
            </ul>
          </article>
        </div>
        <section class="radio-programmng">
          <picture class="schedule-lhs-sidebar">
            <source
              type="image/avif"
              srcset="
              src/assets/images/Mobile_listener1-480.avif   480w,
              src/assets/images/Mobile_listener1-800.avif   800w,
              src/assets/images/Mobile_listener1-1200.avif 1200w
            "
              sizes="(max-width: 600px) 100vw, 300px"
            />

            <source
              type="image/webp"
              srcset="
              src/assets/images/Mobile_listener1-480.webp   480w,
              src/assets/images/Mobile_listener1-800.webp   800w,
              src/assets/images/Mobile_listener1-1200.webp 1200w
            "
              sizes="(max-width: 600px) 100vw, 300px"
            />

            <img
              src="./assets/images/Mobile_listener1-800.jpg"
              srcset="
              src/assets/images/Mobile_listener1-480.jpg   480w,
              src/assets/images/Mobile_listener1-800.jpg   800w,
              src/assets/images/Mobile_listener1-1200.jpg 1200w
            "
              sizes="(max-width: 600px) 100vw, 300px"
              alt="Description"
              loading="lazy"
            />
          </picture>
          <div class="radio-schedule">
            <table>
              <caption>Otjiwaṋa Radio generic programming schedule</caption>
              <thead>
                <tr>
                  <th>Segment</th>
                  <th>Time-block</th>
                  <th>Shows</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Morning</td>
                  <td>6am-10am</td>
                  <td>Yeuka Tjiwaṋa</td>
                </tr>
                <tr>
                  <td>Midday</td>
                  <td>10am-2pm</td>
                  <td>Magazine, Notice board</td>
                </tr>
                <tr>
                  <td>Afternoon</td>
                  <td>2pm-6pm</td>
                  <td>Youth, Drive-time</td>
                </tr>
                <tr>
                  <td>Evening</td>
                  <td>6pm-10pm</td>
                  <td>Family time</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <footer class="site-footer">
          <nav class="footernav">
            <ul>
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
            </ul>
          </nav>
          <p id="copy">
            <small>&copy; 2026 All rights reserved.</small>
          </p>
        </footer>
      </div>
    </>
  );
}

export default App;
