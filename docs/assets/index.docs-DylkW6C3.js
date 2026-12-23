import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{i as n,r}from"./react-DjmfYYgO.js";import{l as i,n as a,o,s}from"./blocks-BPiJwKOT.js";import{C as c,D as l,E as u,O as d,S as f,T as p,_ as m,a as h,b as g,c as _,d as v,f as y,g as b,h as x,i as S,l as C,m as w,n as T,o as E,p as D,r as O,s as k,t as A,u as j,v as M,w as N,x as P,y as F}from"./index.stories-CIx0tOGD.js";function I(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(o,{title:`JS Packages/Charts Library/Charts/Leaderboard Chart`,of:l}),`
`,(0,R.jsx)(t.h1,{id:`leaderboard-chart`,children:`Leaderboard Chart`}),`
`,(0,R.jsx)(t.p,{children:`A flexible and accessible leaderboard chart component for displaying ranked data with optional comparison values and legend support.`}),`
`,(0,R.jsx)(a,{of:E}),`
`,(0,R.jsx)(t.h2,{id:`overview`,children:`Overview`}),`
`,(0,R.jsx)(t.p,{children:`The Leaderboard Chart component provides a clean, responsive visualization for displaying ranked data with optional comparison values. Built with WordPress components, it supports customizable colors, flexible formatting, and accessibility-friendly defaults.`}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`import { LeaderboardChart } from '@automattic/charts';
import '@automattic/charts/style.css';

<LeaderboardChart
	data={data}
	withComparison={true}
	primaryColor="#3858E9"
	secondaryColor="#66BDFF"
/>`}),`
`,(0,R.jsx)(t.h2,{id:`api-reference`,children:`API Reference`}),`
`,(0,R.jsxs)(t.p,{children:[`For detailed information about component props, types, and method signatures, see the `,(0,R.jsx)(t.a,{href:`./?path=/docs/js-packages-charts-library-charts-leaderboard-chart-api-reference--docs`,children:`Leaderboard Chart API Reference`}),`.`]}),`
`,(0,R.jsx)(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,(0,R.jsx)(t.h3,{id:`simple-leaderboard-chart`,children:`Simple Leaderboard Chart`}),`
`,(0,R.jsxs)(t.p,{children:[`The simplest leaderboard chart requires only a `,(0,R.jsx)(t.code,{children:`data`}),` prop with leaderboard entries. Bar shares and the percentage change are derived from the values:`]}),`
`,(0,R.jsx)(a,{of:u}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChart
	data={[
		{
			id: 'direct',
			label: 'Direct',
			currentValue: 12500,
			previousValue: 10000,
		},
		{
			id: 'social',
			label: 'Social Media',
			currentValue: 8750,
			previousValue: 9500,
		}
	]}
/>`}),`
`,(0,R.jsx)(t.h3,{id:`required-props`,children:`Required Props`}),`
`,(0,R.jsxs)(t.ul,{children:[`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:(0,R.jsx)(t.code,{children:`data`})}),`: Array of LeaderboardEntry objects. `,(0,R.jsx)(t.code,{children:`currentShare`}),`, `,(0,R.jsx)(t.code,{children:`previousShare`}),` and `,(0,R.jsx)(t.code,{children:`delta`}),` are optional and derived from the values when omitted`]}),`
`]}),`
`,(0,R.jsx)(t.h3,{id:`optional-props`,children:`Optional Props`}),`
`,(0,R.jsx)(t.p,{children:(0,R.jsx)(t.strong,{children:`Visual Features:`})}),`
`,(0,R.jsxs)(t.ul,{children:[`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:(0,R.jsx)(t.code,{children:`withComparison`})}),`: Show comparison data (previous period bars and delta values) - `,(0,R.jsx)(t.code,{children:`false`}),` by default`]}),`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:(0,R.jsx)(t.code,{children:`withOverlayLabel`})}),`: Overlay labels on top of the bars instead of beside them - `,(0,R.jsx)(t.code,{children:`false`}),` by default`]}),`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:(0,R.jsx)(t.code,{children:`primaryColor`})}),`: Primary color for current period bars (defaults to the first palette slot)`]}),`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:(0,R.jsx)(t.code,{children:`secondaryColor`})}),`: Secondary color for comparison period bars (defaults to the second palette slot)`]}),`
`]}),`
`,(0,R.jsx)(t.p,{children:(0,R.jsx)(t.strong,{children:`Data Formatting:`})}),`
`,(0,R.jsxs)(t.ul,{children:[`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:(0,R.jsx)(t.code,{children:`valueFormatter`})}),`: Custom formatter function for values (a string or a React node) - defaults to `,(0,R.jsx)(t.code,{children:`formatMetricValue`}),` with compact notation`]}),`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:(0,R.jsx)(t.code,{children:`deltaFormatter`})}),`: Custom formatter function for delta values - defaults to percentage formatting`]}),`
`]}),`
`,(0,R.jsx)(t.p,{children:(0,R.jsx)(t.strong,{children:`State & Styling:`})}),`
`,(0,R.jsxs)(t.ul,{children:[`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:(0,R.jsx)(t.code,{children:`loading`})}),`: Whether the chart is in loading state - `,(0,R.jsx)(t.code,{children:`false`}),` by default`]}),`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:(0,R.jsx)(t.code,{children:`fitRows`})}),`: Show only complete rows that fit a height-constrained container instead of scrolling - `,(0,R.jsx)(t.code,{children:`false`}),` by default`]}),`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:(0,R.jsx)(t.code,{children:`getOverflowEntry`})}),`: With `,(0,R.jsx)(t.code,{children:`fitRows`}),`, builds the row that stands in for the hidden rows`]}),`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:(0,R.jsx)(t.code,{children:`className`})}),`: Additional CSS class name for the chart container`]}),`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:(0,R.jsx)(t.code,{children:`style`})}),`: Custom styling including CSS custom properties for border radius`]}),`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsxs)(t.strong,{children:[(0,R.jsx)(t.code,{children:`width`}),` / `,(0,R.jsx)(t.code,{children:`height`})]}),`: Optional fixed chart container dimensions`]}),`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:(0,R.jsx)(t.code,{children:`aspectRatio`})}),`: Height-to-width ratio (e.g. `,(0,R.jsx)(t.code,{children:`0.4`}),`) for responsive charts; the chart is contained within its parent on both axes. When omitted, fills the parent container's height`]}),`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:(0,R.jsx)(t.code,{children:`gap`})}),`: Spacing between legend and chart content (Stack gap token/value)`]}),`
`]}),`
`,(0,R.jsxs)(t.p,{children:[`For detailed prop information, type definitions, and examples, see the `,(0,R.jsx)(t.a,{href:`./?path=/docs/js-packages-charts-library-charts-leaderboard-chart-api-reference--docs`,children:`Leaderboard Chart API Reference`}),`.`]}),`
`,(0,R.jsx)(t.h2,{id:`comparison-features`,children:`Comparison Features`}),`
`,(0,R.jsx)(t.h3,{id:`with-comparison-data`,children:`With Comparison Data`}),`
`,(0,R.jsx)(t.p,{children:`Display both current and previous period data with delta indicators:`}),`
`,(0,R.jsx)(a,{of:E}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChart
	data={data}
	withComparison={true}
/>`}),`
`,(0,R.jsx)(t.h3,{id:`negative-growth-handling`,children:`Negative Growth Handling`}),`
`,(0,R.jsx)(t.p,{children:`The chart automatically handles negative growth with appropriate color coding:`}),`
`,(0,R.jsx)(a,{of:b}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`// A previous value above the current value gives a negative delta (-20%), shown in warning colors
const dataWithDeclines = [
	{
		id: 'declining',
		label: 'Declining Channel',
		currentValue: 8000,
		previousValue: 10000,
	}
];`}),`
`,(0,R.jsx)(t.h3,{id:`negative-values`,children:`Negative Values`}),`
`,(0,R.jsxs)(t.p,{children:[`A negative value switches every row to a diverging layout: bars grow out from a shared zero point, negative bars toward the inline start and positive bars toward the inline end. Zero sits in proportion to the range, so with shares from `,(0,R.jsx)(t.code,{children:`-30`}),` to `,(0,R.jsx)(t.code,{children:`100`}),` it falls 30 / 130 of the way across. Derived shares divide by the largest absolute value, so both directions share one scale:`]}),`
`,(0,R.jsx)(a,{of:m}),`
`,(0,R.jsxs)(t.p,{children:[`Set `,(0,R.jsx)(t.code,{children:`negativeBars="clamp"`}),` to keep every bar on one side instead. A negative value draws as an empty bar, and the other bars are sized against the largest positive value. The labels and deltas still show the real values. `,(0,R.jsx)(t.a,{href:`#advanced-overlay-styling`,children:`Advanced Overlay Styling`}),` shows it with overlay labels, where a diverging bar would pull away from its label.`]}),`
`,(0,R.jsx)(t.h2,{id:`data-formatting`,children:`Data Formatting`}),`
`,(0,R.jsx)(t.h3,{id:`custom-value-formatting`,children:`Custom Value Formatting`}),`
`,(0,R.jsxs)(t.p,{children:[`Customize how values are displayed using the `,(0,R.jsx)(t.code,{children:`valueFormatter`}),` prop:`]}),`
`,(0,R.jsx)(a,{of:O}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChart
	data={data}
	withComparison={true}
	valueFormatter={(value) =>
		formatMetricValue(value, 'currency', {
			useMultipliers: true,
			decimals: 1,
		})
	}
	deltaFormatter={(value) =>
		formatMetricValue(value / 100, 'average', {
			decimals: 0,
		})
	}
/>`}),`
`,(0,R.jsx)(t.h3,{id:`figure-columns`,children:`Figure Columns`}),`
`,(0,R.jsxs)(t.p,{children:[`Pass `,(0,R.jsx)(t.code,{children:`figureColumns`}),` to draw further figures in columns after the value, each with its change when comparing. A column draws the figure every entry carries under the column's `,(0,R.jsx)(t.code,{children:`id`}),` in `,(0,R.jsx)(t.code,{children:`figures`}),`, and an entry without one leaves its cells blank. The columns line up on the grid like the value and delta.`]}),`
`,(0,R.jsxs)(t.p,{children:[`A column's `,(0,R.jsx)(t.code,{children:`label`}),` is read out before its figure and its change, so `,(0,R.jsx)(t.code,{children:`format`}),` should return the figure without its name.`]}),`
`,(0,R.jsxs)(t.p,{children:[`Pass `,(0,R.jsx)(t.code,{children:`headings`}),` to name the columns in the first row of the grid. `,(0,R.jsx)(t.code,{children:`label`}),` heads the labels and bars, `,(0,R.jsx)(t.code,{children:`value`}),` heads the values, and each figure column is headed by its `,(0,R.jsx)(t.code,{children:`label`}),`. The headings share the grid's tracks, so each one ends where its figures end.`]}),`
`,(0,R.jsx)(a,{of:f}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChart
	data={ [
		{ id: 'google', label: 'Google', currentValue: 3200000, previousValue: 2540000, figures: { blocked: { value: 62, previousValue: 21 } } },
	] }
	withComparison
	figureColumns={ [ { id: 'blocked', label: 'Blocked' } ] }
	headings={ { label: 'Sources', value: 'Visitors' } }
/>`}),`
`,(0,R.jsx)(t.h3,{id:`number-formatting`,children:`Number Formatting`}),`
`,(0,R.jsx)(t.p,{children:`For non-currency values, use number formatting:`}),`
`,(0,R.jsx)(a,{of:M}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChart
	data={data}
	valueFormatter={(value) =>
		formatMetricValue(value, 'number', {
			useMultipliers: false,
			decimals: 0,
		})
	}
/>`}),`
`,(0,R.jsx)(t.h3,{id:`advanced-formatting`,children:`Advanced Formatting`}),`
`,(0,R.jsx)(t.p,{children:`Handle different value ranges with conditional formatting:`}),`
`,(0,R.jsx)(a,{of:A}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChart
	data={largeValues}
	valueFormatter={(value) => {
		if (value >= 1000000) {
			return formatMetricValue(value, 'currency', {
				useMultipliers: true,
				decimals: 1,
			});
		}
		return formatMetricValue(value, 'currency', {
			useMultipliers: false,
			decimals: 0,
		});
	}}
	deltaFormatter={(value) =>
		formatMetricValue(value / 100, 'average', {
			decimals: 1,
			signDisplay: 'always',
		})
	}
/>`}),`
`,(0,R.jsx)(t.h2,{id:`interactive-items`,children:`Interactive Items`}),`
`,(0,R.jsxs)(t.p,{children:[`Any entry with an `,(0,R.jsx)(t.code,{children:`onClick`}),` field becomes a clickable, keyboard-accessible row. The row renders as a `,(0,R.jsx)(t.code,{children:`<button>`}),` (activatable with Enter or Space) and reveals a chevron on hover or focus. Rows without `,(0,R.jsx)(t.code,{children:`onClick`}),` remain inert.`]}),`
`,(0,R.jsxs)(t.p,{children:[`By default the button's accessible name is derived from its rendered content (the label plus the formatted value). For an image-only JSX label whose text content doesn't yield a clean name, set the optional `,(0,R.jsx)(t.code,{children:`ariaLabel`}),` field on the entry to give assistive tech a deterministic name.`]}),`
`,(0,R.jsxs)(t.p,{children:[`A label can't hold its own link or button inside the row button, since interactive elements can't be nested. For a row that needs both, set `,(0,R.jsx)(t.code,{children:`hasInteractiveLabel: true`}),` with `,(0,R.jsx)(t.code,{children:`onClick`}),` and a required `,(0,R.jsx)(t.code,{children:`ariaLabel`}),`. The row button then sits behind the row's cells and wraps no text, so it takes its name only from `,(0,R.jsx)(t.code,{children:`ariaLabel`}),`; the label's links and buttons sit above it and stay clickable, and Tab reaches them before the row button:`]}),`
`,(0,R.jsx)(a,{of:D}),`
`,(0,R.jsx)(t.p,{children:`Configuring what happens on click — for example, drilling down into a sub-view — is the consumer's responsibility, not the chart's:`}),`
`,(0,R.jsx)(a,{of:y}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChart
data={ data.map( d => ( {
	...d,
	onClick: () => drillDown( d.id ),
} ) ) }
/>`}),`
`,(0,R.jsx)(t.h2,{id:`data-states`,children:`Data States`}),`
`,(0,R.jsx)(t.h3,{id:`loading-state`,children:`Loading State`}),`
`,(0,R.jsx)(t.p,{children:`Display loading indicator while data is being fetched:`}),`
`,(0,R.jsx)(a,{of:x}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChart
	data={data}
	loading={true}
/>`}),`
`,(0,R.jsx)(t.h3,{id:`empty-data`,children:`Empty Data`}),`
`,(0,R.jsx)(t.p,{children:`Gracefully handle empty data arrays:`}),`
`,(0,R.jsx)(a,{of:k}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChart
	data={[]}
	withComparison={true}
/>`}),`
`,(0,R.jsx)(t.h3,{id:`empty-data-with-children`,children:`Empty Data with Children`}),`
`,(0,R.jsx)(t.p,{children:`Children passed to the composition API still render in empty-data state:`}),`
`,(0,R.jsx)(a,{of:_}),`
`,(0,R.jsx)(t.h3,{id:`small-datasets`,children:`Small Datasets`}),`
`,(0,R.jsx)(t.p,{children:`Handle minimal datasets effectively:`}),`
`,(0,R.jsx)(a,{of:g}),`
`,(0,R.jsx)(t.h3,{id:`large-values`,children:`Large Values`}),`
`,(0,R.jsx)(t.p,{children:`Automatically format large numeric values:`}),`
`,(0,R.jsx)(a,{of:w}),`
`,(0,R.jsx)(t.h2,{id:`data-preparation`,children:`Data Preparation`}),`
`,(0,R.jsx)(t.h3,{id:`transforming-raw-data`,children:`Transforming Raw Data`}),`
`,(0,R.jsx)(t.p,{children:`Map your raw data to the entry fields. The chart derives the shares and the percentage change from the values:`}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`// Transform your raw data into LeaderboardEntry format
function transformRawData(rawData) {
	return rawData.map(item => ({
		id: item.id,
		label: item.name,
		currentValue: item.current_period.value,
		// A row absent from the comparison period has no previous value;
		// the chart shows its missing-data placeholder.
		previousValue: item.previous_period?.value,
	}));
}

function ProcessedDataChart() {
	const processedData = transformRawData(rawData);

	return (
		<LeaderboardChart
			data={processedData}
			withComparison={true}
		/>
	);
}`}),`
`,(0,R.jsx)(t.h3,{id:`share-calculation`,children:`Share Calculation`}),`
`,(0,R.jsxs)(t.p,{children:[`An entry that omits `,(0,R.jsx)(t.code,{children:`currentShare`}),`, `,(0,R.jsx)(t.code,{children:`previousShare`}),` or `,(0,R.jsx)(t.code,{children:`delta`}),` gets them from `,(0,R.jsx)(t.code,{children:`currentValue`}),` and `,(0,R.jsx)(t.code,{children:`previousValue`}),`:`]}),`
`,(0,R.jsxs)(t.ul,{children:[`
`,(0,R.jsxs)(t.li,{children:[`Shares are `,(0,R.jsx)(t.code,{children:`value / max * 100`}),`. `,(0,R.jsx)(t.code,{children:`max`}),` is the largest absolute value across all rows, so both periods share one scale. Previous values count toward `,(0,R.jsx)(t.code,{children:`max`}),` only when comparison bars draw (`,(0,R.jsx)(t.code,{children:`withComparison`}),` without `,(0,R.jsx)(t.code,{children:`withOverlayLabel`}),`).`]}),`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.code,{children:`delta`}),` is the change from `,(0,R.jsx)(t.code,{children:`previousValue`}),` as a percentage of its absolute value. It stays unset, and the row shows the unavailable placeholder, when the entry has no `,(0,R.jsx)(t.code,{children:`previousValue`}),` or `,(0,R.jsx)(t.code,{children:`previousValue`}),` is `,(0,R.jsx)(t.code,{children:`0`}),` and `,(0,R.jsx)(t.code,{children:`currentValue`}),` is not.`]}),`
`,(0,R.jsxs)(t.li,{children:[`A value you pass wins over the derived one, field by field. Pass `,(0,R.jsx)(t.code,{children:`currentShare`}),` and `,(0,R.jsx)(t.code,{children:`previousShare`}),` for bars sized against something other than the largest row, such as a share of an external total. Pass both shares or neither: a passed share and a derived one sit on different scales.`]}),`
`]}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`// Bars sized as a share of a site total instead of the largest row
<LeaderboardChart
	data={[
		{ id: 'direct', label: 'Direct', currentValue: 12500, previousValue: 10000, currentShare: 25, previousShare: 20 },
	]}
	withComparison={true}
/>`}),`
`,(0,R.jsx)(t.h2,{id:`legends`,children:`Legends`}),`
`,(0,R.jsxs)(t.p,{children:[`Use the composition API to add a legend by placing `,(0,R.jsx)(t.code,{children:`<LeaderboardChart.Legend />`}),` as a child:`]}),`
`,(0,R.jsx)(a,{of:P}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChart data={data} withComparison={true}>
	<LeaderboardChart.Legend />
</LeaderboardChart>`}),`
`,(0,R.jsxs)(t.p,{children:[`Use `,(0,R.jsx)(t.code,{children:`legendLabels`}),` to show descriptive labels (e.g. date ranges) for the primary and comparison series:`]}),`
`,(0,R.jsx)(a,{of:c}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChart
	data={data}
	withComparison={true}
	showLegend={true}
	legendLabels={{
		primary: 'Aug 11-Sep 9, 2025',
		comparison: 'Jul 11-Aug 11, 2025',
	}}
/>`}),`
`,(0,R.jsxs)(t.p,{children:[`For full legend configuration options — positioning, orientation, shapes, interactivity, and the composition API — see the `,(0,R.jsx)(t.a,{href:`./?path=/docs/js-packages-charts-library-components-legend--docs`,children:`Legend component docs`}),`.`]}),`
`,(0,R.jsx)(t.h2,{id:`styling-and-customization`,children:`Styling and Customization`}),`
`,(0,R.jsx)(t.h3,{id:`custom-colors`,children:`Custom Colors`}),`
`,(0,R.jsx)(t.p,{children:`Override the palette defaults with custom primary and secondary colors:`}),`
`,(0,R.jsx)(a,{of:S}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChart
	data={data}
	withComparison={true}
	primaryColor="red"
	secondaryColor="green"
/>`}),`
`,(0,R.jsx)(t.h3,{id:`custom-labels`,children:`Custom Labels`}),`
`,(0,R.jsx)(t.p,{children:`Use React components as labels for rich content display:`}),`
`,(0,R.jsx)(a,{of:h}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`const CustomLabelComponent = ({ label, imageColor }) => (
	<div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
		<img
			src={\`data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='50' height='50'><rect width='50' height='50' fill='\${encodeURIComponent(imageColor)}'/></svg>\`}
			alt="icon"
			style={{ width: '28px', height: '28px', borderRadius: '4px' }}
		/>
		<span>{label}</span>
	</div>
);

<LeaderboardChart
	data={dataWithImages.map(entry => ({
		...entry,
		label: <CustomLabelComponent label={entry.label} imageColor={entry.imageColor} />
	}))}
/>`}),`
`,(0,R.jsx)(t.h3,{id:`overlay-labels`,children:`Overlay Labels`}),`
`,(0,R.jsx)(t.p,{children:`Position labels on top of bars for a more compact display:`}),`
`,(0,R.jsx)(a,{of:N}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChart
	data={data}
	withOverlayLabel={true}
/>`}),`
`,(0,R.jsx)(t.h3,{id:`sections`,children:`Sections`}),`
`,(0,R.jsxs)(t.p,{children:[`Mark an entry `,(0,R.jsx)(t.code,{children:`heading: true`}),` to start a section. The heading draws its label, value and change without a bar, and the bars of the rows after it, up to the next heading, scale against the largest of them:`]}),`
`,(0,R.jsx)(a,{of:p}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChart
	data={[
		{ id: 'ai', label: 'AI', currentValue: 1252, heading: true },
		{ id: 'ai-search', label: 'AI search', currentValue: 1100 },
		{ id: 'other', label: 'Other', currentValue: 34700, heading: true },
		{ id: 'identified', label: 'Identified bots', currentValue: 22700 },
	]}
	withOverlayLabel={true}
/>`}),`
`,(0,R.jsx)(t.h3,{id:`advanced-overlay-styling`,children:`Advanced Overlay Styling`}),`
`,(0,R.jsx)(t.p,{children:`Combine overlay labels with custom styling, transparent colors and clamped negative bars. The Email row is negative, so it draws an empty bar under its label:`}),`
`,(0,R.jsx)(a,{of:F}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChart
	data={richLabelData}
	withComparison={true}
	withOverlayLabel={true}
	negativeBars="clamp"
	primaryColor="rgba(56, 88, 233, 0.08)" // Semi-transparent
	style={{
		'--a8c-charts-border-radius-leaderboard-bar': '4px',
	}}
/>`}),`
`,(0,R.jsx)(t.h3,{id:`css-custom-properties`,children:`CSS Custom Properties`}),`
`,(0,R.jsx)(t.p,{children:`The component supports CSS custom properties for advanced styling:`}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChart
	data={data}
	style={{
		'--a8c-charts-border-radius-leaderboard-bar': '8px',
	}}
	className="myCustomChart"
/>`}),`
`,(0,R.jsx)(s,{language:`css`,code:`.myCustomChart {
	--a8c-charts-border-radius-leaderboard-bar: 8px;
}`}),`
`,(0,R.jsx)(t.h2,{id:`theming-integration`,children:`Theming Integration`}),`
`,(0,R.jsx)(t.p,{children:`Leaderboard Charts integrate seamlessly with the chart theming system. The default theme has neutral styling, and is automatically applied to all charts unless a custom theme is provided.`}),`
`,(0,R.jsxs)(t.p,{children:[(0,R.jsx)(t.strong,{children:`Series colors come from the palette custom properties, not the theme object.`}),` Set as many of the five slots as you need; an unset slot is skipped, and charts generates accessible colors beyond whatever you set:`]}),`
`,(0,R.jsx)(s,{language:`css`,code:`.a8c-charts-scope {
	--a8c-charts-color-series-1: #FF6B6B;
}`}),`
`,(0,R.jsxs)(t.p,{children:[`Every other color works the same way — declare its catalog role. The closest declaration inside the provider tree wins, so scope the rule to one dashboard, or to `,(0,R.jsx)(t.code,{children:`.a8c-charts-scope`}),` to move every chart on the page:`]}),`
`,(0,R.jsx)(s,{language:`css`,code:`.my-dashboard {
	--a8c-charts-color-background: #f5f5f5;
	/* The trend arrows on each row: */
	--a8c-charts-color-trend-up: #008030;
	--a8c-charts-color-trend-down: #cc1818;
}`}),`
`,(0,R.jsx)(t.h2,{id:`responsive-behavior`,children:`Responsive Behavior`}),`
`,(0,R.jsxs)(t.p,{children:[`By default, leaderboard charts `,(0,R.jsx)(t.strong,{children:`fill their parent container's dimensions`}),`. The parent must have an explicit height, or the chart must receive an `,(0,R.jsx)(t.code,{children:`aspectRatio`}),`:`]}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`// Fill parent container (default) - parent needs explicit height
	<div style={{ width: '100%', height: '320px' }}>
		<LeaderboardChart data={ data } showLegend={ true } />
	</div>

	// Use aspect ratio - height from width, contained if the parent is shorter
	<div style={{ width: '100%' }}>
		<LeaderboardChart data={ data } aspectRatio={ 0.4 } showLegend={ true } />
	</div>

	// Fixed dimensions
	<LeaderboardChart
		data={ data }
		width={ 300 }
		height={ 400 }
		showLegend={ true }
	/>`}),`
`,(0,R.jsxs)(t.p,{children:[`By default, when content is taller than the available area, the content region scrolls and the legend remains visible without overlap. Set `,(0,R.jsx)(t.code,{children:`fitRows`}),` inside a height-constrained container to hide rows that do not fit instead. The example below uses `,(0,R.jsx)(t.code,{children:`LeaderboardChartUnresponsive`}),` because refits are debounced with the parent resize on the responsive export, which lags a live drag:`]}),`
`,(0,R.jsx)(a,{of:C}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`import { LeaderboardChartUnresponsive } from '@automattic/charts';

<div style={{ height: '180px' }}>
	<LeaderboardChartUnresponsive data={ data } fitRows />
</div>`}),`
`,(0,R.jsx)(t.p,{children:`Hidden rows also leave the tab order and the accessibility tree, so keyboard focus only ever lands on a fully visible row — tab through the example below to verify:`}),`
`,(0,R.jsx)(a,{of:j}),`
`,(0,R.jsxs)(t.p,{children:[`To keep the hidden rows' figures on screen, pass `,(0,R.jsx)(t.code,{children:`getOverflowEntry`}),`. The chart hands it the entries it hid and draws the entry it returns in their place, against the scale the other rows set. An entry marked `,(0,R.jsx)(t.code,{children:`pinned: 'end'`}),` stays last, after the overflow row. When keeping the pinned entries would leave no other row in view, they fold into the overflow row too, among the entries handed to `,(0,R.jsx)(t.code,{children:`getOverflowEntry`}),`, and other rows take the room they leave. When a single entry is hidden, return it as it is to keep its own label. The chart decides how many rows show, so the caller only describes the overflow row:`]}),`
`,(0,R.jsx)(a,{of:v}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChartUnresponsive
	data={ [ ...companies, { id: 'unattributed', label: 'Unattributed', currentValue: 130, pinned: 'end' } ] }
	fitRows
	getOverflowEntry={ hidden => ( {
		id: 'other',
		label: 'Other companies',
		currentValue: hidden.reduce( ( sum, entry ) => sum + entry.currentValue, 0 ),
	} ) }
/>`}),`
`,(0,R.jsxs)(t.p,{children:[`For more details on responsive behavior, see the `,(0,R.jsx)(t.a,{href:`./?path=/docs/js-packages-charts-library-introduction--docs#responsive-design`,children:`Responsive Design section`}),` in the introduction.`]}),`
`,(0,R.jsx)(t.h2,{id:`animation`,children:`Animation`}),`
`,(0,R.jsx)(t.p,{children:`The Leaderboard Chart component supports an optional entry animation that creates a smooth reveal effect when the chart first renders:`}),`
`,(0,R.jsx)(a,{of:T}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`<LeaderboardChart
	data={ data }
	animation={ true }
/>`}),`
`,(0,R.jsx)(t.h3,{id:`animation-behavior`,children:`Animation Behavior`}),`
`,(0,R.jsxs)(t.ul,{children:[`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:`Opt-in`}),`: Animation is disabled by default and must be explicitly enabled with the `,(0,R.jsx)(t.code,{children:`animation`}),` prop`]}),`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:`Accessibility`}),`: Automatically respects the user's `,(0,R.jsx)(t.code,{children:`prefers-reduced-motion`}),` system setting - animation will not play for users who prefer reduced motion`]}),`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:`Effect`}),`: Creates a stretching effect where bars grow from left to right, revealing the leaderboard data progressively`]}),`
`,(0,R.jsxs)(t.li,{children:[(0,R.jsx)(t.strong,{children:`Duration`}),`: 1000ms (1 second) with ease-out timing`]}),`
`]}),`
`,(0,R.jsxs)(t.p,{children:[(0,R.jsx)(t.strong,{children:`Note`}),`: The animation plays once when the chart initially renders and does not repeat.`]}),`
`,(0,R.jsx)(t.h2,{id:`advanced-usage`,children:`Advanced Usage`}),`
`,(0,R.jsx)(t.h3,{id:`e-commerce-sales-channels`,children:`E-commerce Sales Channels`}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`
const salesData = [
	{ id: 'organic', label: 'Organic Search', currentValue: 45000, previousValue: 38000 },
	{ id: 'paid', label: 'Paid Advertising', currentValue: 32000, previousValue: 35000 },
	{ id: 'social', label: 'Social Media', currentValue: 18000, previousValue: 15000 },
	{ id: 'email', label: 'Email Marketing', currentValue: 12000, previousValue: 11000 },
];

<LeaderboardChart data={salesData} withComparison={true} />
`}),`
`,(0,R.jsx)(t.h3,{id:`traffic-sources`,children:`Traffic Sources`}),`
`,(0,R.jsx)(s,{language:`tsx`,code:`
const trafficData = [
	{ id: 'direct', label: 'Direct', currentValue: 15420, previousValue: 13200 },
	{ id: 'search', label: 'Search Engines', currentValue: 12350, previousValue: 11800 },
	{ id: 'social', label: 'Social Networks', currentValue: 8760, previousValue: 9200 },
];

<LeaderboardChart data={trafficData} withComparison={true} />
`}),`
`,(0,R.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,R.jsx)(t.h3,{id:`keyboard-navigation`,children:`Keyboard Navigation`}),`
`,(0,R.jsxs)(t.ul,{children:[`
`,(0,R.jsxs)(t.li,{children:[`Interactive legends are keyboard accessible when `,(0,R.jsx)(t.code,{children:`legend.interactive`}),` is enabled.`]}),`
`,(0,R.jsx)(t.li,{children:`Legend items can be toggled via keyboard using standard button interaction.`}),`
`,(0,R.jsxs)(t.li,{children:[`Rows with `,(0,R.jsx)(t.code,{children:`onClick`}),` render as native `,(0,R.jsx)(t.code,{children:`<button>`}),` elements and are activatable with Enter or Space.`]}),`
`,(0,R.jsxs)(t.li,{children:[`An interactive row's accessible name comes from its content (label + value); set the entry's `,(0,R.jsx)(t.code,{children:`ariaLabel`}),` to override it for image-only labels.`]}),`
`,(0,R.jsxs)(t.li,{children:[`A row with `,(0,R.jsx)(t.code,{children:`hasInteractiveLabel`}),` takes its name only from the required `,(0,R.jsx)(t.code,{children:`ariaLabel`}),`, and its label's links come before the row button in tab order.`]}),`
`]}),`
`,(0,R.jsx)(t.h3,{id:`screen-reader-support`,children:`Screen Reader Support`}),`
`,(0,R.jsxs)(t.ul,{children:[`
`,(0,R.jsxs)(t.li,{children:[`Set `,(0,R.jsx)(t.code,{children:`ariaLabel`}),` to name the chart. See `,(0,R.jsx)(t.a,{href:`./?path=/docs/js-packages-charts-library-introduction--docs#accessible-names`,children:`Accessible names`}),`.`]}),`
`,(0,R.jsx)(t.li,{children:`Uses semantic text content for labels and values.`}),`
`,(0,R.jsx)(t.li,{children:`Legend items expose visible labels and state when interactive.`}),`
`,(0,R.jsx)(t.li,{children:`Value and delta text supplement color-based feedback.`}),`
`]}),`
`,(0,R.jsx)(t.h3,{id:`focus-management`,children:`Focus Management`}),`
`,(0,R.jsxs)(t.ul,{children:[`
`,(0,R.jsx)(t.li,{children:`Interactive legend items use standard focus behavior and visible focus indicators from the shared legend component.`}),`
`,(0,R.jsxs)(t.li,{children:[`By default, the chart content area scrolls in constrained layouts, keeping focused legend controls visible and non-overlapping. With `,(0,R.jsx)(t.code,{children:`fitRows`}),`, rows that do not fit are removed from the focus order and accessibility tree.`]}),`
`]})]})}function L(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,R.jsx)(t,{...e,children:(0,R.jsx)(I,{...e})}):I(e)}var R;function z(){return(z=e((()=>{R=t(),r(),i(),d()})))()}z();export{L as default};