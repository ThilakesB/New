let timer,audio
function openDemo(title,text,label){
 get('h3').textContent=title
 info.textContent=text
 reset.textContent=label
 board.replaceChildren()
 modal.showModal()
}
get('#dismiss').onclick=()=>modal.close()
modal.onclose=()=>{clearInterval(timer);if(audio){audio.close();audio=null}}
get('#memory').onclick=function start(){
 openDemo('Pixel Pairs','Find all eight matching pairs.','Shuffle')
 reset.onclick=start
 const cards=Array.from('★●▲◆♥☀♫✿'.repeat(2))
 let first,second,score=0,turns=0
 while(cards.length){
  const value=cards.splice(Math.floor(Math.random()*cards.length),1)[0]
  const card=document.createElement('button')
  board.append(card)
  card.textContent='?'
  card.onclick=()=>{
   if(card===first||card.disabled)return
   if(second){first.textContent=second.textContent='?';first=second=null}
   card.textContent=value
   if(!first){first=card;return}
   turns++
   if(first.textContent===value){
    first.disabled=card.disabled=true
    first.style.background=card.style.background='#ff995f'
    first=null;score++
   }else second=card
   info.textContent=(score===8?'You won!':score+'/8 pairs')+' · '+turns+' turns'
  }
 }
}
get('#music').onclick=()=>{
 openDemo('Loop Lab','Toggle notes in each column, then press Play.','Play')
 audio=new AudioContext()
 let step=0,playing=false
 for(let i=0;i<16;i++){
  const cell=document.createElement('button')
  board.append(cell)
  cell.setAttribute('aria-label','Row '+(1+Math.floor(i/4))+', beat '+(i%4+1))
  cell.onclick=()=>{
   const on=cell.getAttribute('aria-pressed')!=='true'
   cell.setAttribute('aria-pressed',on)
   cell.style.background=on?'#ff6937':''
  }
  if([2,5,11,12].includes(i))cell.click()
 }
 reset.onclick=()=>{
  playing=!playing
  reset.textContent=playing?'Stop':'Play'
  if(!playing){clearInterval(timer);board.style.opacity=1;for(const c of board.children)c.style.outline='';return}
  audio.resume()
  timer=setInterval(()=>{
   Array.from(board.children).forEach((c,i)=>{
    c.style.outline=i%4===step?'3px solid #657bbc':''
    if(i%4!==step||c.getAttribute('aria-pressed')!=='true')return
    const osc=audio.createOscillator(),gain=audio.createGain()
    osc.frequency.value=[523,392,330,131][Math.floor(i/4)]
    gain.gain.value=.14
    gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.26)
    osc.connect(gain).connect(audio.destination)
    osc.start();osc.stop(audio.currentTime+.27)
   })
   step=(step+1)%4
  },300)
 }
}
