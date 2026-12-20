import {box,button,text,white,cyan,muted,amber,clearButtons} from './instruments.js'

export function manual(s) {
  clearButtons()
  box(0,0,1280,720,'#020919aa',0)
  box(292,42,696,636,'#07172a',18,'#416777')
  text('Polar flight notes',328,89,29,white,780)
  text(s.job.order[0].toUpperCase(),951,88,14,amber,700,'right')
  text('Start airborne on the approach director. Take control with the stick or arrows.',329,135,15,muted)
  text('Keep the diamond centred. Flare below 9 m, wings level. Brake on the ice.',329,160,15,muted)
  const rows = [
    ['↑ / ↓    A / D','Nose down / up    ·    Bank left / right    ·    or drag to fly'],
    ['Z / Q     [ / ]','Left / right rudder    ·    Pitch trim down / up'],
    ['G    /    T','Toggle approach director    /    automatic throttle'],
    ['W / S    F    B','Throttle up / down    ·    Cycle flaps    ·    Hold brake'],
    ['E     1 / 2 / 3','Toggle heat    ·    Climb, heat boost or divert'],
    ['SPACE',s.job.order[1]+'   ·   Hold near the amber beacon'],
    ['C    /    X','Change view    /    cycle time ×1, ×2, ×4'],
    ['P    M    H','Pause    ·    Mute engine    ·    Flight notes']
  ]
  rows.forEach(([key,desc],i)=>{
    const y = 205+i*39
    text(key,330,y,16,cyan,700,'left',true)
    text(desc,501,y,15)
  })
  text('Watch the heavier wing. Ice raises stall speed. Heating costs fuel and thrust.',329,531,15,amber)
  text('Below 5 m/s drift, 13° bank and '+(s.kit(2)?'5':'3.6')+' m/s sink. Leave enough strip to stop.',329,562,15,muted)
  button('close','RETURN    /    ESC',329,599,298,48,true)
  button('home','HANGAR',645,599,302,48)
}
