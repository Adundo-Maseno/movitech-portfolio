<script lang="ts">
	import { Calculator, Target, ArrowUpRight, CheckCircle2 } from 'lucide-svelte';
	import { calculateDataRoi, scoreRfpOpportunity } from '$lib/validation';

	interface Props {
		onAttachEstimate?: (summary: string, payload: Record<string, unknown>) => void;
	}

	let { onAttachEstimate }: Props = $props();

	let activeTab = $state<'roi' | 'rfp'>('roi');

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

	function handleAttach() {
		attached = true;
		if (activeTab === 'roi') {
			const summary = `Data Automation Estimate: ${recordBatchesPerMonth} monthly batches, ${staffCount} staff spending ${hoursPerWeekManual}h/wk → projected ${roi.reductionPercent}% reduction (${roi.annualSavedHours.toLocaleString()} hrs / $${roi.annualValueUsd.toLocaleString()} saved per year).`;
			onAttachEstimate?.(summary, {
				tool: 'data-roi',
				input: { recordBatchesPerMonth, hoursPerWeekManual, staffCount, hourlyRateUsd },
				output: roi
			});
		} else {
			const summary = `RFP Readiness Evaluation (${portal}): Score ${rfp.totalScore}/100 (${rfp.verdict}) with ${daysToDeadline} days to deadline. Interested in a grounded AI RFP triage setup.`;
			onAttachEstimate?.(summary, {
				tool: 'rfp-scorer',
				input: { portal, sectorMatch, regionalPresence, complianceReady, daysToDeadline },
				output: rfp
			});
		}
		setTimeout(() => (attached = false), 3500);
	}
</script>

<div class="workbench" data-ui>
	<div class="workbench-bar">
		<div class="workbench-tabs" role="tablist" aria-label="Interactive MoviTech systems workbench">
			<button
				type="button"
				role="tab"
				aria-selected={activeTab === 'roi'}
				class={activeTab === 'roi' ? 'active' : ''}
				onclick={() => (activeTab = 'roi')}
			>
				<Calculator size={16} aria-hidden="true" />
				<span>Data Cleaning ROI</span>
			</button>
			<button
				type="button"
				role="tab"
				aria-selected={activeTab === 'rfp'}
				class={activeTab === 'rfp' ? 'active' : ''}
				onclick={() => (activeTab = 'rfp')}
			>
				<Target size={16} aria-hidden="true" />
				<span>Grounded RFP Scorer</span>
			</button>
		</div>
		<span class="workbench-note">Interactive operational model</span>
	</div>

	{#if activeTab === 'roi'}
		<div class="workbench-body">
			<div class="controls-col">
				<p class="tool-intro">
					Calibrated on the Homa Bay County Python UIC Validator, which cut spreadsheet reconciliation time by 65% across 800+ schools.
				</p>

				<label class="field">
					<span class="field-head">
						<span>Schools, branches, or sheets per month</span>
						<strong class="tabular">{recordBatchesPerMonth.toLocaleString()}</strong>
					</span>
					<input type="range" min="10" max="1500" step="10" bind:value={recordBatchesPerMonth} />
				</label>

				<label class="field">
					<span class="field-head">
						<span>Manual cleaning hours per person / week</span>
						<strong class="tabular">{hoursPerWeekManual} hrs</strong>
					</span>
					<input type="range" min="2" max="35" step="1" bind:value={hoursPerWeekManual} />
				</label>

				<label class="field">
					<span class="field-head">
						<span>Officers or analysts reconciling data</span>
						<strong class="tabular">{staffCount}</strong>
					</span>
					<input type="range" min="1" max="20" step="1" bind:value={staffCount} />
				</label>

				<label class="field">
					<span class="field-head">
						<span>Loaded hourly cost (USD)</span>
						<strong class="tabular">${hourlyRateUsd}/hr</strong>
					</span>
					<input type="range" min="8" max="100" step="2" bind:value={hourlyRateUsd} />
				</label>
			</div>

			<div class="output-col">
				<div class="output-grid">
					<div class="metric-cell">
						<span class="metric-label">Projected time reduction</span>
						<span class="metric-value tabular">{roi.reductionPercent}%</span>
					</div>
					<div class="metric-cell">
						<span class="metric-label">Hours recovered / year</span>
						<span class="metric-value tabular">{roi.annualSavedHours.toLocaleString()} hrs</span>
					</div>
					<div class="metric-cell">
						<span class="metric-label">Annual capacity value</span>
						<span class="metric-value tabular">${roi.annualValueUsd.toLocaleString()}</span>
					</div>
					<div class="metric-cell">
						<span class="metric-label">Estimated payback</span>
						<span class="metric-value tabular">{roi.paybackWeeks} {roi.paybackWeeks === 1 ? 'week' : 'weeks'}</span>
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
								<span>Added to inquiry below</span>
							{:else}
								<span>Attach to inquiry</span>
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
		<div class="workbench-body">
			<div class="controls-col">
				<p class="tool-intro">
					Modeled on RFP Hunter at Agri-Experience Ltd, which scores live agricultural and development tenders across AfDB, IFAD, AGRA, and ReliefWeb.
				</p>

				<div class="field">
					<span class="field-head"><span>Funding portal</span></span>
					<div class="portal-group">
						{#each ['AfDB', 'IFAD', 'AGRA', 'ReliefWeb'] as const as p}
							<button
								type="button"
								class={portal === p ? 'portal-btn selected' : 'portal-btn'}
								onclick={() => (portal = p)}
							>
								{p}
							</button>
						{/each}
					</div>
				</div>

				<label class="field">
					<span class="field-head">
						<span>Technical sector alignment</span>
						<strong class="tabular">{sectorMatch} / 5</strong>
					</span>
					<input type="range" min="1" max="5" step="1" bind:value={sectorMatch} />
				</label>

				<label class="field">
					<span class="field-head">
						<span>Regional & field presence</span>
						<strong class="tabular">{regionalPresence} / 5</strong>
					</span>
					<input type="range" min="1" max="5" step="1" bind:value={regionalPresence} />
				</label>

				<label class="field">
					<span class="field-head">
						<span>Compliance & audit readiness</span>
						<strong class="tabular">{complianceReady} / 5</strong>
					</span>
					<input type="range" min="1" max="5" step="1" bind:value={complianceReady} />
				</label>

				<label class="field">
					<span class="field-head">
						<span>Days until submission deadline</span>
						<strong class="tabular">{daysToDeadline} days</strong>
					</span>
					<input type="range" min="3" max="45" step="1" bind:value={daysToDeadline} />
				</label>
			</div>

			<div class="output-col">
				<div class="score-headline">
					<div>
						<span class="metric-label">Grounded fit score ({portal})</span>
						<div class="big-score tabular">{rfp.totalScore}<span>/100</span></div>
					</div>
					<span class="verdict" data-verdict={rfp.verdict}>{rfp.verdict}</span>
				</div>

				<table class="score-table">
					<thead>
						<tr>
							<th>Criterion</th>
							<th class="num">Points</th>
							<th class="num">Max</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td>Technical sector fit</td>
							<td class="num tabular">{rfp.breakdown.sector}</td>
							<td class="num tabular">35</td>
						</tr>
						<tr>
							<td>Regional delivery footprint</td>
							<td class="num tabular">{rfp.breakdown.region}</td>
							<td class="num tabular">25</td>
						</tr>
						<tr>
							<td>Compliance & tax documentation</td>
							<td class="num tabular">{rfp.breakdown.compliance}</td>
							<td class="num tabular">25</td>
						</tr>
						<tr>
							<td>Submission timeline buffer</td>
							<td class="num tabular">{rfp.breakdown.timeline}</td>
							<td class="num tabular">15</td>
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
								<span>Added to inquiry below</span>
							{:else}
								<span>Request an RFP pipeline</span>
								<ArrowUpRight size={16} aria-hidden="true" />
							{/if}
						</button>
					{:else}
						<a href="/#contact" class="btn-primary">
							<span>Request an RFP pipeline</span>
							<ArrowUpRight size={16} aria-hidden="true" />
						</a>
					{/if}
				</div>
			</div>
		</div>
	{/if}
</div>

<style>
	.workbench {
		background: var(--ui-surface);
		color: var(--ink);
	}

	.workbench-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.75rem 1.25rem;
		background: var(--surface);
	}

	.workbench-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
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
		transition: background-color 180ms ease, color 180ms ease;
	}

	.workbench-tabs button:hover {
		color: var(--ink);
		background: var(--ui-ground);
	}

	.workbench-tabs button.active {
		background: var(--ui-surface);
		color: var(--ink);
	}

	.workbench-note {
		font-size: var(--step-small);
		color: var(--muted);
	}

	.workbench-body {
		display: grid;
		grid-template-columns: 1.05fr 1fr;
	}

	.controls-col {
		padding: 1.75rem;
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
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
		font-size: var(--step-body);
		color: var(--muted);
		line-height: 1.5;
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.field-head {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		font-size: var(--step-small);
		color: var(--ink);
	}

	.field input[type='range'] {
		-webkit-appearance: none;
		appearance: none;
		width: 100%;
		height: 4px;
		background: var(--surface);
		cursor: pointer;
		margin: 0.55rem 0;
	}

	.field input[type='range']::-webkit-slider-thumb {
		-webkit-appearance: none;
		appearance: none;
		width: 18px;
		height: 18px;
		background: var(--ink);
		border: 2px solid var(--ui-surface);
		cursor: pointer;
		transition: background-color 150ms ease, transform 150ms ease;
	}

	.field input[type='range']::-webkit-slider-thumb:hover {
		background: var(--accent);
		transform: scale(1.1);
	}

	.field input[type='range']::-moz-range-thumb {
		width: 18px;
		height: 18px;
		border-radius: 0;
		background: var(--ink);
		border: 2px solid var(--ui-surface);
		cursor: pointer;
	}

	.portal-group {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 0.4rem;
	}

	.portal-btn {
		min-height: 44px;
		border: none;
		background: var(--ui-ground);
		color: var(--ink);
		font-size: var(--step-small);
		font-weight: 500;
		cursor: pointer;
		transition: background-color 150ms ease, color 150ms ease;
	}

	.portal-btn.selected {
		background: var(--accent);
		color: var(--accent-ink);
	}

	.output-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 0.5rem;
	}

	.metric-cell {
		background: var(--ui-surface);
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.metric-label {
		font-size: var(--step-small);
		color: var(--muted);
	}

	.metric-value {
		font-family: var(--font-display);
		font-size: var(--step-head);
		font-weight: 500;
		color: var(--ink);
		line-height: 1;
	}

	.score-headline {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		padding-bottom: 1rem;
	}

	.big-score {
		font-family: var(--font-display);
		font-size: var(--step-head);
		line-height: 1;
		color: var(--ink);
	}

	.big-score span {
		font-size: var(--step-lead);
		color: var(--muted);
	}

	.verdict {
		padding: 0.4rem 0.85rem;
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
		padding: 0.6rem 0.25rem;
		border-bottom: 1px solid var(--ui-border); /* taste-skill-ignore: real data table */
	}

	.score-table th {
		color: var(--muted);
		font-weight: 500;
		font-size: var(--step-small);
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
		max-width: 34ch;
	}

	@media (max-width: 860px) {
		.workbench-body {
			grid-template-columns: 1fr;
		}
		.controls-col {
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
