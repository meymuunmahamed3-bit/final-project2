// HEADER
const header = document.createElement("div");
header.textContent = "info@kaafihospitalfoundation.org | +252615519766";

header.style.cssText = `
  background:#f57c00;
  color:white;
  padding:15px 40px;
  font-size:16px;
  position:sticky;
  top:0;
  z-index:1000;
`;
document.body.appendChild(header);

// NAV 
const nav = document.createElement("div");
nav.style.cssText = `
  background:linear-gradient(135deg,#0b2c5f,#123a7a);
  padding:12px 40px;
  display:flex;
  justify-content:space-between;
  align-items:center;
`;

const logo = document.createElement("div");
logo.innerHTML = `
  <strong style="color:#f57c00;">KAAFI HOSPITAL</strong><br>
  <span style="color:white;font-size:12px;letter-spacing:2px;">FOUNDATION</span>
`;

const menu = document.createElement("div");
menu.style.cssText = "display:flex; gap:15px;";

function makeBtn(txt){
  const b = document.createElement("button");
  b.textContent = txt;
  b.style.cssText = `
    padding:8px 16px;
    border:none;
    border-radius:6px;
    cursor:pointer;
    background:white;
    color:#0b2c5f;
    font-weight:500;
  `;
  b.onmouseover = () => { b.style.background="#f57c00"; b.style.color="white"; };
  b.onmouseout  = () => { b.style.background="white"; b.style.color="#0b2c5f"; };
  return b;
}

const homeBtn = makeBtn("Home");
const aboutBtn = makeBtn("About Us");
const programBtn = makeBtn("Our Programs");
const resourcesBtn = makeBtn("Resources");
const contactBtn = makeBtn("Contact");

menu.append(homeBtn, aboutBtn, programBtn, resourcesBtn, contactBtn);
nav.append(logo, menu);
document.body.appendChild(nav);

//  MAIN CONTENT
const content = document.createElement("div");
content.style.cssText = `
  margin:30px auto;
  width:80%;
  min-height:300px;
  transition:all .3s ease;
`;
document.body.appendChild(content);

// HOME
function showHome(){
  content.innerHTML = `
    <div style="display:flex; gap:30px; flex-wrap:wrap;">
      <div style="flex:1; min-width:280px;">
        <span style="background:#f2b8a2;color:#7a2d17;padding:6px 14px;border-radius:20px;font-size:13px;">
          About KHF
        </span>
        <h1 style="color:#0b2c5f;">Transforming Lives, One Step at a Time</h1>
        <p>
          Kaafi Hospital Foundation (KHF) is a non-profit organization dedicated to
          providing accessible healthcare and community support.
        </p>
      </div>

      <div style="flex:1; min-width:280px;">
        <img src="image.png" style="width:100%; border-radius:12px;">
      </div>
    </div>

    <h2 style="color:#0b2c5f; margin-top:40px;">Some of Our Latest Clicks</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:15px;">
      <img src="fff.jpg" style="width:100%;border-radius:8px;">
      <img src="daawo.jpg" style="width:100%;border-radius:8px;">
      <img src="cu.jpg" style="width:100%;border-radius:8px;">
      <img src="dad.jpg" style="width:100%;border-radius:8px;">
      <img src="hhh.jpg" style="width:100%;border-radius:8px;">
      <img src="maa.jpg" style="width:100%;border-radius:8px;">
      <img src="cuun.jpg" style="width:100%;border-radius:8px;">
      <img src="ggg.jpg" style="width:100%;border-radius:8px;">
      <img src="nni.jpg" style="width:100%;border-radius:8px;">
      <img src="pppp.jpg" style="width:100%;border-radius:8px;">
      <img src="zzz.jpeg" style="width:100%;border-radius:8px;">
      <img src="dd.jpeg" style="width:100%;border-radius:8px;">
      <img src="wwww.jpg" style="width:100%;border-radius:8px;">
      <img src="jjj.jpg" style="width:100%;border-radius:8px;">
      <img src="fff.jpg" style="width:100%;border-radius:8px;"> 
    </div>
  `;
}

//ABOUT
function showAbout() {
  content.innerHTML = `
    <div style="
      max-width: 900px;
      margin: 30px auto;
      padding: 30px;
      background: #ffffff;
      border-radius: 15px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.10);
    ">

      <h1 style="
        color:#0b2c5f;
        text-align:center;
        margin-bottom:20px;
      ">
        About Us
      </h1>

      <p style="
        color:#444;
        font-size:17px;
        line-height:1.8;
        text-align:center;
      ">
        <strong>Kaafi Hospital Foundation (KHF)</strong> is a
        non-profit organization working to improve healthcare access
        and community wellbeing in Somalia.
      </p>

      <h2 style="
        color:#0b2c5f;
        margin-top:30px;
      ">
        Who We Are
      </h2>

      <p style="
        color:#555;
        font-size:16px;
        line-height:1.8;
      ">
        KHF waxay u shaqeysaa sidii urur aan faa'iido doon ahayn
        oo diiradda saaraya horumarinta caafimaadka bulshada,
        wacyigelinta caafimaadka iyo taageeridda dadka u baahan
        adeegyada caafimaad.
      </p>

      <h2 style="
        color:#0b2c5f;
        margin-top:30px;
      ">
        Our Mission
      </h2>

      <p style="
        color:#555;
        font-size:16px;
        line-height:1.8;
      ">
        Himiladeennu waa in bulshada Soomaaliyeed loo fududeeyo
        helitaanka adeegyo caafimaad oo tayo leh, iyadoo la
        xoojinayo wacyiga caafimaadka iyo daryeelka bulshada.
      </p>

      <h2 style="
        color:#0b2c5f;
        margin-top:30px;
      ">
        Our Vision
      </h2>

      <p style="
        color:#555;
        font-size:16px;
        line-height:1.8; ">
        
        Waxaan hiigsaneynaa bulsho caafimaad qabta oo heli karta
        adeegyo caafimaad oo la isku halleyn karo, iyadoo qof kasta
        uu leeyahay fursad uu ku heli karo daryeel caafimaad.
      </p>

      <div style="
        display:grid;
        grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));
        gap:20px;
        margin-top:30px;
      ">

        <div style="
          background:#f1f7ff;
          padding:20px;
          border-radius:12px;
          text-align:center;
        ">
          <h3 style="color:#0b2c5f;"> Healthcare</h3>
          <p style="color:#555;">
            Horumarinta helitaanka adeegyada caafimaadka.
          </p>
        </div>

        <div style="
          background:#f1f7ff;
          padding:20px;
          border-radius:12px;
          text-align:center;
        ">
          <h3 style="color:#0b2c5f;">Wacyigelin</h3>
          <p style="color:#555;">
            Kor u qaadista aqoonta iyo wacyiga caafimaadka.
          </p>
        </div>

        <div style="
          background:#f1f7ff;
          padding:20px;
          border-radius:12px;
          text-align:center;
        ">
          <h3 style="color:#0b2c5f;">Bulsho</h3>
          <p style="color:#555;">
            Taageeridda bulshada iyo daryeelka dadka baahan.
          </p>
        </div>

      </div>

      <p style="
        margin-top:30px;
        text-align:center;
        color:#0b2c5f;
        font-weight:bold;
        font-size:18px;
      ">
        Caafimaad wanaagsan iyo  bulsho wanaagsan
      </p>

    </div>
  `;
}
// PROGRAMS
function showPrograms(){
  content.innerHTML = `
    <h1 style="color:#0b2c5f;">Our Programs</h1>
    <ul style="line-height:2;">
      <li>Free Medical Camps</li>
       <img src="daawooyin.jpg" style="width:60%;border-radius:8px;">    
      <li>Maternal & Child Health</li>
      <img src="jjj.jpg" style="width:70%;border-radius:8px;"> 
      <li>Emergency Medical Support</li>
      <img src="emer.jpg" style="width:70%;border-radius:8px;"> 
      <li>Community Health Education</li>
    </ul>
  `;
}

function showResources() {
  content.innerHTML = `
    <h1 style="color:#0b2c5f;">Resources</h1>

    <h2 style="color:#0b2c5f; margin-top:16px;">Qalab Caafimaad</h2>

    <ul>
      <li>Heerkulbeeg (Thermometer)</li>
      <img src="oip.jpg" style="width:60%;border-radius:8px;">
      <li>Tensiometer  qalabka cabbira dhiig-karka</li>
        <img src="dhii.jpg" style="width:60%;border-radius:8px;">
      <li>Stethoscope qalabka dhageysiga wadnaha iyo sambabada</li>
      <img src="ner.jpg" style="width:60%;border-radius:8px;">
      <li>Pulse Oximeter qalabka cabbira oxygen-ka dhiigga</li>
      <img src="R.jpg" style="width:60%;border-radius:8px;">
      <li>Glucometer iyo strips  qalabka cabbira sonkorta dhiigga</li>
      <img src="son.jpg" style="width:60%;border-radius:8px;">
      <li>Syringes iyo cirbado</li>
      <img src="syr.jpg" style="width:60%;border-radius:8px;">
      <li>Band-aids / Plasters</li>
      <img src="faa.jpg" style="width:60%;border-radius:8px;">
      <li>Face Masks</li>
      <img src="fac.jpg" style="width:60%;border-radius:8px;">
      <li>First Aid Kit qalabka gargaarka degdegga ah</li>
      <img src="qala.jpg" style="width:60%;border-radius:8px;">
      <li>Scissors iyo Tweezers</li>
      <img src="ma.jpg" style="width:60%;border-radius:8px;">
     
    </ul>

    <h2 style="color:#0b2c5f; margin:16px;">Wacyigelin Bulsho</h2>
    <p>
      Waxaan bixinaa wacyigelin ku saabsan ka hortagga cudurrada,
      nadaafadda, caafimaadka bulshada iyo hab-nololeedka caafimaad leh.
        <img src="zzz.jpeg" style="width:80%;border-radius:8px;">
         <img src="hhh.jpg" style="width:70%;border-radius:8px;">
          <img src="nni.jpg" style="width:60%;border-radius:8px;">
        
    </p>

    <h2 style="color:#0b2c5f; margin-top:16px;">Warbixinno Caafimaad</h2>
    <p>
      Waxaan soo bandhignaa warbixinno caafimaad iyo talooyin muhiim ah
      oo bulshada ka caawinaya ilaalinta iyo horumarinta caafimaadkooda.
       <img src="nni.jpg" style="width:80%;border-radius:8px;">
        <img src="hhh.jpg" style="width:80%;border-radius:8px;">
    </p>
  `;
}

// CONTACT
function showContact(){
  content.innerHTML = `
    <h1 style="color:#0b2c5f;">Contact Us</h1>

    <div style="display:flex; gap:40px; flex-wrap:wrap;">
      <form style="display:flex; flex-direction:column; gap:12px; width:320px;">
        <input placeholder="Full Name" style="padding:10px;">
        <input placeholder="Phone Number" style="padding:10px;">
        <input placeholder="Email Address" style="padding:10px;">
        <textarea placeholder="Your Message" style="padding:10px; height:100px;"></textarea>
        <button style="padding:12px; background:#0b2c5f; color:white; border:none; border-radius:6px;">
          Send Message
        </button>
      </form>

      <div>
        <h3>Contact Info</h3>
        <p> Bulaxbeey Road, Wadajir, Mogadishu</p>
        <p> +252615519766</p>
        <p> info@kaafihospitalfoundation.org</p>
      </div>
    </div>
  `;
}

//NAV EVENTS
homeBtn.onclick = showHome;
aboutBtn.onclick = showAbout;
programBtn.onclick = showPrograms;
resourcesBtn.onclick = showResources;
contactBtn.onclick = showContact;

// DEFAULT
showHome();

// FOOTER
const footer = document.createElement("div");
footer.style.cssText = `
  background:#0b2c5f;
  color:white;
  padding:40px;
  margin-top:60px;
`;

footer.innerHTML = `
  <div style="display:flex; gap:40px; flex-wrap:wrap; justify-content:space-between;">
    <div style="max-width:300px;">
      <h3>Kaafi Hospital Foundation</h3>
      <p style="font-size:14px;line-height:1.6;">
        Dedicated to improving lives through accessible healthcare
        and community support.
      </p>
    </div>

    <div>
      <h3>Quick Links</h3>
      <p>Home</p>
      <p>About Us</p>
      <p>Our Programs</p>
      <p>Resources</p>
      <p>Contact</p>
    </div>

    <div>
      <h3>Contact</h3>
      <p> Mogadishu, Somalia</p>
      <p> +252615519766</p>
      <p> info@kaafihospitalfoundation.org</p>
    </div>
  </div>

  <div style="margin-top:25px;border-top:1px solid rgba(255,255,255,0.3);padding-top:15px;text-align:center;font-size:13px;">
    © 2026 Kaafi Hospital Foundation
  </div>
`;

document.body.appendChild(footer);
