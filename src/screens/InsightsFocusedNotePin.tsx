// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Insights - Focused Note Pin
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Activity, ArrowUp, BadgeHelp, BarChart3, Bell, CircleHelp, Download, Ellipsis, FilePenLine, Lightbulb, ListFilter, ListTodo, Minus, Pencil, Plus, Search, Settings, Tag, Trash2 } from "lucide-react";


export type InsightsFocusedNotePinActionId = "create-new-1" | "create-2" | "notifications-3" | "settings-4" | "filter-insights-5" | "export-summary-6" | "create-first-note-7" | "operations-1" | "editor-2" | "insights-3" | "settings-4-2" | "help-5" | "operations-6" | "editor-7" | "insights-8" | "operations-9" | "editor-10" | "insights-11";

export interface InsightsFocusedNotePinProps {
  actions?: Partial<Record<InsightsFocusedNotePinActionId, () => void>>;

}

export function InsightsFocusedNotePin({ actions }: InsightsFocusedNotePinProps) {
  return (
    <>
      {/* SideNavBar (Web) */}
      <nav className="hidden md:flex flex-col h-full w-64 bg-surface-container-low dark:bg-surface-container border-r border-outline-variant dark:border-outline p-gutter gap-component-gap-md w-full md:w-72 md:flex-shrink-0">
      <div className="mb-8 px-2 flex flex-col gap-1">
      <span className="font-headline-md text-headline-md font-bold text-on-surface dark:text-on-surface-variant">Focused Note Pin</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant">Deep Work Workspace</span>
      </div>
      <button className="bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container py-2 px-4 rounded-lg font-body-sm flex items-center justify-center gap-2 transition-colors w-full mb-4" type="button" data-action-id="create-new-1" onClick={actions?.["create-new-1"]}>
      <Plus className="text-[18px]" aria-hidden={true} focusable="false" />
                  Create New
              </button>
      <div className="flex-1 flex flex-col gap-1">
      <a className="flex items-center gap-3 px-3 py-2 text-on-surface-variant dark:text-secondary-fixed-dim hover:bg-surface-container-high dark:hover:bg-surface-variant rounded-lg transition-colors group" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <ListTodo className="text-[20px] group-hover:text-primary transition-colors" aria-hidden={true} focusable="false" />
      <span className="font-body-sm">Operations</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 text-on-surface-variant dark:text-secondary-fixed-dim hover:bg-surface-container-high dark:hover:bg-surface-variant rounded-lg transition-colors group" href="#" data-action-id="editor-2" onClick={(event) => { event.preventDefault(); actions?.["editor-2"]?.(); }}>
      <Pencil className="text-[20px] group-hover:text-primary transition-colors" aria-hidden={true} focusable="false" />
      <span className="font-body-sm">Editor</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 bg-secondary-container dark:bg-secondary text-on-secondary-container dark:text-on-secondary font-semibold rounded-lg scale-95 transition-transform duration-150" href="#" data-action-id="insights-3" onClick={(event) => { event.preventDefault(); actions?.["insights-3"]?.(); }}>
      <BarChart3 className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-body-sm">Insights</span>
      </a>
      </div>
      <div className="mt-auto flex flex-col gap-1 pt-4 border-t border-outline-variant">
      <a className="flex items-center gap-3 px-3 py-2 text-on-surface-variant dark:text-secondary-fixed-dim hover:bg-surface-container-high dark:hover:bg-surface-variant rounded-lg transition-colors group" href="#" data-action-id="settings-4-2" onClick={(event) => { event.preventDefault(); actions?.["settings-4-2"]?.(); }}>
      <Settings className="text-[20px] group-hover:text-primary transition-colors" aria-hidden={true} focusable="false" />
      <span className="font-body-sm">Settings</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 text-on-surface-variant dark:text-secondary-fixed-dim hover:bg-surface-container-high dark:hover:bg-surface-variant rounded-lg transition-colors group" href="#" data-action-id="help-5" onClick={(event) => { event.preventDefault(); actions?.["help-5"]?.(); }}>
      <CircleHelp className="text-[20px] group-hover:text-primary transition-colors" aria-hidden={true} focusable="false" />
      <span className="font-body-sm">Help</span>
      </a>
      </div>
      </nav>
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative bg-surface">
      {/* TopNavBar */}
      <header className="flex justify-between items-center w-full px-container-padding h-16 max-w-[1440px] mx-auto bg-surface dark:bg-surface-dim border-b border-outline-variant dark:border-outline flex-shrink-0 z-10 relative">
      <div className="flex items-center gap-4">
      <div className="md:hidden">
      <span className="font-display-lg-mobile text-display-lg-mobile font-bold text-on-surface dark:text-on-surface-variant">Focused Note Pin</span>
      </div>
      <div className="hidden md:flex relative max-w-md w-full">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      <input className="w-full pl-9 pr-4 py-1.5 bg-surface-container-low border border-outline-variant rounded-lg font-body-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary-fixed outline-none transition-colors" placeholder="Search notes..." type="text" />
      </div>
      </div>
      <nav className="hidden md:flex items-center gap-6">
      <a className="text-on-surface-variant dark:text-secondary-fixed-dim pb-1 font-body-md hover:text-primary dark:hover:text-primary-fixed transition-colors" href="#" data-action-id="operations-6" onClick={(event) => { event.preventDefault(); actions?.["operations-6"]?.(); }}>Operations</a>
      <a className="text-on-surface-variant dark:text-secondary-fixed-dim pb-1 font-body-md hover:text-primary dark:hover:text-primary-fixed transition-colors" href="#" data-action-id="editor-7" onClick={(event) => { event.preventDefault(); actions?.["editor-7"]?.(); }}>Editor</a>
      <a className="text-primary dark:text-primary-fixed font-bold border-b-2 border-primary dark:border-primary-fixed pb-1 font-body-md hover:text-primary dark:hover:text-primary-fixed transition-colors opacity-80" href="#" data-action-id="insights-8" onClick={(event) => { event.preventDefault(); actions?.["insights-8"]?.(); }}>Insights</a>
      </nav>
      <div className="flex items-center gap-4">
      <button className="hidden md:flex bg-primary hover:bg-primary-container text-on-primary py-1.5 px-4 rounded font-body-sm transition-colors" type="button" data-action-id="create-2" onClick={actions?.["create-2"]}>
                          Create
                      </button>
      <div className="flex items-center gap-2">
      <button className="p-1.5 text-on-surface-variant hover:text-primary rounded-full hover:bg-surface-container-high transition-colors" type="button" aria-label="Notifications" data-action-id="notifications-3" onClick={actions?.["notifications-3"]}>
      <Bell aria-hidden={true} focusable="false" />
      </button>
      <button className="p-1.5 text-on-surface-variant hover:text-primary rounded-full hover:bg-surface-container-high transition-colors md:hidden" type="button" aria-label="Settings" data-action-id="settings-4" onClick={actions?.["settings-4"]}>
      <Settings aria-hidden={true} focusable="false" />
      </button>
      </div>
      <div className="w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant overflow-hidden shrink-0">
      <img alt="User profile" className="w-full h-full object-cover" data-alt="A minimalist avatar placeholder image showing a subtle geometric pattern in light grays and blues, clean corporate aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKjo62--1R5WNG5ymyU6gCaOWAi6NzUPz5p9o6pdvy7YDUSva1SnZxsYKKk2QG1PTDSuMhyU_l21F4xiKUagH_YCPhI1AUB4w2LDRazLI_fesr8Uq6IPh0qBm6cMZXsz_IwaEqWfEIOkq4yHJXS9ZAOhHKxXCPQ0MYAANBgx7XxlwCC373RyNVfT5sR-1nQVIrVSl54j8tnaTYntzZi42NEX63E0mdU5gMheDVrNdR4DNhPJiMhvfmFuFxv6JgP9b2n9G2U9dmv2Xn" />
      </div>
      </div>
      </header>
      {/* Canvas */}
      <div className="flex-1 overflow-y-auto p-container-padding">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pb-2">
      <div>
      <h1 className="font-headline-md text-headline-md text-on-surface mb-1">Insights Overview</h1>
      <p className="font-body-sm text-on-surface-variant">Small metrics, recent activity, and state distribution.</p>
      </div>
      <div className="flex items-center gap-3">
      <button className="flex items-center gap-2 px-3 py-1.5 border border-outline-variant rounded bg-surface hover:bg-surface-container-low text-on-surface font-body-sm transition-colors" type="button" data-action-id="filter-insights-5" onClick={actions?.["filter-insights-5"]}>
      <ListFilter className="text-[16px]" aria-hidden={true} focusable="false" />
                                  Filter Insights
                              </button>
      <button className="flex items-center gap-2 px-3 py-1.5 bg-primary text-on-primary rounded hover:bg-primary-container font-body-sm transition-colors" type="button" data-action-id="export-summary-6" onClick={actions?.["export-summary-6"]}>
      <Download className="text-[16px]" aria-hidden={true} focusable="false" />
                                  Export Summary
                              </button>
      </div>
      </div>
      {/* Small Metrics Bento */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 flex flex-col gap-2 relative overflow-hidden group">
      <div className="absolute right-0 top-0 w-16 h-16 bg-primary-fixed opacity-10 rounded-bl-full group-hover:scale-110 transition-transform"></div>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Total Notes</span>
      <div className="flex items-baseline gap-2">
      <span className="font-display-lg text-display-lg text-on-surface">1,248</span>
      <span className="font-data-mono text-data-mono text-primary flex items-center"><ArrowUp className="text-[14px]" aria-hidden={true} focusable="false" /> 12%</span>
      </div>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 flex flex-col gap-2 relative overflow-hidden group">
      <div className="absolute right-0 top-0 w-16 h-16 bg-tertiary-fixed opacity-10 rounded-bl-full group-hover:scale-110 transition-transform"></div>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Active Pins</span>
      <div className="flex items-baseline gap-2">
      <span className="font-display-lg text-display-lg text-on-surface">43</span>
      <span className="font-data-mono text-data-mono text-on-surface-variant flex items-center"><Minus className="text-[14px]" aria-hidden={true} focusable="false" /> 0%</span>
      </div>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 flex flex-col gap-2 relative overflow-hidden group">
      <div className="absolute right-0 top-0 w-16 h-16 bg-secondary-fixed opacity-10 rounded-bl-full group-hover:scale-110 transition-transform"></div>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Archived</span>
      <div className="flex items-baseline gap-2">
      <span className="font-display-lg text-display-lg text-on-surface">892</span>
      <span className="font-data-mono text-data-mono text-primary flex items-center"><ArrowUp className="text-[14px]" aria-hidden={true} focusable="false" /> 5%</span>
      </div>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 flex flex-col gap-2 relative overflow-hidden group">
      <div className="absolute right-0 top-0 w-16 h-16 bg-error-container opacity-20 rounded-bl-full group-hover:scale-110 transition-transform"></div>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Pending Review</span>
      <div className="flex items-baseline gap-2">
      <span className="font-display-lg text-display-lg text-error">12</span>
      <span className="font-data-mono text-data-mono text-error flex items-center"><ArrowUp className="text-[14px]" aria-hidden={true} focusable="false" /> 2</span>
      </div>
      </div>
      </div>
      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column: Charts */}
      <div className="lg:col-span-2 flex flex-col gap-6">
      {/* Note Creation Trend (Empty State Demo) */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg flex flex-col h-64">
      <div className="p-4 border-b border-outline-variant flex justify-between items-center bg-surface-bright rounded-t-lg">
      <h3 className="font-body-md text-on-surface font-semibold">Note Creation Trend</h3>
      <Ellipsis className="text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <Activity className="text-[48px] text-outline-variant mb-3" aria-hidden={true} focusable="false" />
      <h4 className="font-body-md font-semibold text-on-surface mb-1">No Data Available Yet</h4>
      <p className="font-body-sm text-on-surface-variant max-w-xs mb-4">Start creating notes and pins to see your productivity trends over time.</p>
      <button className="font-body-sm text-primary hover:text-primary-container font-medium border border-primary-container px-4 py-1.5 rounded transition-colors" type="button" data-action-id="create-first-note-7" onClick={actions?.["create-first-note-7"]}>
                                          Create First Note
                                      </button>
      </div>
      </div>
      {/* Priority Distribution */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg flex flex-col h-80">
      <div className="p-4 border-b border-outline-variant flex justify-between items-center bg-surface-bright rounded-t-lg">
      <h3 className="font-body-md text-on-surface font-semibold">Priority Distribution</h3>
      <div className="flex gap-2">
      <span className="font-label-caps text-label-caps text-on-surface-variant bg-surface-container px-2 py-1 rounded">THIS WEEK</span>
      </div>
      </div>
      <div className="flex-1 p-4 relative">
      {/* Mock Chart Visualization */}
      <div className="absolute inset-0 p-4 flex items-end justify-around gap-2 opacity-80">
      <div className="w-12 bg-primary-fixed-dim h-[40%] rounded-t-sm relative group">
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 font-data-mono text-[10px] hidden group-hover:block bg-inverse-surface text-inverse-on-surface px-1 py-0.5 rounded">40%</div>
      </div>
      <div className="w-12 bg-primary h-[80%] rounded-t-sm relative group">
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 font-data-mono text-[10px] hidden group-hover:block bg-inverse-surface text-inverse-on-surface px-1 py-0.5 rounded">80%</div>
      </div>
      <div className="w-12 bg-tertiary h-[30%] rounded-t-sm relative group">
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 font-data-mono text-[10px] hidden group-hover:block bg-inverse-surface text-inverse-on-surface px-1 py-0.5 rounded">30%</div>
      </div>
      <div className="w-12 bg-outline-variant h-[60%] rounded-t-sm relative group">
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 font-data-mono text-[10px] hidden group-hover:block bg-inverse-surface text-inverse-on-surface px-1 py-0.5 rounded">60%</div>
      </div>
      <div className="w-12 bg-primary-container h-[50%] rounded-t-sm relative group">
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 font-data-mono text-[10px] hidden group-hover:block bg-inverse-surface text-inverse-on-surface px-1 py-0.5 rounded">50%</div>
      </div>
      </div>
      {/* Chart Labels */}
      <div className="absolute bottom-2 left-0 right-0 flex justify-around px-4 font-data-mono text-[10px] text-on-surface-variant border-t border-outline-variant pt-2">
      <span>Low</span>
      <span>Normal</span>
      <span>High</span>
      <span>Urgent</span>
      <span>Pinned</span>
      </div>
      </div>
      </div>
      </div>
      {/* Right Column: Activity & Hints */}
      <div className="flex flex-col gap-6">
      {/* Actionable Hints */}
      <div className="bg-surface-container-low border border-outline-variant rounded-lg p-4">
      <div className="flex items-center gap-2 mb-4">
      <Lightbulb className="text-tertiary-container text-[20px]" aria-hidden={true} focusable="false" />
      <h3 className="font-body-md text-on-surface font-semibold">Actionable Hints</h3>
      </div>
      <div className="flex flex-col gap-3">
      <div className="bg-surface-container-lowest border border-outline-variant p-3 rounded flex gap-3 hover:bg-surface-bright transition-colors cursor-pointer">
      <div className="w-2 h-2 rounded-full bg-error mt-1.5 shrink-0"></div>
      <div>
      <h4 className="font-body-sm font-medium text-on-surface">3 Pinned Notes Expiring</h4>
      <p className="font-body-sm text-on-surface-variant mt-0.5 leading-tight">Review 'Project Alpha' constraints before tomorrow.</p>
      </div>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant p-3 rounded flex gap-3 hover:bg-surface-bright transition-colors cursor-pointer">
      <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0"></div>
      <div>
      <h4 className="font-body-sm font-medium text-on-surface">Untagged Cluster Detected</h4>
      <p className="font-body-sm text-on-surface-variant mt-0.5 leading-tight">5 recent notes lack context tags. Add tags for better retrieval.</p>
      </div>
      </div>
      </div>
      </div>
      {/* Recent Activity Log */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg flex flex-col flex-1">
      <div className="p-4 border-b border-outline-variant bg-surface-bright rounded-t-lg">
      <h3 className="font-body-md text-on-surface font-semibold">Recent Activity</h3>
      </div>
      <div className="p-4 flex flex-col gap-4 overflow-y-auto max-h-[400px]">
      {/* Activity Item */}
      <div className="flex gap-3 relative pb-4 border-b border-surface-container-high last:border-0 last:pb-0">
      <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center shrink-0 z-10">
      <FilePenLine className="text-[16px] text-on-primary-fixed" aria-hidden={true} focusable="false" />
      </div>
      <div className="absolute left-4 top-8 bottom-0 w-[1px] bg-outline-variant -ml-px z-0"></div>
      <div className="flex-1">
      <p className="font-body-sm text-on-surface"><span className="font-medium">System Architecture V2</span> updated</p>
      <span className="font-data-mono text-[11px] text-on-surface-variant">10 mins ago • Editor</span>
      </div>
      </div>
      {/* Activity Item */}
      <div className="flex gap-3 relative pb-4 border-b border-surface-container-high last:border-0 last:pb-0">
      <div className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center shrink-0 z-10">
      <BadgeHelp className="text-[16px] text-on-surface-variant" aria-hidden={true} focusable="false" />
      </div>
      <div className="absolute left-4 top-8 bottom-0 w-[1px] bg-outline-variant -ml-px z-0"></div>
      <div className="flex-1">
      <p className="font-body-sm text-on-surface"><span className="font-medium">Q3 Goals</span> pinned to Workspace</p>
      <span className="font-data-mono text-[11px] text-on-surface-variant">2 hours ago • Operations</span>
      </div>
      </div>
      {/* Activity Item */}
      <div className="flex gap-3 relative pb-4 border-b border-surface-container-high last:border-0 last:pb-0">
      <div className="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center shrink-0 z-10">
      <Tag className="text-[16px] text-on-secondary-fixed" aria-hidden={true} focusable="false" />
      </div>
      <div className="absolute left-4 top-8 bottom-0 w-[1px] bg-outline-variant -ml-px z-0 hidden last:block"></div>
      <div className="flex-1">
      <p className="font-body-sm text-on-surface">Tag <span className="bg-surface-container px-1 py-0.5 rounded text-[11px] font-data-mono">#urgent</span> added to 3 notes</p>
      <span className="font-data-mono text-[11px] text-on-surface-variant">5 hours ago • Batch Action</span>
      </div>
      </div>
      {/* Activity Item */}
      <div className="flex gap-3 relative pb-0 border-b border-surface-container-high last:border-0 last:pb-0">
      <div className="w-8 h-8 rounded-full bg-error-container flex items-center justify-center shrink-0 z-10">
      <Trash2 className="text-[16px] text-on-error-container" aria-hidden={true} focusable="false" />
      </div>
      <div className="flex-1">
      <p className="font-body-sm text-on-surface"><span className="font-medium">Draft Ideas</span> archived</p>
      <span className="font-data-mono text-[11px] text-on-surface-variant">Yesterday • Cleanup</span>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </main>
      {/* BottomNavBar (Mobile) */}
      <nav className="md:hidden fixed bottom-0 w-full bg-surface-container-lowest border-t border-outline-variant flex justify-around items-center h-16 px-2 z-50">
      <a className="flex flex-col items-center justify-center w-full h-full text-on-surface-variant hover:text-primary transition-colors" href="#" data-action-id="operations-9" onClick={(event) => { event.preventDefault(); actions?.["operations-9"]?.(); }}>
      <ListTodo className="text-[24px] mb-1" aria-hidden={true} focusable="false" />
      <span className="font-body-sm text-[10px]">Operations</span>
      </a>
      <a className="flex flex-col items-center justify-center w-full h-full text-on-surface-variant hover:text-primary transition-colors" href="#" data-action-id="editor-10" onClick={(event) => { event.preventDefault(); actions?.["editor-10"]?.(); }}>
      <Pencil className="text-[24px] mb-1" aria-hidden={true} focusable="false" />
      <span className="font-body-sm text-[10px]">Editor</span>
      </a>
      <a className="flex flex-col items-center justify-center w-full h-full text-primary" href="#" data-action-id="insights-11" onClick={(event) => { event.preventDefault(); actions?.["insights-11"]?.(); }}>
      <div className="bg-secondary-container px-4 py-1 rounded-full mb-1">
      <BarChart3 className="text-[24px] text-on-secondary-container" aria-hidden={true} focusable="false" />
      </div>
      <span className="font-body-sm text-[10px] font-semibold">Insights</span>
      </a>
      </nav>
    </>
  );
}
