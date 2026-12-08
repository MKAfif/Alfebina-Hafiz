import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import CircularGallery from './CircularGallery';
import { useSound } from 'react-sounds';
import heroInvitation from './assests/bg1.png';
import eventFlower from './assests/f1.jpg';
import cherryBlossom from './assests/f2.jpg';
import backgroundMusic from './assests/a1.mp3';
import memoryOne from './assests/WhatsApp Image 2026-12-08 at 9.50.42 AM.jpeg';
import memoryTwo from './assests/WhatsApp Image 2026-12-08 at 9.50.42 AM (1).jpeg';
import memoryThree from './assests/WhatsApp Image 2026-12-08 at 9.50.43 AM.jpeg';
import memoryFour from './assests/WhatsApp Image 2026-12-08 at 9.50.43 AM (1).jpeg';
import memoryFive from './assests/WhatsApp Image 2026-12-08 at 9.50.44 AM.jpeg';
import memorySix from './assests/WhatsApp Image 2026-12-08 at 9.50.44 AM (1).jpeg';
import memorySeven from './assests/WhatsApp Image 2026-12-08 at 9.50.44 AM (2).jpeg';
import memoryEight from './assests/WhatsApp Image 2026-12-08 at 9.50.45 AM (1).jpeg';
import memoryNine from './assests/WhatsApp Image 2026-12-08 at 9.50.45 AM.jpeg';
import memoryTen from './assests/WhatsApp Image 2026-12-08 at 9.50.46 AM (1).jpeg';
import memoryEleven from './assests/WhatsApp Image 2026-12-08 at 9.50.46 AM (2).jpeg';
import memoryTwelve from './assests/WhatsApp Image 2026-12-08 at 9.50.46 AM.jpeg';
import memoryThirteen from './assests/WhatsApp Image 2026-12-08 at 9.50.47 AM (1).jpeg';
import memoryFourteen from './assests/WhatsApp Image 2026-12-08 at 9.50.47 AM.jpeg';
import memoryFifteen from './assests/WhatsApp Image 2026-12-08 at 9.50.48 AM (1).jpeg';
import memorySixteen from './assests/WhatsApp Image 2026-12-08 at 9.50.48 AM (2).jpeg';
import memorySeventeen from './assests/WhatsApp Image 2026-12-08 at 9.50.48 AM.jpeg';
import memoryEighteen from './assests/WhatsApp Image 2026-12-08 at 9.50.49 AM.jpeg';
import {
  BookOpen,
  CalendarDays,
  MapPin,
  Gift,
  Heart,
  Pencil,
  MonitorSmartphone,
  CloudDownload,
  ArrowRight,
  X,
  Menu,
  Flower2,
  Volume2,
  VolumeX,
} from 'lucide-react';

const WEDDING_DATE = new Date('2026-12-10T11:30:00+05:30');

function useCountdown() {
  const calculate = () => {
    const distance = Math.max(0, WEDDING_DATE.getTime() - Date.now());
    return {
      days: Math.floor(distance / (1000 * 60 * 60 * 24)),
      hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((distance / (1000 * 60)) % 60),
      seconds: Math.floor((distance / 1000) % 60),
    };
  };
  const [time, setTime] = useState(calculate);
  useEffect(() => {
    const timer = setInterval(() => setTime(calculate()), 1000);
    return () => clearInterval(timer);
  }, []);
  return time;
}

function FloralCorner({ className = '' }) {
  return <div aria-hidden="true" className={`floral-corner ${className}`}>
    <span className="flower flower-one">✿</span>
    <span className="flower flower-two">❀</span>
    <span className="flower flower-three">✿</span>
    <span className="flower flower-four">❀</span>
    <span className="flower flower-five">✿</span>
    <span className="leaf leaf-one">⌁</span><span className="leaf leaf-two">⌁</span>
  </div>;
}

// function RSVPModal({ onClose }) {
//   const [submitted, setSubmitted] = useState(false);
//   const [form, setForm] = useState({ name: '', attendance: 'Joyfully accepts', guests: '1', message: '' });
//   const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
//   const submit = (e) => {
//     e.preventDefault();
//     const text = `Wedding RSVP%0AName: ${encodeURIComponent(form.name)}%0AAttendance: ${encodeURIComponent(form.attendance)}%0AGuests: ${form.guests}%0AMessage: ${encodeURIComponent(form.message)}`;
//     // Replace this number with the RSVP contact number before publishing.
//     window.open(`https://wa.me/919447503279?text=${text}`, '_blank', 'noopener,noreferrer');
//     setSubmitted(true);
//   };
//   return <div className="modal-backdrop" onClick={onClose}>
//     <motion.div className="rsvp-modal" initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }}
//       onClick={(e) => e.stopPropagation()}>
//       <button className="modal-close" onClick={onClose} aria-label="Close RSVP"><X size={19} /></button>
//       {submitted ? <><Heart className="modal-heart" /><h2>Thank you!</h2><p>Your RSVP message has been prepared in WhatsApp.</p><button className="gold-button" onClick={onClose}>Close</button></> :
//         <><p className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</p><h2>Kindly RSVP</h2>
//           <form onSubmit={submit}>
//             <label>Your name<input name="name" value={form.name} onChange={update} required placeholder="Full name" /></label>
//             <label>Response<select name="attendance" value={form.attendance} onChange={update}><option>Joyfully accepts</option><option>Regretfully declines</option></select></label>
//             <label>Number of guests<select name="guests" value={form.guests} onChange={update}><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option></select></label>
//             <label>Message (optional)<textarea name="message" value={form.message} onChange={update} rows="3" placeholder="Send your wishes..." /></label>
//             <button className="gold-button" type="submit">Send RSVP <ArrowRight size={15} /></button>
//           </form>
//         </>}
//     </motion.div>
//   </div>;
// }

const cards = [
  { icon: BookOpen, title: 'THE FAMILIES', description: 'With the blessings of our families, we invite you to share our joy.', target: '#families', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=85' },
  { icon: CalendarDays, title: 'THE DETAILS', description: 'Thursday, 10 December 2026 · Nikah at 11:30 AM.', target: '#details', image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=700&q=85' },
  { icon: MapPin, title: 'THE VENUE', description: 'Varsha Convention Centre, Punalur.', target: '#venue', image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=700&q=85' },
  { icon: Heart, title: 'RSVP', description: 'Your presence and duas are our greatest blessings.', target: '#rsvp', image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=700&q=85' },
];

function App() {
  // const [showRSVP, setShowRSVP] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicNeedsInteraction, setMusicNeedsInteraction] = useState(false);
  const [musicUnavailable, setMusicUnavailable] = useState(false);
  const backgroundMusicRef = useRef(null);
  const countdown = useCountdown();
  const { play: playFlipSound } = useSound('ui/copy');
  const { play: playPopupSound } = useSound('notification/popup');

  const navItems = [['Our Story', '#story'], ['Details', '#details'], ['Reception', '#reception'], ['Schedule', '#schedule'], ['Gallery', '#gallery']];
  const scrollTo = (id) => {
    setMenuOpen(false);
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  const handleCardFocus = (event) => {
    if (event.target === event.currentTarget) playFlipSound();
  };
  const handleCardBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) playFlipSound();
  };
  const openRSVP = () => {
    playPopupSound();
    setShowRSVP(true);
    setMenuOpen(false);
  };
  const handleMusicPlaybackError = (error) => {
    if (error instanceof DOMException && error.name === 'NotAllowedError') {
      setMusicNeedsInteraction(true);
      return;
    }
    console.error('Unable to play the background music.', error);
    setMusicUnavailable(true);
  };
  const toggleBackgroundMusic = () => {
    const audio = backgroundMusicRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setMusicPlaying(false);
      return;
    }

    audio.play()
      .then(() => {
        setMusicPlaying(true);
        setMusicNeedsInteraction(false);
        setMusicUnavailable(false);
      })
      .catch(handleMusicPlaybackError);
  };

  useEffect(() => {
    const audio = backgroundMusicRef.current;
    if (!audio) return;

    let cancelled = false;
    audio.volume = 0.35;
    audio.play()
      .then(() => {
        if (!cancelled) {
          setMusicPlaying(true);
          setMusicNeedsInteraction(false);
        }
      })
      .catch((error) => {
        if (!cancelled) handleMusicPlaybackError(error);
      });

    return () => {
      cancelled = true;
      audio.pause();
    };
  }, []);

  return <main>
    <audio
      ref={backgroundMusicRef}
      src={backgroundMusic}
      autoPlay
      loop
      preload="auto"
      onError={(event) => {
        setMusicUnavailable(true);
        console.error('Unable to load the background music.', event.currentTarget.error);
      }}
    />
    <button
      className="music-toggle"
      type="button"
      onClick={toggleBackgroundMusic}
      aria-label={musicPlaying ? 'Pause background music' : 'Play background music'}
      aria-pressed={musicPlaying}
      title={musicUnavailable ? 'Music unavailable' : musicNeedsInteraction ? 'Tap to play music' : undefined}
    >
      {musicPlaying ? <Volume2 size={17} /> : <VolumeX size={17} />}
      <span>{musicPlaying ? 'Music on' : musicUnavailable ? 'Music unavailable' : musicNeedsInteraction ? 'Tap to play music' : 'Play music'}</span>
    </button>
    <header className="wedding-header">
      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      <nav className={`wedding-nav ${menuOpen ? 'nav-open' : ''}`}>
        {/* Left navigation */}
        <div className="nav-group">
          {navItems.slice(0, 2).map(([label, target]) => (
            <button
              key={label}
              onClick={() => scrollTo(target)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Center monogram */}
        <button
          className="wedding-monogram"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }
          aria-label="Back to top"
        >
          <Flower2 className="monogram-flower" size={25} />

          <span className="monogram-names">
            A <i>&</i> A
          </span>

          <span className="monogram-caption">
            TOGETHER FOREVER
          </span>
        </button>

        {/* Right navigation */}
        <div className="nav-group">
          {navItems.slice(2).map(([label, target]) => (
            <button
              key={label}
              onClick={() => {
                if (target === '#rsvp') {
                  openRSVP();
                } else {
                  scrollTo(target);
                }
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>
    </header>

    <section className="hero" id="story">
      <img className="hero-invitation" src={heroInvitation} alt="Elegant ivory and gold wedding invitation artwork" />
    </section>

    {/* <section className="feature-strip" aria-label="Invitation features">
        <div><span className="feature-icon"><Pencil /></span><p><b>ELEGANT INVITATION</b><small>Thoughtfully made<br />for our special day</small></p></div>
        <div><span className="feature-icon"><MonitorSmartphone /></span><p><b>MOBILE + DESKTOP</b><small>Looks beautiful on<br />every device</small></p></div>
        <div><span className="feature-icon"><Heart /></span><p><b>SHARE THE JOY</b><small>Celebrate this day<br />with our families</small></p></div>
        <div><span className="feature-icon"><CloudDownload /></span><p><b>ALL THE DETAILS</b><small>Event, venue and<br />Nikah information</small></p></div>
      </section> */}

      

    <section className="countdown-section" id="details">
      <div className="countdown-block">
        <p className="eyebrow">THE WEDDING COUNTDOWN</p>
        <div className="countdown">
          {Object.entries(countdown).map(([unit, value]) => <div key={unit}><strong>{String(value).padStart(2, '0')}</strong><span>{unit.toUpperCase()}</span></div>)}
        </div>
      </div>
      <div className="couple-summary">
        <p className="script-name">Alfebina &amp; Ameer</p>
        <p>10 December 2026 <span>•</span> 1 Rajab, 1448 AH</p>
        {/* <button className="gold-button" onClick={openRSVP}>RSVP NOW <ArrowRight size={14} /></button> */}
      </div>

    </section>

 

    {/* INTERACTIVE 3D WEDDING GALLERY */}


    <section className="families-section" id="families">
      <p className="eyebrow">WITH THE BLESSINGS OF OUR FAMILIES</p>
      <div className="family-columns">
        <div><h3>BRIDE'S FAMILY</h3>
          <p>Mr. Nivas M.S &amp; Mrs. Hairuniza Beegam S</p>
          <p className="address">Ruby Nivas, Nedumparambu Junction,
            <br />Pathanapuram</p>
          <p className="family-small">Granddaughter of</p>
          <p> P. Muhammed Hussain Sahib<br />&amp; Mrs. (Late) Subaida Beegam</p>
          <p>Mr. M. Shahul Hameed Rawther<br />&amp;Mrs. Aysha Beevi N</p>

        </div>
        <div className="family-divider">❧</div>
        <div><h3>GROOM'S FAMILY</h3><p>Mr. Muhammed Anzar &amp; Mrs. Saliha</p><p className="address">Madheena House, Njarackal,
          <br />Perinad P.O., Kollam</p><p>Karuva Stores</p>
          <p>Hafiz Muhamed Ameer</p></div>
      </div>
    </section>

    <section className="wedding-events-section" id="schedule">
      <div className="events-heading">
        <p className="eyebrow">SAVE THE DATE</p>
        <h2>Join Us in Celebration</h2>
        <p className="events-subtitle">Two special moments, one beautiful day.</p>
        <div className="details-rule" />
        <p className="events-date">Thursday, 10 December 2026 · 1 Rajab, 1448 AH</p>
      </div>


      <section className="wedding-events">
        <div className="flip-card" tabIndex={0} onMouseEnter={() => playFlipSound()} onMouseLeave={() => playFlipSound()} onFocus={handleCardFocus} onBlur={handleCardBlur}>
          <div className="flip-card-inner">

            {/* NIKAH FRONT */}
            <div className="flip-card-front">
              <img src={eventFlower} alt="Nikah invitation" />

              <div className="card-overlay">
                <span>01 · THE BEGINNING OF FOREVER</span>
                <h1>The Nikah</h1>
                <p>10 DECEMBER 2026</p>
                <small>HOVER TO DISCOVER</small>
              </div>
            </div>

            {/* NIKAH BACK */}
            <div className="flip-card-back">
              <span className="eyebrow">THE BEGINNING OF FOREVER</span>
              <h1>The Nikah</h1>
              <div className="gold-line"></div>

              <p>📅 Thursday, 10 December 2026</p>
              <p>◷ 11:30 AM – 12:00 PM</p>
              <p>
                📍 Varsha Convention Centre,
                <br />
                Punalur, Kerala
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Varsha+Convention+Centre+Punalur"
                target="_blank"
                rel="noopener noreferrer"
                className="location-button"
              >
                VIEW NIKAH LOCATION ↗
              </a>

              <small>A BEAUTIFUL BEGINNING</small>
            </div>

          </div>
        </div>

        <div id="reception" className="flip-card" tabIndex={0} onMouseEnter={() => playFlipSound()} onMouseLeave={() => playFlipSound()} onFocus={handleCardFocus} onBlur={handleCardBlur}>
          <div className="flip-card-inner">

            {/* RECEPTION FRONT */}
            <div className="flip-card-front">
              <img src={cherryBlossom} alt="Reception invitation" />

              <div className="card-overlay">
                <span>02 · LET THE CELEBRATION BEGIN</span>
                <h1>The Reception</h1>
                <p>10 DECEMBER 2026</p>
                <small>HOVER TO DISCOVER</small>
              </div>
            </div>

            {/* RECEPTION BACK */}
            <div className="flip-card-back">
              <span className="eyebrow">LET THE CELEBRATION BEGIN</span>
              <h1>The Reception</h1>
              <div className="gold-line"></div>

              <p>📅 Thursday, 10 December 2026</p>
              <p>◷ Evening · After 6:30 PM</p>
              <p>
                📍 Mango Lantern,
                <br />
                Anchalummood, Kollam,
                <br />
                Kerala 691601
              </p>

              <a
                href="https://www.google.com/maps/dir/?api=1&destination=8.9358174,76.5980855"
                target="_blank"
                rel="noopener noreferrer"
                className="location-button"
              >
                VIEW RECEPTION LOCATION ↗
              </a>

              <small>CELEBRATING TOGETHER</small>
            </div>

          </div>
        </div>
      </section>

    </section>

    <section className="wedding-gallery-section" id="gallery">
      <div className="gallery-heading">
        <p className="eyebrow" style={{ fontSize: "18px", letterSpacing: "4px", fontWeight: 600 }}>
          OUR BEAUTIFUL MOMENTS
        </p>

        <p
          className="gallery-subtitle"
          style={{ fontSize: "22px", lineHeight: 1.8, fontWeight: 400, maxWidth: "700px", margin: "20px auto 0" }}
        >
          A glimpse into the love, joy, and moments we cherish.
        </p>
        <div className="details-rule" />
      </div>

      <div className="circular-gallery-container">
        <CircularGallery
          items={[
            { image: memoryOne, text: 'Pure Love' },
            { image: memoryTwo, text: 'Forever Us' },
            { image: memoryThree, text: 'Sweet Moments' },
            { image: memoryFour, text: 'Our Day' },
            { image: memoryFive, text: 'Soulmates Forever' },
            { image: memorySix, text: 'Endless Love' },
            { image: memorySeven, text: 'Golden Memories' },
            { image: memoryEight, text: 'Just Married' },
            { image: memoryNine, text: 'Perfect Together' },
            { image: memoryTen, text: 'Beautiful Beginnings' },
            { image: memoryEleven, text: 'True Love' },
            { image: memoryTwelve, text: 'My Always' },
            { image: memoryThirteen, text: 'Sweet Embrace' },
            { image: memoryFourteen, text: 'Forever Yours' },
            { image: memoryFifteen, text: 'Pure Bliss' },
            { image: memorySixteen, text: 'Dream Couple' },
            { image: memorySeventeen, text: 'Golden Hearts' },
            { image: memoryEighteen, text: 'Eternal Bond' },
          ]}
          bend={4.5}
          textColor="#ffffff"
          borderRadius={0.05}
          scrollEase={0.05}
          onItemClick={(item, index) => {
            console.log('Selected memory:', item.text, index);
          }}
        />
      </div>

      {/* <p  className="gallery-footer">
        ✦ &nbsp; SCROLL TO EXPLORE OUR MEMORIES &nbsp; ✦
      </p> */}

    </section>

  </main>;
}

export default App;


