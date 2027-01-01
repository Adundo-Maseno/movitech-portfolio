<script lang="ts">
	import { onDestroy } from 'svelte';
	import { Calculator, Target, ArrowUpRight, CheckCircle2 } from 'lucide-svelte';
	import { calculateDataRoi, scoreRfpOpportunity } from '$lib/validation';

	interface Props {
		initialTab?: 'roi' | 'rfp';
		onAttachEstimate?: (summary: string, payload: Record<string, unknown>) => void;
	}

	let { initialTab = 'roi', onAttachEstimate }: Props = $props();

	let activeTab = $state<'roi' | 'rfp'>('roi');
	$effect(() => {
		activeTab = initialTab;
	});

	let currency = $state<'USD' | 'KES'>('USD');
	const KES_RATE = 129;

	// Model 1: Data Cleaning & Automation ROI
	let recordBatchesPerMonth = $state(800);
	let hoursPerWeekManual = $state(12);
	let staffCount = $state(3);
	let hourlyRateUsd = $state(22);

	let roi = $derived(
		calculateDataRoi({
			recordBatchesPerMonth,
			hoursPerWeekManual,
			staffCount,
			hourlyRateUsd
		})
	);

	// Model 2: Grounded AI RFP Readiness Scorer (RFP-Hunter)
	let portal = $state<'AfDB' | 'IFAD' | 'AGRA' | 'ReliefWeb'>('AfDB');
	let sectorMatch = $state(5);
	let regionalPresence = $state(4);
	let complianceReady = $state(4);
	let daysToDeadline = $state(18);

	let rfp = $derived(
		scoreRfpOpportunity({
			portal,
			sectorMatch,
			regionalPresence,
			complianceReady,
			daysToDeadline
		})
	);

	let attached = $state(false);
	let statusAnnouncement = $state('');
	let resetTimer: ReturnType<typeof setTimeout> | null = null;

	onDestroy(() => {
		if (resetTimer) clearTimeout(resetTimer);
	});

	function pct(val: number, min: number, max: number): string {
		return `${Math.round(((val - min) / (max - min)) * 100)}%`;
	}

	function formatMoney(usd: number): string {
		if (currency === 'KES') {
			return `KES ${Math.round(usd * KES_RATE).toLocaleString()}`;
		}
		return `$${usd.toLocaleString()}`;
	}

	function handleTabKeydown(event: KeyboardEvent) {
		if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
			event.preventDefault();
			activeTab = activeTab === 'roi' ? 'rfp' : 'roi';
			const nextId = activeTab === 'roi' ? 'tab-roi' : 'tab-rfp';
			document.getElementById(nextId)?.focus();
		} else if (event.key === 'Home') {
			event.preventDefault();
			activeTab = 'roi';
			document.getElementById('tab-roi')?.focus();
		} else if (event.key === 'End') {
			event.preventDefault();
			activeTab = 'rfp';
			document.getElementById('tab-rfp')?.focus();
		}
	}

	function handleAttach() {
		attached = true;
		if (resetTimer) clearTimeout(resetTimer);
		if (activeTab === 'roi') {
			const summary = `Data Automation Estimate: ${recordBatchesPerMonth} monthly batches, ${staffCount} staff spending ${hoursPerWeekManual}h/wk -> projected ${roi.reductionPercent}% reduction (${roi.annualSavedHours.toLocaleString()} hrs / ${formatMoney(roi.annualValueUsd)} saved per year).`;
			statusAnnouncement = 'Data cleaning estimate attached to the inquiry form below.';
			onAttachEstimate?.(summary, {
				tool: 'data-roi',
				currency,
				input: { recordBatchesPerMonth, hoursPerWeekManual, staffCount, hourlyRateUsd },
				output: roi
			});
		} else {
			const summary = `RFP Readiness Evaluation (${portal}): Score ${rfp.totalScore}/100 (${rfp.verdict}) with ${daysToDeadline} days to deadline. Interested in a grounded AI RFP triage setup.`;
			statusAnnouncement = `${portal} RFP evaluation attached to the inquiry form below.`;
			onAttachEstimate?.(summary, {
				tool: 'rfp-scorer',
				input: { portal, sectorMatch, regionalPresence, complianceReady, daysToDeadline },
				output: rfp
			});
		}
		resetTimer = setTimeout(() => {
			attached = false;
		}, 5000);
	}
</script>

<div class="workbench" data-ui>
	<div class="workbench-bar">
		<div
			class="workbench-tabs"
			role="tablist"
			tabindex="-1"
			aria-label="Interactive MoviTech systems workbench"
			onkeydown={handleTabKeydown}
		>
			<button
				id="tab-roi"
				type="button"
				role="tab"
				aria-selected={activeTab === 'roi'}
				aria-controls="panel-roi"
				tabindex={activeTab === 'roi' ? 0 : -1}
				class={activeTab === 'roi' ? 'active' : ''}
				onclick={() => (activeTab = 'roi')}
			>
				<Calculator size={16} aria-hidden="true" />
				<span>Data Cleaning ROI</span>
			</button>
			<button
				id="tab-rfp"
				type="button"
				role="tab"
				aria-selected={activeTab === 'rfp'}
				aria-controls="panel-rfp"
				tabindex={activeTab === 'rfp' ? 0 : -1}
				class={activeTab === 'rfp' ? 'active' : ''}
				onclick={() => (activeTab = 'rfp')}
			>
				<Target size={16} aria-hidden="true" />
				<span>Grounded RFP Scorer</span>
			</button>
		</div>

		{#if activeTab === 'roi'}
			<div class="currency-toggle" role="group" aria-label="Display currency">
				<button
					type="button"
					aria-pressed={currency === 'USD'}
					class={currency === 'USD' ? 'curr-btn active' : 'curr-btn'}
					onclick={() => (currency = 'USD')}
				>
					USD
				</button>
				<button
					type="button"
					aria-pressed={currency === 'KES'}
					class={currency === 'KES' ? 'curr-btn active' : 'curr-btn'}
					onclick={() => (currency = 'KES')}
				>
					KES
				</button>
			</div>
		{:else}
			<span class="workbench-note mono">33 feeds supported</span>
		{/if}
	</div>

	{#if activeTab === 'roi'}
		<div id="panel-roi" role="tabpanel" aria-labelledby="tab-roi" tabindex="0" class="workbench-body">
			<div class="controls-col">
				<h3 class="sr-only">Data Cleaning ROI parameters</h3>
				<p class="tool-intro">
					Calibrated on the Homa Bay County Python UIC Validator, which reduced spreadsheet reconciliation time by 65% across 800+ schools.
				</p>

				<div class="field">
					<div class="field-head">
						<label for="wb-batches">Schools, branches, or sheets per month</label>
						<output for="wb-batches" class="mono">{recordBatchesPerMonth.toLocaleString()}</output>
					</div>
					<input
						id="wb-batches"
						name="recordBatchesPerMonth"
						type="range"
						min="10"
						max="1500"
						step="10"
						aria-valuetext={`${recordBatchesPerMonth} per month`}
						style={`--pct: ${pct(recordBatchesPerMonth, 10, 1500)}`}
						bind:value={recordBatchesPerMonth}
					/>
				</div>

				<div class="field">
					<div class="field-head">
						<label for="wb-hours">Manual cleaning hours per person per week</label>
						<output for="wb-hours" class="mono">{hoursPerWeekManual} hrs</output>
					</div>
					<input
						id="wb-hours"
						name="hoursPerWeekManual"
						type="range"
						min="2"
						max="35"
						step="1"
						aria-valuetext={`${hoursPerWeekManual} hours per week`}
						style={`--pct: ${pct(hoursPerWeekManual, 2, 35)}`}
						bind:value={hoursPerWeekManual}
					/>
				</div>

				<div class="field">
					<div class="field-head">
						<label for="wb-staff">Officers or analysts reconciling data</label>
						<output for="wb-staff" class="mono">{staffCount}</output>
					</div>
					<input
						id="wb-staff"
						name="staffCount"
						type="range"
						min="1"
						max="20"
						step="1"
						aria-valuetext={`${staffCount} staff`}
						style={`--pct: ${pct(staffCount, 1, 20)}`}
						bind:value={staffCount}
					/>
				</div>

				<div class="field">
					<div class="field-head">
						<label for="wb-rate">Loaded hourly cost ({currency})</label>
						<output for="wb-rate" class="mono">{formatMoney(hourlyRateUsd)}/hr</output>
					</div>
					<input
						id="wb-rate"
						name="hourlyRateUsd"
						type="range"
						min="8"
						max="100"
						step="2"
						aria-valuetext={`${formatMoney(hourlyRateUsd)} per hour`}
						style={`--pct: ${pct(hourlyRateUsd, 8, 100)}`}
						bind:value={hourlyRateUsd}
					/>
				</div>
			</div>

			<div class="output-col">
				<div class="output-grid">
					<div class="metric-cell">
						<span class="metric-label">Projected time reduction</span>
						<span class="metric-value mono">{roi.reductionPercent}%</span>
					</div>
					<div class="metric-cell">
						<span class="metric-label">Hours recovered per year</span>
						<span class="metric-value mono">{roi.annualSavedHours.toLocaleString()} hrs</span>
					</div>
					<div class="metric-cell">
						<span class="metric-label">Annual capacity value</span>
						<span class="metric-value mono">{formatMoney(roi.annualValueUsd)}</span>
					</div>
					<div class="metric-cell">
						<span class="metric-label">Estimated payback</span>
						<span class="metric-value mono">{roi.paybackWeeks} {roi.paybackWeeks === 1 ? 'week' : 'weeks'}</span>
					</div>
				</div>

				<div class="output-footer">
					<p class="output-caption">
						Baseline: {roi.annualManualHours.toLocaleString()} manual hours/year across {staffCount} staff.
					</p>
					{#if onAttachEstimate}
						<button type="button" class="btn-primary" onclick={handleAttach}>
							{#if attached}
								<CheckCircle2 size={16} aria-hidden="true" />
								<span>Added to inquiry</span>
							{:else}
								<span>Attach estimate to inquiry</span>
								<ArrowUpRight size={16} aria-hidden="true" />
							{/if}
						</button>
					{:else}
						<a href="/#contact" class="btn-primary">
							<span>Discuss this workflow</span>
							<ArrowUpRight size={16} aria-hidden="true" />
						</a>
					{/if}
				</div>
			</div>
		</div>
	{:else}
		<div id="panel-rfp" role="tabpanel" aria-labelledby="tab-rfp" tabindex="0" class="workbench-body">
			<div class="controls-col">
				<h3 class="sr-only">Grounded RFP Scorer parameters</h3>
				<p class="tool-intro">
					Modeled on RFP Hunter v6 at Agri-Experience Ltd, scoring live donor tenders against explicit eligibility rubrics and source URLs.
				</p>

				<fieldset class="portal-fieldset">
					<legend class="field-legend">Funding portal</legend>
					<div class="portal-group">
						{#each ['AfDB', 'IFAD', 'AGRA', 'ReliefWeb'] as const as p}
							<button
								type="button"
								aria-pressed={portal === p}
								class={portal === p ? 'portal-btn selected' : 'portal-btn'}
								onclick={() => (portal = p)}
							>
								{p}
							</button>
						{/each}
					</div>
				</fieldset>

				<div class="field">
					<div class="field-head">
						<label for="wb-sector">Technical sector alignment</label>
						<output for="wb-sector" class="mono">{sectorMatch} / 5</output>
					</div>
					<input
						id="wb-sector"
						name="sectorMatch"
						type="range"
						min="1"
						max="5"
						step="1"
						aria-valuetext={`${sectorMatch} out of 5`}
						style={`--pct: ${pct(sectorMatch, 1, 5)}`}
						bind:value={sectorMatch}
					/>
				</div>

				<div class="field">
					<div class="field-head">
						<label for="wb-region">Regional and field presence</label>
						<output for="wb-region" class="mono">{regionalPresence} / 5</output>
					</div>
					<input
						id="wb-region"
						name="regionalPresence"
						type="range"
						min="1"
						max="5"
						step="1"
						aria-valuetext={`${regionalPresence} out of 5`}
						style={`--pct: ${pct(regionalPresence, 1, 5)}`}
						bind:value={regionalPresence}
					/>
				</div>

				<div class="field">
					<div class="field-head">
						<label for="wb-compliance">Compliance and audit readiness</label>
						<output for="wb-compliance" class="mono">{complianceReady} / 5</output>
					</div>
					<input
						id="wb-compliance"
						name="complianceReady"
						type="range"
						min="1"
						max="5"
						step="1"
						aria-valuetext={`${complianceReady} out of 5`}
						style={`--pct: ${pct(complianceReady, 1, 5)}`}
						bind:value={complianceReady}
					/>
				</div>

				<div class="field">
					<div class="field-head">
						<label for="wb-days">Days until submission deadline</label>
						<output for="wb-days" class="mono">{daysToDeadline} days</output>
					</div>
					<input
						id="wb-days"
						name="daysToDeadline"
						type="range"
						min="3"
						max="45"
						step="1"
						aria-valuetext={`${daysToDeadline} days`}
						style={`--pct: ${pct(daysToDeadline, 3, 45)}`}
						bind:value={daysToDeadline}
					/>
				</div>
			</div>

			<div class="output-col">
				<div class="score-headline">
					<div>
						<span class="metric-label">Grounded fit score ({portal})</span>
						<div class="big-score mono">{rfp.totalScore}<span>/100</span></div>
					</div>
					<span class="verdict" data-verdict={rfp.verdict}>{rfp.verdict}</span>
				</div>

				<table class="score-table">
					<caption class="sr-only">Weighted RFP eligibility breakdown for {portal}</caption>
					<thead>
						<tr>
							<th scope="col">Criterion</th>
							<th scope="col" class="num">Points</th>
							<th scope="col" class="num">Max</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<th scope="row">Technical sector fit</th>
							<td class="num mono">{rfp.breakdown.sector}</td>
							<td class="num mono">35</td>
						</tr>
						<tr>
							<th scope="row">Regional delivery footprint</th>
							<td class="num mono">{rfp.breakdown.region}</td>
							<td class="num mono">25</td>
						</tr>
						<tr>
							<th scope="row">Compliance & tax documentation</th>
							<td class="num mono">{rfp.breakdown.compliance}</td>
							<td class="num mono">25</td>
						</tr>
						<tr>
							<th scope="row">Submission timeline buffer</th>
							<td class="num mono">{rfp.breakdown.timeline}</td>
							<td class="num mono">15</td>
						</tr>
					</tbody>
				</table>

				<div class="output-footer">
					<p class="output-caption">
						Every score traces back to explicit bid eligibility criteria.
					</p>
					{#if onAttachEstimate}
						<button type="button" class="btn-primary" onclick={handleAttach}>
							{#if attached}
								<CheckCircle2 size={16} aria-hidden="true" />
								<span>Added to inquiry</span>
							{:else}
								<span>Attach estimate to inquiry</span>
								<ArrowUpRight size={16} aria-hidden="true" />
							{/if}
						</button>
					{:else}
						<a href="/#contact" class="btn-primary">
							<span>Discuss an RFP pipeline</span>
							<ArrowUpRight size={16} aria-hidden="true" />
						</a>
					{/if}
				</div>
			</div>
		</div>
	{/if}

	<p class="sr-only" role="status" aria-live="polite">{statusAnnouncement}</p>
</div>

<style>
	.workbench {
		background: var(--ui-surface);
		color: var(--ink);
		border: 1px solid var(--ui-border);
	}

	.workbench-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.75rem 1.25rem;
		background: var(--surface);
		border-bottom: 1px solid var(--ui-border);
	}

	.workbench-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.workbench-tabs button {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.55rem 1rem;
		min-height: 44px;
		background: transparent;
		border: none;
		color: var(--muted);
		font-size: var(--step-small);
		font-weight: 500;
		cursor: pointer;
		transition: background-color 160ms ease, color 160ms ease;
	}

	.workbench-tabs button:hover {
		color: var(--ink);
		background: var(--ui-ground);
	}

	.workbench-tabs button.active {
		background: var(--ui-surface);
		color: var(--ink);
	}

	.currency-toggle {
		display: inline-flex;
		background: var(--ui-ground);
		padding: 2px;
	}

	.curr-btn {
		min-height: 36px;
		padding: 0 0.75rem;
		border: none;
		background: transparent;
		font-family: var(--font-mono);
		font-size: 0.8rem;
		font-weight: 500;
		color: var(--muted);
		cursor: pointer;
	}

	.curr-btn.active {
		background: var(--ink);
		color: var(--ui-surface);
	}

	.workbench-note {
		font-size: 0.82rem;
		color: var(--muted);
	}

	.workbench-body {
		display: grid;
		grid-template-columns: 1.05fr 1fr;
	}

	.workbench-body:focus {
		outline: none;
	}

	.controls-col {
		padding: 1.75rem;
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		border-right: 1px solid var(--ui-border);
	}

	.output-col {
		padding: 1.75rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.5rem;
		background: var(--ui-ground);
	}

	.tool-intro {
		font-size: var(--step-small);
		color: var(--muted);
		line-height: 1.55;
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.field-head {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.75rem;
		font-size: var(--step-small);
		color: var(--ink);
	}

	.field-head output {
		font-weight: 500;
		color: var(--ink);
	}

	/* Calibrated 44px touch-target slider with active track fill */
	.field input[type='range'] {
		-webkit-appearance: none;
		appearance: none;
		width: 100%;
		min-height: 44px;
		background: transparent;
		cursor: pointer;
		margin: 0;
	}

	.field input[type='range']::-webkit-slider-runnable-track {
		height: 6px;
		background: linear-gradient(
			to right,
			var(--accent) 0%,
			var(--accent) var(--pct, 50%),
			#8c968f var(--pct, 50%),
			#8c968f 100%
		);
	}

	.field input[type='range']::-webkit-slider-thumb {
		-webkit-appearance: none;
		appearance: none;
		width: 20px;
		height: 20px;
		margin-top: -7px;
		background: var(--ink);
		border: 2px solid var(--ui-surface);
		border-radius: var(--radius);
		cursor: pointer;
		transition: background-color 140ms ease, transform 140ms ease;
	}

	.field input[type='range']::-webkit-slider-thumb:hover {
		background: var(--accent);
		transform: scale(1.08);
	}

	.field input[type='range']::-moz-range-track {
		height: 6px;
		background: #8c968f;
	}

	.field input[type='range']::-moz-range-progress {
		height: 6px;
		background: var(--accent);
	}

	.field input[type='range']::-moz-range-thumb {
		width: 20px;
		height: 20px;
		border-radius: var(--radius);
		background: var(--ink);
		border: 2px solid var(--ui-surface);
		cursor: pointer;
	}

	.portal-fieldset {
		border: none;
		padding: 0;
		margin: 0;
	}

	.field-legend {
		font-size: var(--step-small);
		color: var(--ink);
		margin-bottom: 0.5rem;
		padding: 0;
	}

	.portal-group {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 0.4rem;
	}

	.portal-btn {
		min-height: 44px;
		border: 1px solid var(--ui-border);
		background: var(--ui-surface);
		color: var(--ink);
		font-size: var(--step-small);
		font-weight: 500;
		cursor: pointer;
		transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease;
	}

	.portal-btn.selected {
		background: var(--accent);
		color: var(--accent-ink);
		border-color: var(--accent);
	}

	.output-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 0.6rem;
	}

	.metric-cell {
		background: var(--ui-surface);
		border: 1px solid var(--ui-border);
		padding: 1.2rem;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.metric-label {
		font-size: var(--step-small);
		color: var(--muted);
	}

	.metric-value {
		font-size: clamp(1.35rem, 2.2vw, 1.85rem);
		font-weight: 600;
		color: var(--ink);
		line-height: 1.1;
	}

	.score-headline {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		padding-bottom: 1rem;
		border-bottom: 1px solid var(--ui-border);
	}

	.big-score {
		font-size: clamp(2rem, 3vw, 2.75rem);
		font-weight: 600;
		line-height: 1;
		color: var(--ink);
	}

	.big-score span {
		font-size: var(--step-body);
		color: var(--muted);
	}

	.verdict {
		padding: 0.35rem 0.8rem;
		font-size: var(--step-small);
		font-weight: 500;
		background: var(--accent-tint-100);
		color: var(--ink);
	}

	.verdict[data-verdict='Low Fit'] {
		background: var(--danger-tint);
		color: var(--danger);
	}

	.score-table {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--step-small);
	}

	.score-table th,
	.score-table td {
		text-align: left;
		padding: 0.65rem 0.25rem;
		border-bottom: 1px solid var(--ui-border);
	}

	.score-table thead th {
		color: var(--muted);
		font-weight: 500;
	}

	.score-table tbody th {
		font-weight: 400;
		color: var(--ink);
	}

	.score-table .num {
		text-align: right;
	}

	.output-footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.output-caption {
		font-size: var(--step-small);
		color: var(--muted);
	}

	@media (max-width: 860px) {
		.workbench-body {
			grid-template-columns: 1fr;
		}
		.controls-col {
			border-right: none;
			border-bottom: 1px solid var(--ui-border);
			padding: 1.25rem;
		}
		.output-col {
			padding: 1.25rem;
		}
		.portal-group {
			grid-template-columns: repeat(2, 1fr);
		}
	}
</style>
