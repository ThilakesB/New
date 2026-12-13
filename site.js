const get=s=>document.querySelector(s), modal=get('dialog'), board=get('#board'), info=get('dialog p'), reset=get('#reset')
const nav=get('nav'),menu=get('#menu'),header=get('header')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const hero=get('.hero'),stage=get('.work-stage'),track=get('.work-track')
const clamp=n=>Math.min(1,Math.max(0,n))
const finale=get('.finale'),landing=get('.landing'),contact=get('#contact')
function land(){
 const progress=motion.matches ? 1 : clamp(-finale.getBoundingClientRect().top/Math.max(1,contact.offsetTop))
 const drop=clamp(progress/.81)
 const impact=clamp((progress-.81)/.19)
 const remaining=1-drop*drop
 landing.style.setProperty('--dy',-remaining*53+'svh')
 landing.style.setProperty('--dx',-remaining*12+'vw')
 landing.style.setProperty('--turn',-remaining*47+'deg')
 landing.style.setProperty('--flying',clamp((.81-progress)/.045))
 landing.style.setProperty('--bounce',-Math.sin(Math.PI*impact)*(1-impact)*4+'svh')
}
function update(){
 land()
 const projects=get('#playground').getBoundingClientRect()
 const dark=(projects.top<50&&projects.bottom>50)||get('.panel').getBoundingClientRect().top<50
 header.classList.toggle('dark',nav.hidden&&dark)
 // Use each sticky stage's actual travel, including on mobile with a changing address bar.
 const p=motion.matches?0:clamp(scrollY/Math.max(1,get('#home').offsetHeight-hero.offsetHeight))
 const t=motion.matches ? 0.5 : clamp(-track.getBoundingClientRect().top/Math.max(1,track.offsetHeight-stage.offsetHeight))
 const arc=Math.sin(Math.PI*p)
 hero.style.setProperty('--p',p)
 hero.style.setProperty('--drift',5*arc+'vw')
 hero.style.setProperty('--drop',(80*p*p+14*p)+'svh')
 hero.style.setProperty('--tilt',(-12*arc+38*p*p)+'deg')
 // Slow briefly at the title, then accelerate out of view.
 const u=2*t-1
 stage.style.setProperty('--fall', (52*u+54*u**3)+'svh')
 stage.style.setProperty('--side', 8*Math.sin(Math.PI*u)+'vw')
 stage.style.setProperty('--angle', (40*u-8)+'deg')
}
motion.addEventListener('change',update)
addEventListener('scroll',update,{passive:true})
addEventListener('resize',update)
update()
function toggle(){
 nav.hidden=!nav.hidden
 menu.textContent=nav.hidden?'Menu':'Close'
 menu.setAttribute('aria-expanded',!nav.hidden)
 get('main').inert=!nav.hidden
 document.body.style.overflow=nav.hidden?'':'hidden'
 update()
}
menu.onclick=toggle
nav.onclick=toggle
addEventListener('keydown',e=>{if(e.key==='Escape'&&!nav.hidden)toggle()})
const sound=get('#sound')
let ambience
sound.onclick=async()=>{
 if(!ambience){
  ambience=new AudioContext()
  for(const freq of [146.83,220,293.66,369.99]){
   const tone=ambience.createOscillator(),volume=ambience.createGain()
   tone.frequency.value=freq
   volume.gain.value=.014
   tone.connect(volume).connect(ambience.destination)
   tone.start()
  }
 }
 if(sound.getAttribute('aria-pressed')==='true')await ambience.suspend()
 else await ambience.resume()
 sound.setAttribute('aria-pressed',ambience.state==='running')
}
function clock(){get('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})}
clock()
setInterval(clock,10000)
