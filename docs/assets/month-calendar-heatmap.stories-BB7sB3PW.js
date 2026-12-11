import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{n,t as r}from"./month-calendar-heatmap-Bk8y91t8.js";import{n as i,t as a}from"./widget-card-CeAjXGoh.js";import{n as o,t as s}from"./with-chart-theme-Cm2yfGp5.js";import{n as c}from"./seeded-random-y3nfF9NO.js";function l(e){let t=new Date(`${p}T00:00:00Z`);return new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth()-(e-1),1)).toISOString().slice(0,10)}function u(e){let t={},n=new Date(`${e}T00:00:00Z`),r=new Date(`${p}T00:00:00Z`),i=c(1337);for(;n.getTime()<=r.getTime();n.setUTCDate(n.getUTCDate()+1))i()<.55||(t[n.toISOString().slice(0,10)]=1+Math.floor(i()*5));return t}function d(e){let t={},n=new Date(`${e}T00:00:00Z`),r=new Date(`${p}T00:00:00Z`),i=c(516);for(;n.getTime()<=r.getTime();n.setUTCDate(n.getUTCDate()+1)){let e=i();e<.7||(t[n.toISOString().slice(0,10)]=e<.95?1:2)}return t}var f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{i(),s(),n(),f=t(),p=`2026-09-14`,m={chartTitle:`Monthly posting activity`,formatValue:e=>e===1?`1 post`:`${e} posts`,emptyLabel:`No posts`,lessLabel:`Fewer posts`,moreLabel:`More posts`},h=e=>({months:t,tileWidth:n,tileHeight:i})=>{let o=l(t);return(0,f.jsx)(a,{width:`${n}px`,height:`${i}px`,children:(0,f.jsx)(r,{valueByDay:e(o),range:{start:o,end:p},...m})})},g=h(u),_={title:`Packages/Premium Analytics/Widgets Toolkit/Components/MonthCalendarHeatmap`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:"One mini calendar per month on a shared scale, named beneath, as the Posting activity widget draws its last 12 months. Days of the first and last month outside the range are faded filler with no tooltip. The days grow with the tile, wrapping the months onto more rows when that makes them larger; when even the smallest days do not fit, one row of months scrolls, opening on the current month and keeping the legend in place. A tile too short for a legend (a one-row dashboard tile) drops it. Drag `tileWidth` and `tileHeight` to watch both."}}},argTypes:{months:{control:{type:`range`,min:1,max:12,step:1}},tileWidth:{control:{type:`range`,min:360,max:1600,step:20}},tileHeight:{control:{type:`range`,min:100,max:500,step:8}}},decorators:[o]},v={months:12,tileWidth:1400,tileHeight:300},y={render:g,args:v},b={render:g,args:{...v,tileWidth:480}},x={render:g,args:{...v,tileHeight:140}},S={render:h(d),args:v},C=[`Default`,`Scrolling`,`ShortTile`,`MostlySinglePosts`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: renderMonthCalendarHeatmap,
  args: DEFAULT_ARGS
}`,...y.parameters?.docs?.source},description:{story:`Twelve months in a two-row tile: two rows of six, the days grown to fill it. The
last block closes with filler after the 14th.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: renderMonthCalendarHeatmap,
  args: {
    ...DEFAULT_ARGS,
    tileWidth: 480
  }
}`,...b.parameters?.docs?.source},description:{story:`Too narrow for even two rows of the smallest days: one row scrolls sideways on its
own, opening on the current month, while the legend stays put.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: renderMonthCalendarHeatmap,
  args: {
    ...DEFAULT_ARGS,
    tileHeight: 140
  }
}`,...x.parameters?.docs?.source},description:{story:`A one-row dashboard tile: the legend is dropped so the blocks keep their room.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: renderWithPosts(buildMostlySinglePostsByDay),
  args: DEFAULT_ARGS
}`,...S.parameters?.docs?.source},description:{story:`Most days with a post have just one, so most cells take the lowest step of the
scale, which still has to stand out from the empty days around it.`,...S.parameters?.docs?.description}}}})))()}w();export{y as Default,S as MostlySinglePosts,b as Scrolling,x as ShortTile,C as __namedExportsOrder,_ as default};