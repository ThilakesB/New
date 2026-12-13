const get=s=>document.querySelector(s), modal=get('dialog'), board=get('#board'), info=get('dialog p'), reset=get('#reset')
const nav=get('nav'),menu=get('#menu'),header=get('header')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
function update(){
 const h=innerHeight
 const work=get('#work').getBoundingClientRect()
 const projects=get('#projects').getBoundingClientRect()
 header.classList.toggle('dark',nav.hidden&&((projects.top<50&&projects.bottom>50)||get('.panel').getBoundingClientRect().top<50))
 if(motion.matches)return
 const progress=Math.min(1,Math.max(0,scrollY/(get('#home').offsetHeight-get('.hero').offsetHeight)))
 get('.hero').style.setProperty('--p',progress)
 const distance=Math.max(-1,Math.min(1,work.top/h))
 get('#work').style.setProperty('--fall',-distance*65+'vh')
 get('#work').style.setProperty('--angle',distance*50+'deg')
}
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
