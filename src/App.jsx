import React from 'react';

const A={
 "cover": "/assets/cover.jpg",
 "street": "/assets/street.jpg",
 "gate": "/assets/gate.jpg",
 "night": "/assets/night.jpg",
 "map": "/assets/map.jpg",
 "lake": "/assets/lake.jpg",
 "g0": "/assets/g0.jpg",
 "g1": "/assets/g1.jpg",
 "g2": "/assets/g2.jpg",
 "g3": "/assets/g3.jpg",
 "g4": "/assets/g4.jpg",
 "g5": "/assets/g5.jpg",
 "p1": "/assets/p1.jpg",
 "p2": "/assets/p2.jpg",
 "p3": "/assets/p3.jpg",
 "p4": "/assets/p4.jpg",
 "p5": "/assets/p5.jpg",
 "p6": "/assets/p6.jpg",
 "apt": "/assets/apt.jpg",
 "farm": "/assets/farm.jpg",
 "mall": "/assets/mall.jpg",
 "bay": "/assets/bay.jpg",
 "high": "/assets/high.jpg",
 "mgh": "/assets/mgh.png",
 "ravi": "/assets/ravi.png",
 "poster": "/assets/poster.jpg",
 "dam": "/assets/dam.jpg",
 "video": "/assets/video.mp4"
},h=React.createElement;

const wa=t=>'https://wa.me/923004154156?text='+encodeURIComponent('Assalam o Alaikum, '+t);
const link=(t,m)=>h('a',{className:'btn',href:wa(m),target:'_blank',rel:'noopener'},t);
const PH=['3004154156','3204154156','3354154156'];
const phones=()=>h('p',null,PH.map(n=>h('a',{key:n,href:'tel:+92'+n,style:{color:'inherit',display:'block'}},'+92 '+n.slice(0,3)+' '+n.slice(3))));
// Icons: Font Awesome Free (CC BY 4.0)
const social=()=>h('span',{className:'soc'},[['fb','Ravi Estate on Facebook','https://www.facebook.com/p/Ravi-Estate-61566842098280/','0 0 320 512','M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z'],['ig','Ravi Estate on Instagram','https://www.instagram.com/ravi_estate.pk','0 0 448 512','M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z']].map(([c,l,u,v,d])=>h('a',{key:c,className:c,href:u,'aria-label':l,target:'_blank',rel:'noopener'},h('svg',{viewBox:v,width:20,height:20,fill:'currentColor','aria-hidden':true},h('path',{d})))));
const PR=[['5 Marla','Zamindar File','850,000'],['5 Marla','Affidavit File','950,000'],['10 Marla','Affidavit File','1,750,000'],['1 Kanal','Affidavit File','2,760,000']];
const call=()=>h('a',{className:'btn',href:'tel:+923004154156'},'Call now');
const sec=(id,title,...c)=>h('section',{id,className:'rv'},h('h2',null,title),...c);
const band=x=>h('div',{className:'band'},x);
const cta=(t,m)=>h('div',{className:'cta rv'},h('h3',null,t),link('WhatsApp Ravi Estate',m),h('a',{className:'btn',href:'tel:+923004154156'},'Call 0300-4154156'));
function App(){
const [big,setBig]=React.useState(null),[size,setSize]=React.useState('5 Marla'),[type,setType]=React.useState('Affidavit file');
React.useEffect(()=>{
 const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{threshold:.05});
 document.querySelectorAll('.rv').forEach(e=>o.observe(e));
 const f=()=>{document.getElementById('bar').style.width=(100*scrollY/(document.body.scrollHeight-innerHeight))+'%'};
 const k=e=>{if(e.key==='Escape')setBig(null)};
 addEventListener('scroll',f,{passive:true});addEventListener('keydown',k);
},[]);
const pic=(k,alt)=>h('img',{src:A[k],alt,loading:'lazy',tabIndex:0,onClick:()=>setBig(k),onKeyDown:e=>e.key==='Enter'&&setBig(k)});
const cards=list=>h('div',{className:'cards'},list.map(([k,t,d,tag])=>h('article',{className:'card',key:t},pic(k,t),h('div',null,h('h3',null,t),tag&&h('strong',null,tag),h('p',null,d),link('Ask about '+t,'please send me details of '+t+' at MGH.')))));
return h(React.Fragment,null,
h('div',{id:'bar'}),
h('header',{className:'top'},h('img',{src:A.mgh,alt:'MGH Pakistan'}),h('nav',null,[['pricing','Prices'],['precincts','Precincts'],['commercial','Commercial'],['gallery','Gallery'],['location','Location']].map(([i,t])=>h('a',{key:i,href:'#'+i},t))),h('img',{src:A.ravi,alt:'Ravi Estate'}),social(),link('Get prices','please share MGH prices.')),
h('div',{className:'note'},'Announcement: 10 Marla and 1 Kanal balloting and location reveal expected in February 2027'),
h('div',{className:'hero'},h('img',{className:'bg',src:A.cover,alt:'Villas beside Mangla Lake'}),h('div',null,h('h1',null,'Wake up to Mangla Lake'),h('p',null,'Residential and commercial property at MGH Pakistan. Plots ready in Precinct 1. Files in 5 Marla, 10 Marla and 1 Kanal.'),link('Get prices on WhatsApp','please share MGH prices.'),' ',call())),
h('section',{className:'two rv'},h('div',null,h('h2',null,'A city in the making'),h('p',null,'MGH brings homes, commerce and leisure to the hills around Mangla Lake, with community parks, community centres, underground electrification and a wide sector road network.'),h('p',null,'Its plan covers villas, apartments, farmhouses, smart homes, malls, high street shops and hotels.'),link('Book a site visit','I want to visit MGH.')),h('video',{src:A.video,controls:true,playsInline:true,preload:'metadata',poster:A.lake,style:{maxHeight:640,margin:'auto',borderRadius:8}})),
band(sec('pricing','Land cost',h('table',{className:'price'},h('thead',null,h('tr',null,['Size','File','Land cost',''].map((t,i)=>h('th',{key:i},t)))),h('tbody',null,PR.map(([z,f,c])=>h('tr',{key:z+f},h('td',null,z),h('td',null,f),h('td',null,h('b',null,'Rs '+c)),h('td',null,link('Book',"I am interested in the "+z+" "+f+" at Rs "+c+". Is it available?")))))),h('p',null,'Open land available. Land for societies.'),h('p',null,h('small',null,'Land cost only as listed. Ask about development, transfer and other charges before paying.')),link('Ask about open land','I am interested in open land for a society.'))),
sec('facts','Project facts',h('p',null,'MGH Pakistan at Mangla is billed as Pakistan’s first and biggest lake view housing project.'),h('h3',null,'Location'),h('p',null,'7 KM Mangla Gaddari Road, Mangla Cantt, Jhelum'),h('a',{className:'btn',target:'_blank',rel:'noopener',href:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('MGH Pakistan, Mangla Gaddari Road, Mangla Cantt, Jhelum')},'Open in Google Maps'),h('h3',{style:{marginTop:40}},'Facilities and activities'),h('ul',{className:'chips'},['Parasailing','Jet ski','Golf club','Boating','Fishing','Horse riding','Hospital','School','Supermarket','Smart homes','Power backup'].map(x=>h('li',{key:x},x))),h('p',null,'Ask which facilities are open today and which are planned.'),link('Ask about facilities','which MGH facilities are open today?')),
sec('precincts','Six precincts',h('p',null,'Precinct 1 has residential and commercial plots ready. Precincts 2 to 6 are under development, and their pictures show the vision.'),cards([['p1','Precinct 1','Serene, peaceful living with a touch of luxury.','Plots ready'],['p2','Precinct 2','Nature and luxury, with views of Mangla Lake.','Under development'],['p3','Precinct 3','Planned smart homes with AI and remote-control features.','Under development'],['p4','Precinct 4','A planned collection of luxury villas and modern houses.','Under development'],['p5','Precinct 5','Planned designer farmhouses with dense plantation around them.','Under development'],['p6','Precinct 6','Planned international-style luxury resort.','Under development']])),
cta('Want a plot you can see today?','I am interested in a ready plot in Precinct 1.'),
sec('living','Luxury living',cards([['apt','Luxury apartments','Modern amenities and wide views.'],['farm','MGH farmhouses','Quiet settings for rest, among green landscapes.']])),
band(sec('commercial','Commercial ventures',h('p',null,'Space for retail, dining and offices. Commercial plots come in 4 Marla, 8 Marla and 1 Kanal, with ready plots in Precinct 1. Signature hotels are part of the vision.'),cards([['mall','MGH Mall','A planned mall for shopping brands.'],['bay','Business Bay','A planned business address by the water.'],['high','High Street Commercial','Planned shops and offices along a high street.']]))),
sec('gallery','Gallery and vision',h('p',null,'Tap any picture to enlarge it.'),h('div',{className:'gal'},['g0','g1','g2','g3','g4','g5','night','street','gate','lake','dam'].map((k,i)=>h(React.Fragment,{key:k},pic(k,k==='dam'?'Mangla Dam':'MGH view '+(i+1)))))),
cta('Seen something you like?','I saw the MGH gallery and want more information.'),
band(sec('news','February 2027',h('div',{className:'two'},h('div',null,h('p',null,'Balloting and location for 10 Marla and 1 Kanal are expected to be revealed in February 2027.'),link('Tell me when it is announced','please update me about the 10 Marla and 1 Kanal balloting.')),pic('poster','Ravi Estate announcement for 10 Marla and 1 Kanal, February 2027')))),
sec('location','Location',h('div',{className:'two'},h('ul',{className:'road'},[['100 km','from Islamabad'],['200 km','from Lahore'],['35 minutes','to Islamabad, projected once the Kharian–Islamabad Motorway opens']].map(([a,b])=>h('li',{key:a},h('b',null,a),b))),pic('map','Location map of MGH')),link('Send me directions','please send me the MGH site location.')),
sec('faq','Before you buy',[['Which plots are ready?','Residential and commercial plots in Precinct 1. Confirm the exact plot number on site.'],['What files are available?','Zamindar file in 5 Marla. Affidavit files in 5 Marla, 10 Marla and 1 Kanal.'],['What should I check?','Verify the file or plot with the MGH office, and get price, charges and transfer terms in writing before paying.']].map(([q,a])=>h('details',{key:q},h('summary',null,q),h('p',null,a)))),
cta('Talk to Nawaz Lashari, Ravi Estate','I would like to speak about MGH.'),
sec('contact','Contact Ravi Estate',h('p',null,'Mr. Nawaz Lashari'),phones(),h('p',null,'98-D, DHA Phase 8, Broadway Commercial, Lahore'),social(),h('p',null,link('WhatsApp us','I want to speak about MGH.'))),
h('footer',null,h('img',{src:A.ravi,alt:'Ravi Estate'}),phones(),h('p',null,'98-D, DHA Phase 8, Broadway Commercial, Lahore'),social(),h('p',null,h('small',null,'Images include artist’s impressions of planned features.'))),
h('div',{className:'dock'},call(),link('WhatsApp','please share MGH details.')),
big&&h('div',{className:'light',role:'dialog',onClick:()=>setBig(null)},h('img',{src:A[big],alt:'Enlarged view'})));
}
export default App;
