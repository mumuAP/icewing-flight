export const orders = [
  ['Medical drop', 'Drop serum below 135 m', 'DROP'],
  ['Beacon repair', 'Link within 125 m for 2 s', 'LINK'],
  ['Light station', 'Drop supplies below 105 m', 'DROP'],
  ['Snow rescue', 'Scan the flare for 3 s', 'SCAN'],
  ['Fuel relay', 'Deliver 12 L at touchdown', 'SAVE'],
  ['Short field', 'Stop within 240 m', 'BRAKE']
]

// Distance up the valley, cross-track offset, cargo and landing strip length.
export const routes = [
  ['Glass Sound', 0, 1980, -115, 80, 580],
  ['Radio Ridge', 1, 2350, 164, 60, 510],
  ['Lumen Point', 2, 2640, -205, 155, 505],
  ['Lost Lantern', 3, 2880, 195, 54, 450],
  ['Whale Basin', 4, 3360, -248, 210, 535],
  ['Knife Edge', 5, 2140, 116, 65, 285],
  ['Mercy Reach', 0, 3180, 220, 142, 400],
  ['Silent Array', 1, 3620, -196, 102, 385],
  ['Cape Vesper', 2, 3950, 230, 188, 420],
  ['Last Ember', 3, 4320, -208, 96, 365],
  ['Drift Depot', 4, 4620, 210, 275, 390],
  ['Needle Inlet', 5, 3820, -242, 110, 245],
  ['Polar Ward', 0, 4140, 285, 178, 338],
  ['North Relay', 1, 2580, -292, 149, 302],
  ['Kite Head', 2, 3520, -307, 214, 328],
  ['Solstice Camp', 3, 4880, 298, 134, 370],
  ['Blue Kettle', 4, 4430, -178, 293, 377],
  ['Seal Rock', 5, 3030, 314, 105, 237]
].map(([name,type,start,x,kg,length],id) => ({
  name,type,start,x,kg,length,id,
  mark: 850 + (id%3)*90,
  strip: {x:0,z:0,length,width:31},
  spare: {x:x>0 ? 280 : -280,z:285,length:320,width:24},
  order:orders[type]
}))
