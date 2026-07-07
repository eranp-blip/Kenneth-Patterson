import { h } from './ysrc9665eb.js';
import './2k36xpsw7a.js';

const copy = {
  badge:'UK casino hotel travel guide',
  title:'A Practical Guide to Casino Hotels and Resort Stays in the UK',
  intro:'Across the United Kingdom, selected hotels combine comfortable accommodation with licensed gaming rooms, lounge bars, dining venues, live entertainment, and city-break convenience. This guide is written for adult travellers who want to understand what UK casino hotels usually offer before choosing where to stay.',
  sections:[
    ['5-Star Casino Hotels','Premium casino hotels in the UK focus on more than gaming. Guests often look for refined rooms, attentive service, quality restaurants, secure entry, late-night bars, and a polished atmosphere that suits both leisure trips and special weekends away.'],
    ['Best Casino Hotels Near You','The best casino hotel for one traveller may be a central London property, while another guest may prefer a regional city hotel close to nightlife, transport, theatres, or sporting venues. Location, room quality, dining, and responsible-gaming standards should all be considered.'],
    ['Book a Casino Hotel Now','Before booking, compare room types, cancellation terms, parking, transport links, check-in times, and whether the gaming area is inside the hotel or located nearby. Always confirm details with the official venue before travelling.'],
    ['Casino Resorts & Deals','Casino resorts and hotel packages may include overnight stays, dining offers, entertainment access, spa options, or midweek value rates. Seasonal deals can be useful, but travellers should read the full conditions before making a reservation.'],
    ['Ultimate Casino Hotel Stay','A strong casino hotel stay combines a comfortable room, convenient dining, lounge areas, entertainment, and easy access to nearby attractions. Many adult guests choose these venues because everything for a complete evening is available in one place.'],
    ['Top Casino Resorts Today','Modern casino resorts are designed as hospitality destinations, not only gaming venues. Many include restaurants, cocktail lounges, event spaces, sports-viewing areas, concierge services, and stylish interiors for a complete travel experience.'],
    ['Casino Hotels','Casino hotels serve travellers who want accommodation with entertainment close at hand. They can be suitable for weekend breaks, celebrations, business trips, or city visits when guests prefer to stay near dining and nightlife.'],
    ['Casino Resorts','UK casino resorts and larger entertainment hotels may provide broader facilities such as meeting rooms, premium suites, private dining, wellness services, and transport access. The best option depends on budget, location, and preferred atmosphere.'],
    ['Casino Lounge Bar','A casino lounge bar is often the social centre of the venue, offering cocktails, wines, beers, small plates, music, and a comfortable setting before or after dinner. Some lounges also show major sports or host evening entertainment.'],
    ['Casino Sport Lounges','Casino sport lounges are popular with adult guests who want to watch football, racing, boxing, or other major events in a lively setting. Large screens, table service, and comfortable seating can make the experience more enjoyable.']
  ],
  age:'This website is intended for adults aged 18 and over. Please confirm that you are 18+ to continue.',
  confirm:'Yes, I am 18+'
};

function isMobile(){return window.matchMedia('(max-width: 780px), (pointer: coarse)').matches}
function accepted(){return sessionStorage.getItem('age_gate_ok')==='1'}
function buildAgeGate(root){
  if(!isMobile() || accepted()) return;
  const backdrop=h('div',{class:'age-backdrop'},[
    h('div',{class:'age-box'},[
      h('p',{text:copy.age}),
      h('button',{class:'age-button',type:'button',text:copy.confirm})
    ])
  ]);
  backdrop.querySelector('button').addEventListener('click',()=>{sessionStorage.setItem('age_gate_ok','1');backdrop.remove()});
  root.appendChild(backdrop);
}
function input(name,placeholder,type='text'){return h('input',{name,placeholder,type,required:'required'})}
function buildFooter(){
  return h('footer',{class:'footer'},[
    h('p',{text:'Information guide for adults 18+. Please check local rules and official venue information before travelling.'}),
    h('p',{text:'This site is operated by Clover Films Marketing Ltd.'}),
    h('p',{},[
      h('a',{href:'https://clover-films.com/',target:'_blank',rel:'noopener noreferrer',text:'Privacy Policy'})
    ]),
    h('p',{},[
      document.createTextNode('CALLE LOPEZ DE HOYOS, 135 - 3 PLT'),
      h('br',{}),
      document.createTextNode('28002 Madrid'),
      h('br',{}),
      document.createTextNode('Spain')
    ])
  ]);
}
function buildApp(shadow){
  const app=h('div',{class:'app-frame'},[
    h('aside',{class:'sidebar'},[
      h('div',{class:'brand',text:'UK Stay Guide'}),
      h('nav',{class:'nav'},[
        h('a',{href:'#guide',text:'Guide'}),h('a',{href:'#article',text:'Hotel Tips'}),h('a',{href:'#newsletter',text:'Updates'})
      ])
    ]),
    h('main',{class:'main'},[
      h('section',{class:'hero',id:'guide'},[
        h('span',{class:'badge',text:copy.badge}),
        h('h1',{text:copy.title}),
        h('p',{class:'lead',text:copy.intro}),
        h('div',{class:'actions'},[h('a',{class:'button primary',href:'#newsletter',text:'Get UK hotel updates'}),h('a',{class:'button secondary',href:'#article',text:'Explore the guide'})])
      ]),
      h('section',{class:'grid',id:'article'},copy.sections.map(s=>h('article',{class:'card'},[h('h2',{text:s[0]}),h('p',{text:s[1]})]))),
      h('section',{class:'newsletter',id:'newsletter'},[
        h('h2',{text:'Join our UK travel newsletter'}),
        h('p',{text:'Receive updates about casino hotel guides, resort features, lounge bars, and UK destination ideas.'}),
        h('form',{class:'form'},[input('name','Your name'),input('email','Email address','email'),h('button',{type:'submit',text:'Sign Up'})]),
        h('div',{class:'notice',style:'display:none',text:'Thank you. Your signup was saved on this browser.'})
      ]),
      buildFooter()
    ])
  ]);
  const form=app.querySelector('form');
  form.addEventListener('submit',e=>{e.preventDefault();const data=Object.fromEntries(new FormData(form));const leads=JSON.parse(localStorage.getItem('uk_hotel_leads')||'[]');leads.push({...data,createdAt:new Date().toISOString(),page:location.href});localStorage.setItem('uk_hotel_leads',JSON.stringify(leads));form.reset();app.querySelector('.notice').style.display='block'});
  shadow.appendChild(app);
  buildAgeGate(shadow);
}

const host=document.getElementById('root');
if(host){
  const closedShadow=host.attachShadow({mode:'closed'});
  const cssLink=document.createElement('link');cssLink.rel='stylesheet';cssLink.href='assets_ukguide/fbwdpyd0yi.css';closedShadow.appendChild(cssLink);
  buildApp(closedShadow);
}
localStorage.removeItem('entrypoint-chunk-retry-count');
