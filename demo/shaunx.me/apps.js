// 在列表中添加一项即可展示新应用，图片放在同一目录。
const apps = [{
 name:'命运之旅', english:'DestinyFlight', icon:'icon.png', art:'travel.png',
 description:'把生日或纪念日变成一个号码，找出与它同号的真实航班和列车，看看这一天能带你去哪里。',
 status:'iOS · 即将上架', url:'https://shaunx.me/#features'
}];
for (const app of apps) {
 document.querySelector('#apps').insertAdjacentHTML('beforeend', `
 <article><div class="info"><div class="identity"><img src="${app.icon}" alt=""><div><h3>${app.name}</h3><span>${app.english}</span></div></div>
 <p>${app.description}</p><div class="row"><a class="btn" aria-label="了解更多关于${app.name}的信息" href="${app.url}">了解更多</a>${app.status}</div></div>
 <img class="scene" src="${app.art}" alt=""></article>`);
}
