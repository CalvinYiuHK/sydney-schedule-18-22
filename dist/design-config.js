window.designs={
 picnic:{name:'Picnic Club',tag:'A little Sydney get-together',title:'Good days,<br>good company.',desc:'A picnic blanket, a full calendar, and our favourite people.',detail:'Gingham, raspberry & golden butterflies',colors:['#fff5df','#b34543','#e7b358','#597547']},
 postcard:{name:'Harbour Postcard',tag:'Wish you were here. Oh wait, you are.',title:'A few days<br>by the harbour.',desc:'A little sunshine. A little exploring. A whole lot of Sydney.',detail:'Sand, faded blue & pixel sunshine',colors:['#fff5e3','#315f80','#e38861','#e8c15e']},
 cafe:{name:'Café Receipt',tag:'A table for all of us',title:'Coffee first.<br>Adventures after.',desc:'Your five-day order: good food, a little play, time together.',detail:'Espresso, butter & a coffeehouse receipt',colors:['#f0e0bd','#54382b','#99732c','#fcf9ee']},
 garden:{name:'Garden Party',tag:'Summer plans, in full bloom',title:'Let the good<br>days grow.',desc:'A little room to play, to wander, and to be together.',detail:'Olive, peach & falling pixel petals',colors:['#eef0db','#405934','#cb7d83','#f7d3b5']},
 arcade:{name:'Summer Arcade',tag:'Five days. One very good party.',title:'Press play<br>on Sydney.',desc:'Pick a day. Find your people. Make some little memories.',detail:'Butter yellow, berry & pixel confetti',colors:['#fff0a9','#8d354b','#dd8254','#739079']}
};
designs.xmas={name:'Christmas in Sydney',tag:'A little Christmas, a little Sydney',title:'Merry days,<br>together.',desc:'Good food, good company, and a little Christmas magic by the harbour.',detail:'Evergreen, ivory and warm pixel lights',colors:['#f8f5ed','#204c40','#973e49','#d4b472']};
window.activeDesign=Object.hasOwn(designs,new URLSearchParams(location.search).get('design'))?new URLSearchParams(location.search).get('design'):'xmas';
document.documentElement.dataset.design=activeDesign;
