import{n as e,r as t}from"./rolldown-runtime-DJdMvP4l.js";import{n,t as r}from"./types-Bewrn20y.js";import{n as i,r as a,t as o}from"./config-HaFXbKvS.js";var s=t({FormattedValues:()=>l,HTML:()=>d,PlainText:()=>u,__namedExportsOrder:()=>f,default:()=>c}),c,l,u,d,f;function p(){return(p=e((()=>{n(),a(),c={...o,title:`JS Packages/Charts Library/Charts/Geo Chart/Tooltips`,component:o.component},l={args:{...i,data:[[`Country`,`Revenue`],[`United States`,{v:1234567,f:`$1.23M`}],[`Canada`,{v:543210,f:`$543K`}],[`United Kingdom`,{v:789012,f:`$789K`}],[`Germany`,{v:456789,f:`$457K`}],[`France`,{v:321098,f:`$321K`}]]}},u={args:{...i,data:[[`Country`,`Orders`,{type:`string`,role:r.tooltip}],[`United States`,1e3,`1,000 orders (40% of total)`],[`Canada`,500,`500 orders (20% of total)`],[`United Kingdom`,450,`450 orders (18% of total)`],[`Germany`,400,`400 orders (16% of total)`],[`France`,150,`150 orders (6% of total)`]]}},d={args:{...i,data:[[`Country`,`Orders`,{type:`string`,role:r.tooltip,p:{html:!0}}],[`United States`,1e3,`Orders: <strong>1,000</strong><br/>Share: <strong>40%</strong>`],[`Canada`,500,`Orders: <strong>500</strong><br/>Share: <strong>20%</strong>`],[`United Kingdom`,450,`Orders: <strong>450</strong><br/>Share: <strong>18%</strong>`]]}},f=[`FormattedValues`,`PlainText`,`HTML`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    ...geoChartStoryArgs,
    data: [['Country', 'Revenue'], ['United States', {
      v: 1234567,
      f: '$1.23M'
    }], ['Canada', {
      v: 543210,
      f: '$543K'
    }], ['United Kingdom', {
      v: 789012,
      f: '$789K'
    }], ['Germany', {
      v: 456789,
      f: '$457K'
    }], ['France', {
      v: 321098,
      f: '$321K'
    }]]
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    ...geoChartStoryArgs,
    data: [['Country', 'Orders', {
      type: 'string',
      role: GoogleDataTableColumnRoleType.tooltip
    }], ['United States', 1000, '1,000 orders (40% of total)'], ['Canada', 500, '500 orders (20% of total)'], ['United Kingdom', 450, '450 orders (18% of total)'], ['Germany', 400, '400 orders (16% of total)'], ['France', 150, '150 orders (6% of total)']]
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    ...geoChartStoryArgs,
    data: [['Country', 'Orders', {
      type: 'string',
      role: GoogleDataTableColumnRoleType.tooltip,
      p: {
        html: true
      }
    }], ['United States', 1000, 'Orders: <strong>1,000</strong><br/>Share: <strong>40%</strong>'], ['Canada', 500, 'Orders: <strong>500</strong><br/>Share: <strong>20%</strong>'], ['United Kingdom', 450, 'Orders: <strong>450</strong><br/>Share: <strong>18%</strong>']]
  }
}`,...d.parameters?.docs?.source}}}})))()}export{s as a,p as i,d as n,u as r,l as t};