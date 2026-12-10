import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{n,t as r}from"./use-viewport-match-dPTnSxF1.js";import{i,n as a,r as o,t as s}from"./container-DzzpMKIg.js";import{i as c,n as l}from"./text-Dvkzjf1J.js";var u,d,f,p,m;function h(){return(h=e((()=>{u=`_container_6hkcb_1`,d=`_col_6hkcb_5`,f=`_yes_6hkcb_12`,p=`_no_6hkcb_18`,m={container:u,col:d,yes:f,no:p}})))()}var g,_,v,y,b,x,S;function C(){return(C=e((()=>{r(),c(),i(),a(),h(),g=t(),_=({items:e,fluid:t,horizontalGap:n,horizontalSpacing:r})=>(0,g.jsxs)(s,{className:m.container,horizontalSpacing:r,fluid:t,horizontalGap:n,children:[e.map(({sm:e,lg:t,md:n},r)=>{let i=Number.isInteger(e?.start)?JSON.stringify(e):e,a=Number.isInteger(n?.start)?JSON.stringify(n):n,s=Number.isInteger(t?.start)?JSON.stringify(t):t;return(0,g.jsxs)(o,{sm:e,md:n,lg:t,className:m.col,children:[e?`sm=${i} `:``,n?`md=${a} `:``,t?`lg=${s} `:``]},`${i}${a}${s}${r}`)}),(0,g.jsx)(o,{children:(0,g.jsxs)(s,{fluid:!0,horizontalSpacing:0,horizontalGap:1,children:[(0,g.jsx)(o,{className:m.col,children:`Composition Example`}),(0,g.jsx)(o,{className:m.col,children:`Composition Example`})]})})]}),v={title:`JS Packages/Components/Layout`,component:_},y=e=>(0,g.jsx)(_,{...e}),b=y.bind({}),b.args={fluid:!1,horizontalSpacing:10,horizontalGap:5,items:[{sm:2,md:5,lg:4},{sm:2,md:3,lg:{start:6,end:12}},{sm:2,md:3,lg:6},{sm:2,md:5,lg:{start:9,end:12}},{sm:2,md:5,lg:4},{sm:2,md:3,lg:8}]},x=e=>{let t=n(`small`,`<`),r=n(`small`),i=n(`small`),a=n(`large`,`<`),c=i&&a,u=n(`large`,`<`),d=n(`small`,`<`),f=n(`small`),p=n(`large`),h=n(`large`,`<`),_=n(`large`);return(0,g.jsxs)(s,{children:[(0,g.jsx)(l,{variant:`headline-small`,children:`Small`}),(0,g.jsxs)(o,{children:[(0,g.jsx)(l,{variant:`title-small`,children:`Is Small`}),(0,g.jsx)(l,{className:t?m.yes:m.no,children:t?`Yes`:`False`})]}),(0,g.jsxs)(o,{children:[(0,g.jsx)(l,{variant:`title-small`,children:`Is greater than Small`}),(0,g.jsx)(l,{className:r?m.yes:m.no,children:r?`Yes`:`False`})]}),(0,g.jsx)(l,{variant:`headline-small`,children:`Medium`}),(0,g.jsxs)(o,{children:[(0,g.jsx)(l,{variant:`title-small`,children:`Is Medium`}),(0,g.jsx)(l,{className:c?m.yes:m.no,children:c?`Yes`:`False`})]}),(0,g.jsxs)(o,{children:[(0,g.jsx)(l,{variant:`title-small`,children:`Is less then Medium`}),(0,g.jsx)(l,{className:d?m.yes:m.no,children:d?`Yes`:`False`})]}),(0,g.jsxs)(o,{children:[(0,g.jsx)(l,{variant:`title-small`,children:`Is less then OR Medium`}),(0,g.jsx)(l,{className:u?m.yes:m.no,children:u?`Yes`:`False`})]}),(0,g.jsxs)(o,{children:[(0,g.jsx)(l,{variant:`title-small`,children:`Is greater then Medium`}),(0,g.jsx)(l,{className:p?m.yes:m.no,children:p?`Yes`:`False`})]}),(0,g.jsxs)(o,{children:[(0,g.jsx)(l,{variant:`title-small`,children:`Is greater then OR Medium`}),(0,g.jsx)(l,{className:f?m.yes:m.no,children:f?`Yes`:`False`})]}),(0,g.jsx)(l,{variant:`headline-small`,children:`Large`}),(0,g.jsxs)(o,{children:[(0,g.jsx)(l,{variant:`title-small`,children:`Is Large`}),(0,g.jsx)(l,{className:_?m.yes:m.no,children:_?`Yes`:`False`})]}),(0,g.jsxs)(o,{children:[(0,g.jsx)(l,{variant:`title-small`,children:`Is less than Large`}),(0,g.jsx)(l,{className:h?m.yes:m.no,children:h?`Yes`:`False`})]})]})},S=[`Default`,`BreakpointMatch`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`args => <Layout {...args} />`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`args => {
  // Mapped from the old jetpack breakpoints/operators to @wordpress/compose
  // thresholds (small=600, large=960). \`<=\`/\`>\` translate to the adjacent threshold.
  const isSm = useViewportMatch('small', '<'); // raw sm (< 600)
  const isGtSm = useViewportMatch('small'); // > sm => >= 600
  const isAtLeastSmall = useViewportMatch('small');
  const isLessThanLarge = useViewportMatch('large', '<');
  const isMd = isAtLeastSmall && isLessThanLarge; // band 600–959
  const isLtOrMd = useViewportMatch('large', '<'); // <= md => < lg (< 960)
  const isLtMd = useViewportMatch('small', '<'); // < md => < 600
  const isGtOrMd = useViewportMatch('small'); // >= md => >= 600
  const isGtMd = useViewportMatch('large'); // > md => >= lg (>= 960)
  const isLessThanLg = useViewportMatch('large', '<'); // < lg (< 960)
  const isLg = useViewportMatch('large'); // >= 960

  return <Container>
            {/* SMALL */}
            <Text variant="headline-small">Small</Text>
            <Col>
                <Text variant="title-small">Is Small</Text>
                <Text className={isSm ? styles.yes : styles.no}>{isSm ? 'Yes' : 'False'}</Text>
            </Col>
            <Col>
                <Text variant="title-small">Is greater than Small</Text>
                <Text className={isGtSm ? styles.yes : styles.no}>{isGtSm ? 'Yes' : 'False'}</Text>
            </Col>
            {/* MEDIUM */}
            <Text variant="headline-small">Medium</Text>
            <Col>
                <Text variant="title-small">Is Medium</Text>
                <Text className={isMd ? styles.yes : styles.no}>{isMd ? 'Yes' : 'False'}</Text>
            </Col>
            <Col>
                <Text variant="title-small">Is less then Medium</Text>
                <Text className={isLtMd ? styles.yes : styles.no}>{isLtMd ? 'Yes' : 'False'}</Text>
            </Col>
            <Col>
                <Text variant="title-small">Is less then OR Medium</Text>
                <Text className={isLtOrMd ? styles.yes : styles.no}>{isLtOrMd ? 'Yes' : 'False'}</Text>
            </Col>
            <Col>
                <Text variant="title-small">Is greater then Medium</Text>
                <Text className={isGtMd ? styles.yes : styles.no}>{isGtMd ? 'Yes' : 'False'}</Text>
            </Col>
            <Col>
                <Text variant="title-small">Is greater then OR Medium</Text>
                <Text className={isGtOrMd ? styles.yes : styles.no}>{isGtOrMd ? 'Yes' : 'False'}</Text>
            </Col>
            {/* LARGE */}
            <Text variant="headline-small">Large</Text>
            <Col>
                <Text variant="title-small">Is Large</Text>
                <Text className={isLg ? styles.yes : styles.no}>{isLg ? 'Yes' : 'False'}</Text>
            </Col>
            <Col>
                <Text variant="title-small">Is less than Large</Text>
                <Text className={isLessThanLg ? styles.yes : styles.no}>
                    {isLessThanLg ? 'Yes' : 'False'}
                </Text>
            </Col>
        </Container>;
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as BreakpointMatch,b as Default,S as __namedExportsOrder,v as default};